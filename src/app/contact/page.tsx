import type { Metadata } from 'next';
import { Email, GitHub, LinkedIn, Phone } from '@mui/icons-material';

import ui from '@/styles/ui.module.scss';
import CopyButton from './CopyButton';
import styles from './styles.module.scss';

const email = 'deuvarneysanderson@gmail.com';
const [emailUser, emailDomain] = email.split('@');
// a stand-in number on purpose
const phone = { display: '+1 (123) 456-7890', href: 'tel:11234567890' };

const links = [
    { name: 'LinkedIn', handle: 'in/deuvarney', description: 'My career history, and the easiest way to connect professionally.', url: 'https://www.linkedin.com/in/deuvarney', Icon: LinkedIn },
    { name: 'GitHub', handle: '@deuvarney', description: 'The code behind my personal projects, including this site.', url: 'https://github.com/deuvarney', Icon: GitHub },
];

export default function ContactPage() {
    return (
        <main className={`${ui.page} ${styles.page}`}>
            <h1 className={ui.pageTitle} data-enter="1">Let&apos;s talk</h1>
            <p className={ui.lead} data-enter="2">Email is the best way to reach me.</p>

            <div className={`${ui.card} ${styles.emailCard}`} data-reveal>
                <p className={ui.eyebrow}>Email</p>
                <a href={`mailto:${email}`} className={styles.email}>{emailUser}<wbr />@{emailDomain}</a>
                <div className={ui.actions}>
                    <a href={`mailto:${email}`} className={ui.buttonPrimary}><Email /> Send email</a>
                    <CopyButton value={email} label="email address" />
                </div>
            </div>

            <div className={`${ui.card} ${styles.phoneCard}`} data-reveal>
                <p className={ui.eyebrow}>Phone</p>
                <a href={phone.href} className={styles.email}>{phone.display}</a>
                <div className={ui.actions}>
                    <a href={phone.href} className={ui.buttonPrimary}><Phone /> Call</a>
                    <CopyButton value={phone.display} label="phone number" />
                </div>
            </div>

            <ul className={styles.links}>
                {links.map(({ name, handle, description, url, Icon }) => (
                    <li key={name} data-reveal>
                        <a href={url} target="_blank" rel="noopener noreferrer" className={ui.cardLink}>
                            <Icon />
                            <h2 className={ui.cardTitle}>{name}</h2>
                            <p className={ui.muted}>{handle}</p>
                            <p className={`${ui.body} ${styles.linkDescription}`}>{description}</p>
                        </a>
                    </li>
                ))}
            </ul>
        </main>
    );
}

export const metadata: Metadata = {
    title: 'Contact Me',
    description: 'Contact information for Deuvarney',
}
