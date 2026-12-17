import { useEffect, useRef } from 'react';

import Bubble from './Bubble';
import { phoneLines, sendingLines, sillyDeliveryLines } from './chatter';
import People from './People';
import styles from './hero.module.scss';

// The animated picture in the middle of the open panel. Each one loops a small
// story; `acting` plays it up when the panel's main button is pressed.

export type HeroKind = 'email' | 'phone' | 'linkedin' | 'github';

// how far into the envelope's loop it is sealed and about to leave; matches the stylesheet
const SEALED = 0.66 * 9000;

// the envelope opens, a letter drops in, it is sealed and flies off, and the
// next one arrives from the other side
function Envelope() {
    return (
        <>
        <div className={styles.flight}>
        <svg viewBox="0 0 240 220" className={styles.envelope}>
            <rect className={styles.envelopeBack} x="40" y="100" width="160" height="104" rx="8" />
            <path className={styles.openFlap} d="M40 102 L120 40 L200 102 Z" />
            <g className={styles.letter}>
                <rect x="62" y="108" width="116" height="90" rx="6" />
                <path d="M78 126 H140 M78 142 H162 M78 158 H152" />
            </g>
            <path className={styles.pocket} d="M40 100 L120 160 L200 100 V196 Q200 204 192 204 H48 Q40 204 40 196 Z" />
            <path className={styles.closedFlap} d="M42 100 L120 162 L198 100 Z" />
            <path className={styles.seal} d="M120 172 C96 158 104 138 120 150 C136 138 144 158 120 172 Z" />
        </svg>
        </div>
        <Bubble lines={sendingLines} className={styles.caption} />
        <Bubble lines={sillyDeliveryLines} className={styles.caption} />
        </>
    );
}

// the phone rings, and whoever is on the line starts talking
function Handset() {
    return (
        <>
            <svg viewBox="0 0 240 220">
                <g className={styles.waves}>
                    <path d="M58 72 Q40 110 58 148" />
                    <path d="M34 56 Q4 110 34 164" />
                    <path d="M182 72 Q200 110 182 148" />
                    <path d="M206 56 Q236 110 206 164" />
                </g>
                <g className={styles.handset}>
                    <rect className={styles.phoneCase} x="76" y="16" width="88" height="188" rx="18" />
                    <path className={styles.speaker} d="M106 34 H134" />
                    <circle className={styles.callCircle} cx="120" cy="112" r="30" />
                    <path className={styles.callIcon} transform="translate(99 91) scale(1.75)" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </g>
            </svg>
            {/* four bubbles take turns, sharing one long list */}
            {[0, 1, 2, 3].map((start) => <Bubble key={start} lines={phoneLines} start={start} step={4} />)}
        </>
    );
}

// a branch sprouts, collects commits and merges back
function Merge() {
    return (
        <>
            <svg viewBox="0 0 240 220">
                <path className={styles.trunk} d="M16 160 H224" />
                <path className={styles.branch} pathLength="1" d="M56 160 C90 160 70 70 112 70 H140 C182 70 162 160 196 160" />
                <circle className={styles.commit} cx="28" cy="160" r="11" />
                <circle className={styles.commit} cx="56" cy="160" r="11" />
                <circle className={styles.commit} cx="106" cy="71" r="11" />
                <circle className={styles.commit} cx="146" cy="71" r="11" />
                <g className={styles.merged}>
                    <circle cx="196" cy="160" r="22" />
                    <path d="M186 160 L193 167 L207 153" />
                </g>
            </svg>
            <span className={styles.bubble}>git push</span>
            <span className={styles.bubble}>Ship it!</span>
        </>
    );
}

const heroes = { email: Envelope, phone: Handset, linkedin: People, github: Merge };

export default function Hero({ kind, acting }: { kind: HeroKind, acting: boolean }) {
    const Picture = heroes[kind];
    const stage = useRef<HTMLDivElement>(null);

    // "Send email" skips to the sealed envelope, so it takes off straight away
    useEffect(() => {
        if (kind !== 'email' || !acting) return;
        stage.current?.getAnimations({ subtree: true }).forEach((animation) => { animation.currentTime = SEALED; });
    }, [kind, acting]);

    return (
        <div className={`${styles.hero} ${styles[kind]} ${acting ? styles.acting : ''}`} aria-hidden="true">
            <div ref={stage} className={styles.stage}>
                <Picture />
            </div>
        </div>
    );
}
