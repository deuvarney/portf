import type { ItemId } from './rules';
import styles from './carols.module.scss';

// the branches, from the top tier down: where each starts and ends, and half its width
const TIERS: [top: number, bottom: number, half: number][] = [[24, 86, 46], [58, 136, 64], [102, 192, 80], [152, 252, 96]];
const BALLS: [x: number, y: number, fill: string][] = [
    [88, 68, '#e4453a'], [114, 76, '#3b7dd8'], [70, 114, '#f6c453'], [104, 120, '#e4453a'], [134, 126, '#b86bd6'],
    [52, 170, '#3b7dd8'], [90, 164, '#f6c453'], [128, 176, '#e4453a'], [158, 172, '#2fb3a8'],
    [36, 228, '#e4453a'], [74, 236, '#b86bd6'], [112, 224, '#2fb3a8'], [146, 234, '#f6c453'], [176, 230, '#3b7dd8'],
];
const BULBS: [x: number, y: number][] = [
    [72, 78], [100, 84], [126, 80], [56, 126], [86, 134], [120, 134], [144, 130], [38, 182], [68, 188],
    [102, 190], [136, 188], [164, 184], [20, 242], [54, 248], [92, 250], [130, 248], [162, 250], [186, 242],
];
const GLOW = ['#fff1a8', '#ff8f8f', '#9fd8ff', '#b6ffb0'];

const PRESENTS: [x: number, width: number, height: number, wrap: string, ribbon: string][] = [
    [8, 28, 22, '#3b7dd8', '#f4f4f6'], [30, 34, 34, '#c0392b', '#f6c453'], [66, 22, 18, '#8e5bb8', '#ffe08a'],
    [118, 26, 20, '#2a9d8f', '#ff9ac1'], [140, 38, 30, '#2e8b57', '#f4f4f6'], [176, 20, 16, '#e4572e', '#fff4e0'],
];

const Tree = ({ presents }: { presents: boolean }) => (
    <svg className={styles.tree} viewBox="0 0 200 290" data-bigtree>
        <ellipse cx="100" cy="280" rx="96" ry="9" fill="rgba(0, 0, 0, 0.18)" />
        <rect x="88" y="244" width="24" height="34" fill="#5c3a22" />
        {[...TIERS].reverse().map(([top, bottom, half]) => (
            <g key={top}>
                <path d={`M100 ${top} L${100 + half} ${bottom} Q${100 + half / 2} ${bottom - 12} 100 ${bottom} Q${100 - half / 2} ${bottom - 12} ${100 - half} ${bottom} Z`} fill="#1f6b4a" />
                <path d={`M100 ${top} L${100 - half} ${bottom} Q${100 - half / 2} ${bottom - 12} 100 ${bottom} Z`} fill="#17543b" />
                {/* snow on the tips */}
                <path d={`M${100 - half} ${bottom} q10 -4 16 -10 M${100 + half} ${bottom} q-10 -4 -16 -10`} fill="none" stroke="#f4f7fb" strokeWidth="5" strokeLinecap="round" />
            </g>
        ))}
        {/* garlands */}
        <path d="M72 76 Q100 98 128 76 M56 124 Q100 152 144 124 M38 178 Q100 214 162 178 M20 238 Q100 276 180 238" fill="none" stroke="#e8c24a" strokeWidth="2.5" strokeLinecap="round" />
        {BALLS.map(([x, y, fill]) => (
            <g key={`${x} ${y}`}>
                <circle cx={x} cy={y} r="5.5" fill={fill} />
                <circle cx={x - 2} cy={y - 2} r="1.6" fill="rgba(255, 255, 255, 0.75)" />
            </g>
        ))}
        {BULBS.map(([x, y], i) => (
            <circle key={`${x} ${y}`} className={styles.bulb} cx={x} cy={y} r="3" fill={GLOW[i % GLOW.length]} style={{ color: GLOW[i % GLOW.length], animationDelay: `${(i % 5) * -0.3}s` }} />
        ))}
        <path className={styles.star} d="M100 3 L106 18 L122 19 L110 29 L114 45 L100 36 L86 45 L90 29 L78 19 L94 18 Z" fill="#ffd34d" />

        {presents && PRESENTS.map(([x, width, height, wrap, ribbon]) => (
            <g key={x} transform={`translate(${x} ${282 - height})`}>
                <rect width={width} height={height} rx="2.5" fill={wrap} />
                <path d={`M${width / 2} 0 V${height} M0 ${height * 0.4} H${width}`} stroke={ribbon} strokeWidth="4" />
                <path d={`M${width / 2} 0 q-10 -11 -11 -3 q0 5 11 3 q10 -11 11 -3 q0 5 -11 3`} fill={ribbon} />
            </g>
        ))}
        {/* the snow it stands in */}
        <path d="M0 290 Q14 274 48 280 Q76 272 104 282 Q140 272 164 280 Q188 274 200 290 Z" fill="var(--snow)" />
    </svg>
);

