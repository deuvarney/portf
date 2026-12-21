'use client';

import { PointerEvent, ReactNode, useEffect, useRef, useState } from 'react';
import { Email, GitHub, LinkedIn, OpenInNew, Phone, Refresh, SvgIconComponent } from '@mui/icons-material';

import CopyButton from '@/app/contact/CopyButton';
import ui from '@/styles/ui.module.scss';
import { asset } from '@/utils/asset';
import { email, github, linkedin, phone } from '@/utils/contactInfo';
import { prefersReducedMotion } from '@/utils/browserUtils';

import Hero, { HeroKind } from './Hero';
import { emailLines, githubLines, linkedinLines, phoneLines } from './lines';
import PanelArt from './PanelArt';
import styles from './styles.module.scss';

const [emailUser, emailDomain] = email.split('@');

type Contact = {
    id: HeroKind;
    name: string;
    Icon: SvgIconComponent;
    art: { wide: string, tall: string };
    lines: string[];
    value: ReactNode;
    href: string;
    action: string;
    copy: { value: string, label: string };
    external?: boolean;
    // what the main button does to the panel
    payoff: 'fly' | 'ring' | 'send';
};

const artwork = (name: string) => ({ wide: asset(`/${name}_animated_background.svg`), tall: asset(`/${name}_portrait_background.svg`) });

const contacts: Contact[] = [
    {
        id: 'email', name: 'Email', Icon: Email, art: artwork('email'), lines: emailLines,
        value: <>{emailUser}<wbr />@{emailDomain}</>, href: `mailto:${email}`, action: 'Send email',
        copy: { value: email, label: 'email address' }, payoff: 'send',
    },
    {
        id: 'phone', name: 'Phone', Icon: Phone, art: artwork('phone_call'), lines: phoneLines,
        value: phone.display, href: phone.href, action: 'Call',
        copy: { value: phone.display, label: 'phone number' }, payoff: 'ring',
    },
    {
        id: 'linkedin', name: 'LinkedIn', Icon: LinkedIn, art: artwork('linkedin'), lines: linkedinLines,
        value: linkedin.handle, href: linkedin.url, action: 'Connect',
        copy: { value: linkedin.url, label: 'LinkedIn link' }, payoff: 'fly', external: true,
    },
    {
        id: 'github', name: 'GitHub', Icon: GitHub, art: artwork('github'), lines: githubLines,
        value: github.handle, href: github.url, action: 'View code',
        copy: { value: github.url, label: 'GitHub link' }, payoff: 'fly', external: true,
    },
];

// how long the mouse rests on a panel before it opens, so passing over doesn't
const HOVER_DELAY = 120;

type Effect = 'fly' | 'ring' | 'send' | 'copied';

function Panel({ contact, open, onOpen }: { contact: Contact, open: boolean, onOpen: () => void }) {
    const { id, name, Icon, art, lines, value, href, action, copy, external, payoff } = contact;
    const [line, setLine] = useState(0);
    const [effect, setEffect] = useState<{ type: Effect, run: number }>();
    const wasOpen = useRef(open);
    const hover = useRef<number>();
    const clear = useRef<number>();

    const nextLine = () => setLine((current) => (current + 1) % lines.length);

    // a fresh line each time the panel is opened again
    useEffect(() => {
        if (open && !wasOpen.current) setLine((current) => (current + 1) % lines.length);
        wasOpen.current = open;
    }, [open, lines.length]);

    useEffect(() => () => {
        clearTimeout(hover.current);
        clearTimeout(clear.current);
    }, []);

    const play = (type: Effect) => {
        // the "Copied!" stamp is information, so it shows even without motion
        if (type !== 'copied' && prefersReducedMotion()) return;
        clearTimeout(clear.current);
        setEffect((current) => ({ type, run: (current?.run ?? 0) + 1 }));
        clear.current = window.setTimeout(() => setEffect(undefined), 1400);
    };

    const onPointerEnter = (event: PointerEvent) => {
        if (event.pointerType === 'mouse') hover.current = window.setTimeout(onOpen, HOVER_DELAY);
    };

    return (
        <section
            className={`${styles.panel} ${effect?.type === 'ring' ? styles.ringing : ''}`}
            data-open={open}
            onPointerEnter={onPointerEnter}
            onPointerLeave={() => clearTimeout(hover.current)}
            onFocus={onOpen}
        >
            {open && <PanelArt {...art} />}

            <h2 className={styles.heading}>
                <button
                    type="button"
                    id={`${id}-tab`}
                    className={styles.tab}
                    aria-expanded={open}
                    aria-controls={`${id}-panel`}
                    aria-disabled={open}
                    onClick={onOpen}
                >
                    <Icon />
                    <span>{name}</span>
                </button>
            </h2>

            <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-tab`} className={styles.body}>
                {open && <Hero kind={id} acting={effect?.type === payoff} />}

                <div className={styles.content}>
                    <button type="button" className={styles.line} onClick={nextLine} title="Show another line">
                        <span key={line} aria-live="polite">
                            {lines[line].slice(0, lines[line].lastIndexOf(' ') + 1)}
                            {/* the icon stays on the same row as the last word */}
                            <span className={styles.lastWord}>
                                {lines[line].slice(lines[line].lastIndexOf(' ') + 1)}
                                <Refresh aria-hidden="true" />
                            </span>
                        </span>
                    </button>

                    <p className={styles.value}>{value}</p>

                    <div className={ui.actions}>
                        <a
                            href={href}
                            className={ui.buttonPrimary}
                            onClick={() => play(payoff)}
                            {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                        >
                            {external ? <OpenInNew /> : <Icon />} {action}{external && <span className={ui.srOnly}> (opens in a new tab)</span>}
                        </a>
                        <CopyButton {...copy} onCopy={() => play('copied')} />
                    </div>
                </div>
            </div>

            {effect && (
                <div key={effect.run} className={styles.effect} aria-hidden="true">
                    {effect.type === 'fly' && <Icon className={styles.flyer} />}
                    {effect.type === 'ring' && <><i /><i /><i /></>}
                    {effect.type === 'copied' && <span className={styles.stamp}>Copied!</span>}
                </div>
            )}
        </section>
    );
}

// `switcher` is the way back to the classic page, when this one was opted into
export default function ContactPanels({ switcher }: { switcher?: ReactNode }) {
    const [openId, setOpenId] = useState(contacts[0].id);

    return (
        <main id="main" className={`${styles.page} ${switcher ? styles.switchable : ''}`}>
            <div className={styles.top} data-enter="1">
                <h1 className={styles.title}>Let&apos;s talk</h1>
                {switcher}
            </div>
            <div className={styles.stage} data-enter="2">
                {contacts.map((contact) => (
                    <Panel
                        key={contact.id}
                        contact={contact}
                        open={openId === contact.id}
                        onOpen={() => setOpenId(contact.id)}
                    />
                ))}
            </div>
        </main>
    );
}
