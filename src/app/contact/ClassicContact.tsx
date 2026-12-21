import { Email, GitHub, LinkedIn, Phone } from '@mui/icons-material';

import Nudge from '@/components/Nudge';
import ui from '@/styles/ui.module.scss';
import { email, github, linkedin, phone } from '@/utils/contactInfo';
import CopyButton from './CopyButton';
import { inviteActs } from './inviteNudge';
import styles from './styles.module.scss';
import VersionSwitch from './VersionSwitch';

const [emailUser, emailDomain] = email.split('@');

const links = [
    { name: 'LinkedIn', handle: linkedin.handle, description: 'My career history, and the easiest way to connect professionally.', url: linkedin.url, Icon: LinkedIn },
    { name: 'GitHub', handle: github.handle, description: 'The code behind my personal projects, including this site.', url: github.url, Icon: GitHub },
];

export default function ClassicContact() {
    return (
        <main id="main" className={`${ui.page} ${styles.page}`}>
            {/* the entrance is on the outer element, so it doesn't replace the glow */}
            <aside aria-label="New contact page" data-enter="1">
                <div className={styles.preview}>
                    <span className={styles.previewIcon} aria-hidden="true"><Email /></span>
                    <div className={styles.previewText}>
                        <p className={styles.previewTitle}><span className={styles.newTag}>New</span> A livelier contact page</p>
                        <p className={styles.previewHint}>Flying envelopes, a ringing phone and a few bad jokes.</p>
                    </div>
                    {/* many visitors come here once, so it starts on the first visit, after a
                        moment, with a different act each time until it is used or closed */}
                    <Nudge
                        id="contact"
                        acts={inviteActs}
                        order="random"
                        endless
                        fromVisit={1}
                        delay={8000}
                        className={styles.tryItSpot}
                        payoff="Yes! Hold on to something."
                        sulk="Fine. I’ll tell the envelope."
                    >
                        <VersionSwitch to="new" />
                    </Nudge>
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
                            <span className={ui.srOnly}> (opens in a new tab)</span>
                        </a>
                    </li>
                ))}
            </ul>
        </main>
    );
}
