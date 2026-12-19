import { along, Frond, leaf, Point } from './palmShape';
import type { ItemId } from './rules';
import styles from './tropical.module.scss';

const CROWN: Point = [60, 44];
const FRONDS: Frond[] = [
    { bend: [34, 20], tip: [4, 54] },
    { bend: [38, 2], tip: [12, 10] },
    { bend: [66, 0], tip: [92, 6] },
    { bend: [96, 20], tip: [116, 56] },
    { bend: [88, 48], tip: [100, 82] },
];
const TRUNK: Frond = { bend: [56, 92], tip: CROWN };
const BASE: Point = [40, 150];

// a plain palm further off, so the lit one stands out
function FarPalm({ className }: { className: string }) {
    const [x, y] = along(BASE, TRUNK, 0.5);
    return (
        <svg className={`${styles.farPalm} ${className}`} viewBox="0 0 120 150">
            <path d={`M34 150 Q${x - 6} ${y} ${CROWN[0] - 3} ${CROWN[1]} L${CROWN[0] + 3} ${CROWN[1]} Q${x + 6} ${y} 48 150 Z`} />
            {FRONDS.map((frond, i) => <path key={i} d={leaf(CROWN, frond, 10)} />)}
        </svg>
    );
}

const Present = ({ x, size, wrap, ribbon }: { x: number; size: number; wrap: string; ribbon: string }) => (
    <g transform={`translate(${x} ${40 - size})`}>
        <rect width={size} height={size} rx="2" fill={wrap} />
        <path d={`M${size / 2} 0 V${size} M0 ${size * 0.4} H${size}`} stroke={ribbon} strokeWidth="3.5" />
        <path d={`M${size / 2} 0 q-9 -10 -10 -3 q0 4 10 3 q9 -10 10 -3 q0 4 -10 3`} fill={ribbon} />
    </g>
);

// Christmas somewhere warm: the sea in place of the hills, for the sun to set into. It covers them by
// marking itself data-backdrop, which the sky's styles look for
export default function Tropical({ things }: { things: ItemId[] }) {
    return (
        <div className={styles.tropical} data-backdrop="beach">
            <div className={styles.sea}>
                <svg className={styles.island} viewBox="0 0 160 46">
                    <path d="M4 46 Q46 28 84 34 Q124 26 156 46 Z" />
                    <path d="M70 36 Q72 22 80 12 L83 13 Q76 24 76 36 Z" />
                    <path d="M81 13 q-12 -10 -24 0 q13 -3 24 0 q-6 -14 -20 -10 q13 1 20 10 q8 -15 21 -9 q-14 1 -21 9 q15 -6 22 6 q-11 -8 -22 -6" />
                </svg>
                {/* the light lying on the water */}
                <div className={styles.glitter}>
                    {[150, 118, 134, 86, 100, 56].map((width, i) => <i key={i} style={{ width, animationDelay: `${i * -0.4}s` }} />)}
                </div>
                <i className={styles.waves} />
            </div>

            <svg className={styles.sand} viewBox="0 0 1440 140" preserveAspectRatio="none">
                {/* into the page below */}
                <linearGradient id="beach-fade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0.82" style={{ stopColor: 'var(--bg)' }} stopOpacity="0" />
                    <stop offset="1" style={{ stopColor: 'var(--bg)' }} />
                </linearGradient>
                <path className={styles.ground} d="M0 92 C200 82 420 110 720 104 C1000 98 1220 80 1440 90 L1440 140 L0 140 Z" />
                <path className={styles.foam} d="M0 92 C200 82 420 110 720 104 C1000 98 1220 80 1440 90" />
                <path fill="url(#beach-fade)" d="M0 92 C200 82 420 110 720 104 C1000 98 1220 80 1440 90 L1440 140 L0 140 Z" />
            </svg>

            <FarPalm className={styles.leftPalm} />
            <FarPalm className={styles.rightPalm} />

            {things.includes('presents') && (
                <svg className={styles.presents} viewBox="0 0 80 44">
                    <Present x={2} size={22} wrap="#c0392b" ribbon="#f6c453" />
                    <Present x={27} size={30} wrap="#2e8b57" ribbon="#f4f4f6" />
                    <Present x={61} size={17} wrap="#3b7dd8" ribbon="#ff9ac1" />
                </svg>
            )}
            {things.includes('beachBall') && (
                <svg className={styles.ball} viewBox="0 0 32 32">
                    <circle cx="16" cy="16" r="15" fill="#f4f4f6" />
                    <path d="M16 16 L16 1 A15 15 0 0 1 29 8.500 Z" fill="#e4453a" />
                    <path d="M16 16 L29 23.500 A15 15 0 0 1 16 31 Z" fill="#3b7dd8" />
                    <path d="M16 16 L3 23.500 A15 15 0 0 1 3 8.500 Z" fill="#f6c453" />
                    <circle cx="16" cy="16" r="3" fill="#f4f4f6" />
                </svg>
            )}
            <svg className={styles.starfish} viewBox="0 0 30 28">
                <path d="M15 1 L19 10 L29 11 L21 18 L24 27 L15 21 L6 27 L9 18 L1 11 L11 10 Z" fill="#e8734a" stroke="#e8734a" strokeWidth="2" strokeLinejoin="round" />
                <path d="M15 7 V15 L22 13 M15 15 L19 22 M15 15 L11 22 M15 15 L8 13" stroke="#ffc3a0" strokeWidth="1.2" strokeDasharray="1 2.5" strokeLinecap="round" fill="none" />
            </svg>
            <svg className={styles.shell} viewBox="0 0 26 22">
                <path d="M13 21 L2 9 Q3 1 13 1 Q23 1 24 9 Z" fill="#f3c9d1" />
                <path d="M13 21 L6 4 M13 21 L13 1 M13 21 L20 4" stroke="#c98794" strokeWidth="1" fill="none" />
            </svg>
        </div>
    );
}
