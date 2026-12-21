import type { Metadata } from 'next'
import Image from 'next/image';
import Link from 'next/link';

import RoleCard from '@/components/RoleCard';
import { morphKey } from '@/utils/morph';
import { asset } from '@/utils/asset';
import { describe } from '@/utils/site';
import { workHistoryData } from '@/utils/workHistory';
import ui from '@/styles/ui.module.scss';
import styles from './styles.module.scss';

export default function WorkHistory() {
    return (
        <main id="main" className={ui.page}>
            <h1 className={`${ui.pageTitle} ${styles.heading}`} data-enter="1">Professional Experience</h1>
            <ol className={`${styles.timeline} ${ui.section}`}>
                {workHistoryData.map((company) => (
                    <li key={company.id} id={company.urlPath} className={styles.company}>
                        <div className={styles.marker} data-reveal data-morph={morphKey.logo(company.urlPath)}>
                            <Image src={asset(company.logo)} alt="" fill sizes="56px" />
                        </div>
                        <Link href={`/history/${company.urlPath}`} className={styles.companyLink} data-reveal>
                            <h2 className={`${ui.sectionTitle} ${styles.companyTitle}`} data-morph={morphKey.company(company.urlPath)}>{company.name} <span aria-hidden>→</span></h2>
                            <span className={ui.openCue}>View company</span>
                        </Link>
                        <ol className={styles.roles}>
                            {company.roles.map((role) => (
                                <li key={role.urlPath} data-reveal>
                                    <RoleCard companyPath={company.urlPath} role={role} />
                                </li>
                            ))}
                        </ol>
                    </li>
                ))}
            </ol>
        </main>
    );
}

export const metadata: Metadata = {
  title: 'Work History',
  description: describe(`Roles, projects and awards at ${new Intl.ListFormat('en', { type: 'conjunction' }).format(workHistoryData.map((company) => company.name))}.`),
  alternates: { canonical: '/history' },
}
