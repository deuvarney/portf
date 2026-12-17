import { Email, GitHub, LinkedIn, Phone } from '@mui/icons-material';

import ui from '@/styles/ui.module.scss';
import { email, phone } from '@/utils/contactInfo';
import CopyButton from './CopyButton';
import styles from './styles.module.scss';
import VersionSwitch from './VersionSwitch';

const [emailUser, emailDomain] = email.split('@');

const links = [
    { name: 'LinkedIn', handle: 'in/deuvarney', description: 'My career history, and the easiest way to connect professionally.', url: 'https://www.linkedin.com/in/deuvarney', Icon: LinkedIn },
    { name: 'GitHub', handle: '@deuvarney', description: 'The code behind my personal projects, including this site.', url: 'https://github.com/deuvarney', Icon: GitHub },
];

export default function ClassicContact() {
    return (
        <main className={`${ui.page} ${styles.page}`}>
            <aside className={styles.preview} aria-label="New contact page" data-enter="1">
                <p><span className={styles.newTag}>New</span> There&apos;s a livelier contact page to try.</p>
                <VersionSwitch to="new" />
            </aside>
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
