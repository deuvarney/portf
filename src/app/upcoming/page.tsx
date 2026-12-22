import type { Metadata } from 'next';

import ui from '@/styles/ui.module.scss';
import { getUpcomingGroups } from './fromIssues';
import { repo } from './items';
import styles from './styles.module.scss';

export default async function Upcoming() {
    const upcomingGroups = await getUpcomingGroups();
    return (
        <main id="main" className={ui.page}>
            <p className={ui.eyebrow} data-enter="1">Work in progress</p>
            <h1 className={ui.pageTitle} data-enter="2">Upcoming</h1>
            <p className={ui.lead} data-enter="3">
                Things I plan to add, fix or tidy up on this site. Each one is an issue on <a className={styles.inline} href={repo} target="_blank" rel="noopener noreferrer">GitHub</a>, where the details and the progress are.
            </p>

            {upcomingGroups.map((group) => (
                <section key={group.id} className={ui.section} aria-labelledby={`upcoming-${group.id}`}>
                    <h2 id={`upcoming-${group.id}`} className={ui.sectionTitle} data-reveal>{group.title}</h2>
                    <p className={`${ui.body} ${styles.blurb}`} data-reveal>{group.blurb}</p>
                    <ul className={styles.list} data-reveal>
                        {group.items.map(({ issue, title, details }) => (
                            <li key={issue}>
                                <a
                                    className={styles.item}
                                    href={`${repo}/issues/${issue}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${title}, number ${issue} on GitHub (opens in a new tab)`}
                                >
                                    <span className={styles.number}>#{issue}</span>
                                    <span className={styles.title}>{title}</span>
                                </a>
                                {/* what is left, as a tree under the title */}
                                {!!details?.length && (
                                    <ul className={styles.details}>
                                        {details.map((detail) => <li key={detail}>{detail}</li>)}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </main>
    );
}

export const metadata: Metadata = {
    title: 'Upcoming',
    description: 'What is planned for this site.',
    // a working list, not something to find in search results
    robots: { index: false },
};
