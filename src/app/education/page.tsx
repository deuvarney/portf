import type { Metadata } from 'next'

import Banner from '@/components/Banner';
import Chips from '@/components/Chips';
import { schoolHistory } from '@/utils/workHistory';
import { SchoolHistoryItem } from '@/types/types';
import ui from '@/styles/ui.module.scss';

function School({ duration, name, location, awards, groups, images, degree }: SchoolHistoryItem) {
    return (
        <>
            <Banner
                title={name}
                image={images.largeBackground}
                positionX={images.largePositionFocus}
                logo={images.largeLogo}
                details={[degree, location, duration]}
                priority
            />
            <div className={ui.page}>
                <h2 className={ui.sectionTitle} data-reveal>Awards</h2>
                <div className={ui.grid}>
                    {awards.map((award) => (
                        <div key={award.name} className={ui.card} data-reveal>
                            <h3 className={ui.cardTitle}>{award.name}</h3>
                            <p className={ui.body}>{award.summary}</p>
                            <Chips items={award.yearsAwarded} variant="year" />
                        </div>
                    ))}
                </div>

                <section className={ui.section}>
                    <h2 className={ui.sectionTitle} data-reveal>Groups</h2>
                    <div className={ui.grid}>
                        {groups.map((group) => (
                            <div key={group.name} className={ui.card} data-reveal>
                                <p className={ui.eyebrow}>{group.dates.start} - {group.dates.end}</p>
                                <h3 className={ui.cardTitle}>{group.name}</h3>
                                <p>{group.position}</p>
                                {group.summary && <p className={ui.body}>{group.summary}</p>}
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </>
    );
}

export default function Education() {
    return (
        <main id="main">
            {schoolHistory.map((school) => <School key={school.name} {...school} />)}
        </main>
    );
}

export const metadata: Metadata = {
  title: 'Education',
  description: 'Degrees, schools and activities from Deuvarney\'s education.',
  alternates: { canonical: '/education' },
}
