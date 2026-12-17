import Link from 'next/link';

import Chips from '@/components/Chips';
import { WorkHistoryItem } from '@/types/types';
import ui from '@/styles/ui.module.scss';
import styles from './styles.module.scss';

type RoleCardProps = {
    companyPath: string;
    role: WorkHistoryItem['roles'][number];
};

export default function RoleCard({ companyPath, role }: RoleCardProps) {
    const isCurrent = role.dates.includes('Current');
    const skills = Array.from(new Set(role.projects.flatMap((p) => [...p.languages, ...p.tools])));

    return (
        <Link href={`/history/${companyPath}/role/${role.urlPath}`} className={`${ui.cardLink} ${isCurrent ? styles.current : ''}`}>
            {isCurrent && <span className={styles.badge}>Current role</span>}
            <p className={ui.eyebrow}>{role.dates}</p>
            <h3 className={`${ui.cardTitle} ${styles.title}`} data-morph={`role-${companyPath}-${role.urlPath}`}>{role.name}</h3>
            <p className={ui.body}>{role.summary || role.resumeTasks[0]}</p>
            <Chips items={skills.slice(0, 6)} />
        </Link>
    );
}
