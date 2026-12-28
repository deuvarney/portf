import Confetti from './Confetti';
import styles from './newYear.module.scss';

const BALLOONS = ['#ffd34d', '#ff6b6b', '#4dabf7', '#ff8fd0', '#69db7c', '#dfe6f0'];

// each bunch: where its balloons float, and where all their strings are tied to the banner
const LEFT = { tie: [78, 90] as const, at: [[26, 72], [58, 46], [92, 68], [44, 28], [78, 30]] as const };
const RIGHT = { tie: [722, 90] as const, at: [[774, 72], [742, 46], [708, 68], [756, 28], [722, 30]] as const };

const SPARKLES: [x: number, y: number, size: number][] = [[150, 66, 9], [420, 52, 12], [650, 64, 9], [300, 186, 8], [560, 184, 10], [200, 24, 7], [610, 22, 8]];

function Bunch({ tie, at, offset }: { tie: readonly [number, number]; at: readonly (readonly [number, number])[]; offset: number }) {
    return (
        <g>
            {at.map(([x, y], i) => (
                <g key={i}>
                    <path d={`M${tie[0]} ${tie[1]} Q${(tie[0] + x) / 2 + (i % 2 ? 6 : -6)} ${(tie[1] + y) / 2 + 14} ${x} ${y + 28}`} fill="none" stroke="rgba(255, 255, 255, 0.55)" strokeWidth="1" />
                    <g className={styles.balloon} style={{ animationDelay: `${(i + offset) * -0.9}s` }}>
                        <ellipse cx={x} cy={y} rx="20" ry="25" fill={BALLOONS[(i + offset) % BALLOONS.length]} />
                        <ellipse cx={x - 6.500} cy={y - 8} rx="4.500" ry="7" fill="rgba(255, 255, 255, 0.45)" transform={`rotate(-20 ${x - 6.5} ${y - 8})`} />
                        <path d={`M${x - 3.500} ${y + 25} L${x + 3.500} ${y + 25} L${x} ${y + 30} Z`} fill={BALLOONS[(i + offset) % BALLOONS.length]} />
                    </g>
                </g>
            ))}
        </g>
    );
}

// A banner held up by two bunches of balloons, in the open sky above the heading, swaying a little. Confetti
// drifts down behind it. Colors are artwork
export default function YearBanner({ year }: { year: string }) {
    return (
        <div className={styles.bannerLayer}>
            <Confetti count={26} calm />
            <svg className={styles.banner} viewBox="0 0 800 196" aria-hidden="true">
                <defs>
                    <linearGradient id="banner-cloth" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#2a3a9a" />
                        <stop offset="1" stopColor="#161f66" />
                    </linearGradient>
                </defs>
                <g className={styles.sway}>
                    <Bunch {...LEFT} offset={0} />
                    <Bunch {...RIGHT} offset={2} />
                    {/* the cloth, with swallowtail ends */}
                    <path d="M62 90 H738 L718 130 L738 170 H62 L82 130 Z" fill="url(#banner-cloth)" stroke="#ffd34d" strokeWidth="3" strokeLinejoin="round" />
                    <path d="M92 100 H708 L694 130 L708 160 H92 L106 130 Z" fill="none" stroke="rgba(255, 211, 77, 0.55)" strokeWidth="1.500" strokeDasharray="3 6" strokeLinecap="round" />
                    <text x="400" y="145" textAnchor="middle" textLength="560" lengthAdjust="spacingAndGlyphs" className={styles.bannerText}>
                        HAPPY NEW YEAR {year}
                    </text>
                    {SPARKLES.map(([x, y, size], i) => (
                        <path key={i} className={styles.sparkle} style={{ animationDelay: `${i * -0.55}s`, transformOrigin: `${x}px ${y}px` }} d={`M${x} ${y - size} Q${x} ${y} ${x + size} ${y} Q${x} ${y} ${x} ${y + size} Q${x} ${y} ${x - size} ${y} Q${x} ${y} ${x} ${y - size} Z`} fill="#fff4c2" />
                    ))}
                </g>
            </svg>
        </div>
    );
}
