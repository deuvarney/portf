import { Cabin, Cane, Reindeer, Snowman } from './art';
import type { ItemId } from './rules';
import SnowGround from './SnowGround';
import styles from './winter.module.scss';

// a fir with snow on its branches and a few lights
const Pine = ({ className }: { className: string }) => (
    <svg className={className} viewBox="0 0 60 100">
        <rect x="26" y="84" width="8" height="14" fill="#5c3a22" />
        {[[4, 34, 22], [22, 60, 26], [42, 86, 29]].map(([top, bottom, half]) => (
            <g key={top}>
                <path d={`M30 ${top} L${30 + half} ${bottom} Q30 ${bottom - 7} ${30 - half} ${bottom} Z`} fill="#1f5a45" />
                <path d={`M30 ${top} L${30 + half * 0.45} ${top + (bottom - top) * 0.45} Q30 ${top + (bottom - top) * 0.3} ${30 - half * 0.45} ${top + (bottom - top) * 0.45} Z`} fill="#eef4fc" />
            </g>
        ))}
        {[[24, 30, '#ffd34d'], [38, 52, '#ff4d4d'], [20, 55, '#4db8ff'], [30, 72, '#ff7ad9'], [46, 80, '#4dff88'], [15, 80, '#ffd34d']].map(([x, y, fill], i) => (
            <circle key={i} className={styles.light} cx={x} cy={y} r="2.2" fill={`${fill}`} style={{ animationDelay: `${i * -0.35}s` }} />
        ))}
    </svg>
);

// the pole itself
const Pole = () => (
    <svg className={styles.pole} viewBox="0 0 100 230">
        <ellipse cx="50" cy="224" rx="34" ry="6" fill="#f4f7fb" />
        <path d="M50 222 V30" stroke="#f4f4f6" strokeWidth="18" />
        <path d="M50 222 V30" stroke="#d0392e" strokeWidth="18" strokeDasharray="14 16" />
        <path d="M45 222 V30" stroke="rgba(255, 255, 255, 0.35)" strokeWidth="3" />
        <circle className={styles.globe} cx="50" cy="20" r="16" fill="#e8c24a" />
        <circle cx="44" cy="14" r="4.5" fill="#fff4c2" />
        <path d="M12 58 H88 L96 72 L88 86 H12 L4 72 Z" fill="#7c4524" />
        <path d="M13 58 H87" stroke="#f4f7fb" strokeWidth="6" strokeLinecap="round" />
        <path d="M20 63 v8 M34 61 v6 M70 62 v9" stroke="#f4f7fb" strokeWidth="3" strokeLinecap="round" />
        <text x="50" y="80" fill="#fff" fontSize="12.5" fontWeight="700" textAnchor="middle">NORTH POLE</text>
    </svg>
);

// Snowy mountains in place of the hills, and what lives up there. It covers the sky's own hills by
// marking itself data-backdrop, which the sky's styles look for
export default function NorthPole({ things }: { things: ItemId[] }) {
    const has = (id: ItemId) => things.includes(id);
    return (
        <div className={`${styles.winter} ${styles.layer}`} data-backdrop="northpole">
            {/* low where the sun sets */}
            <svg className={styles.mountains} viewBox="0 0 1440 200" preserveAspectRatio="none">
                <path className={styles.rock} d="M0 90 L110 30 L190 85 L300 42 L430 130 L560 70 L640 112 L730 60 L880 140 L1010 118 L1120 170 L1210 128 L1330 58 L1440 110 L1440 200 L0 200 Z" />
                <path className={styles.peaks} d="M68 53 L110 30 L152 62 L130 58 L112 70 L96 54 Z M262 61 L300 42 L342 71 L318 66 L300 80 L286 62 Z M522 89 L560 70 L596 89 L574 87 L562 100 L544 84 Z M696 79 L730 60 L770 81 L748 78 L732 92 L720 76 Z M1292 82 L1330 58 L1374 79 L1348 77 L1332 92 L1316 74 Z" />
            </svg>
            <SnowGround />

            <Pine className={`${styles.pine} ${styles.pineFar}`} />
            <Pine className={`${styles.pine} ${styles.pineLeft}`} />
            <Pine className={`${styles.pine} ${styles.pineRight}`} />

            {has('reindeer') && (
                <svg className={styles.reindeer} viewBox="0 -8 62 78">
                    <Reindeer x={2} />
                </svg>
            )}
            {has('snowman') && <Snowman className={styles.snowman} />}
            {has('sign') && <Pole />}
            {has('workshop') && (
                <>
                    <div className={styles.smoke}><i /><i /><i /></div>
                    <Cabin className={styles.workshop} name="WORKSHOP" glow={styles.window} />
                </>
            )}
            {has('canes') && (
                <>
                    <Cane className={`${styles.cane} ${styles.caneLeft}`} />
                    <Cane className={`${styles.cane} ${styles.caneRight}`} />
                </>
            )}
            {has('presents') && (
                <svg className={styles.presents} viewBox="0 0 70 40">
                    {([[2, 22, '#c0392b', '#f6c453'], [27, 28, '#2e8b57', '#f4f4f6'], [52, 16, '#3b7dd8', '#ff9ac1']] as const).map(([x, size, wrap, ribbon]) => (
                        <g key={x} transform={`translate(${x} ${40 - size})`}>
                            <rect width={size} height={size} rx="2" fill={wrap} />
                            <path d={`M${size / 2} 0 V${size} M0 ${size * 0.4} H${size}`} stroke={ribbon} strokeWidth="3" />
                        </g>
                    ))}
                </svg>
            )}
        </div>
    );
}