/* ---- the carollers ---- */

type Singer = { coat: string; scarf: string; hair: string; skin: string; hat: 'bonnet' | 'top' | 'bobble'; hatColor: string; small?: boolean };

const SINGERS: Singer[] = [
    { coat: '#b0343c', scarf: '#f4f4f6', hair: '#8a4b23', skin: '#f0c4a0', hat: 'bonnet', hatColor: '#7c2430' },
    { coat: '#2f6f55', scarf: '#e8c24a', hair: '#2b1b12', skin: '#8d5a3b', hat: 'top', hatColor: '#26242b' },
    { coat: '#3b64b8', scarf: '#e4572e', hair: '#d9a441', skin: '#e8b48c', hat: 'bobble', hatColor: '#d0392e', small: true },
];

// `note` is zero while they can't be heard, and they mouth along on their own
function Caroller({ who, note, index }: { who: Singer; note: number; index: number }) {
    return (
        <svg className={`${styles.singer} ${who.small ? styles.small : ''}`} viewBox="0 0 48 92" style={{ animationDelay: `${index * -0.8}s` }}>
            <ellipse cx="24" cy="90" rx="17" ry="2" fill="rgba(0, 0, 0, 0.18)" />
            <path d="M17 76 V88 M31 76 V88" stroke="#2b2b35" strokeWidth="6" strokeLinecap="round" />
            <path d="M9 80 L13 46 Q14 39 24 39 Q34 39 35 46 L39 80 Q24 84 9 80 Z" fill={who.coat} />
            <path d="M24 46 V81" stroke="rgba(0, 0, 0, 0.25)" strokeWidth="1.4" />

            <circle cx="24" cy="27" r="11" fill={who.skin} />
            {/* eyes shut, the way you sing */}
            <path d="M18 25 q2.5 -2 5 0 M26 25 q2.5 -2 5 0" fill="none" stroke="#3a2416" strokeWidth="1.2" strokeLinecap="round" />
            <ellipse key={note} className={note ? styles.sung : styles.mouth} cx="24" cy="32" rx="3" ry="3.4" fill="#5a2320" style={note ? undefined : { animationDelay: `${index * -0.37}s` }} />

            {who.hat === 'bonnet' && (
                <g>
                    <path d="M12 30 Q8 9 24 10 Q40 9 36 30 Q35 17 24 17 Q13 17 12 30 Z" fill={who.hatColor} />
                    <path d="M14 22 Q24 12 34 22" fill="none" stroke={who.hair} strokeWidth="3" strokeLinecap="round" />
                </g>
            )}
            {who.hat === 'top' && (
                <g>
                    <rect x="16" y="3" width="16" height="15" rx="1.5" fill={who.hatColor} />
                    <rect x="16" y="13" width="16" height="3.5" fill="#c0392b" />
                    <rect x="10" y="17" width="28" height="3.5" rx="1.7" fill={who.hatColor} />
                </g>
            )}
            {who.hat === 'bobble' && (
                <g>
                    <path d="M13 23 Q12 14 14 24 M35 23 Q36 14 34 24" stroke={who.hair} strokeWidth="4" strokeLinecap="round" />
                    <path d="M13 21 Q13 8 24 8 Q35 8 35 21 Z" fill={who.hatColor} />
                    <rect x="12" y="18" width="24" height="5" rx="2.5" fill="#f4f7fb" />
                    <circle cx="24" cy="8" r="4" fill="#f4f7fb" />
                </g>
            )}

            <path d="M15 40 Q24 46 33 40 L34 45 Q24 51 14 45 Z M29 45 L33 62 L28 63 L26 48 Z" fill={who.scarf} />
            {/* the song book, held up in both mittens */}
            <path d="M12 56 L24 59 L36 56 V68 L24 71 L12 68 Z" fill="#7c2430" />
            <path d="M14 55.500 L24 58 L34 55.500 V66 L24 68.500 L14 66 Z M24 58 V68.500" fill="#fdf6e3" stroke="#7c2430" strokeWidth="0.8" />
            <circle cx="12" cy="63" r="3.6" fill="#2b2b35" />
            <circle cx="36" cy="63" r="3.6" fill="#2b2b35" />
        </svg>
    );
}

/** The big tree and whoever is singing by it, as far as the rules allow. `note` counts what has been heard. */
export default function Carols({ things, note }: { things: ItemId[]; note: number }) {
    return (
        <div className={styles.carols} data-singing={note ? '' : undefined}>
            {things.includes('bigTree') && <Tree presents={things.includes('presents')} />}
            {things.includes('carollers') && (
                <div className={styles.choir}>
                    {SINGERS.map((who, i) => <Caroller key={who.coat} who={who} note={note} index={i} />)}
                    <i>♪</i><i>♫</i><i>♪</i>
                </div>
            )}
        </div>
    );
}
