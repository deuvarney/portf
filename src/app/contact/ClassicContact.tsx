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
            {/* the entrance is on the outer element, so it doesn't replace the glow */}
            <aside aria-label="New contact page" data-enter="1">
                <div className={styles.preview}>
                    <span className={styles.previewIcon} aria-hidden="true"><Email /></span>
                    <div className={styles.previewText}>
                        <p className={styles.previewTitle}><span className={styles.newTag}>New</span> A livelier contact page</p>
                        <p className={styles.previewHint}>Flying envelopes, a ringing phone and a few bad jokes.</p>
                    </div>
                    <VersionSwitch to="new" />
                </div>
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
