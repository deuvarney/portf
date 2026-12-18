import Link from 'next/link';
import { ArrowForward } from '@mui/icons-material';

import Chips from '@/components/Chips';
import { WorkHistoryRole } from '@/types/types';
import { morphKey } from '@/utils/morph';
import { isCurrentRole, skillsOf } from '@/utils/workHistory';
import ui from '@/styles/ui.module.scss';
import styles from './styles.module.scss';

type RoleCardProps = {
    companyPath: string;
    role: WorkHistoryRole;
};

export default function RoleCard({ companyPath, role }: RoleCardProps) {
    const isCurrent = isCurrentRole(role);
    const skills = skillsOf(role.projects);

    return (
        <Link href={`/history/${companyPath}/role/${role.urlPath}`} className={`${ui.cardLink} ${styles.role} ${isCurrent ? styles.current : ''}`}>
            {isCurrent && <span className={styles.badge}>Current role</span>}
            <p className={ui.eyebrow}>{role.dates}</p>
            <h3 className={`${ui.cardTitle} ${styles.title}`} data-morph={morphKey.role(companyPath, role.urlPath)}>{role.name}</h3>
            <p className={ui.body}>{role.summary || role.resumeTasks[0]}</p>
            <Chips items={skills.slice(0, 6)} />
            <span className={`${ui.openCue} ${styles.cue}`}>View role <ArrowForward aria-hidden="true" /></span>
        </Link>
    );
}
