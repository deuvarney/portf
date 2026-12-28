import type { CSSProperties } from 'react';

import Confetti from './Confetti';
import styles from './ball.module.scss';

// How far the ball goes, from the top of the pole down to the roof, and the sizes that go with it
export const TRAVEL = 128;
const FACET = 6; // across and down, in triangles
const LIGHTS = ['#9fd8ff', '#ffffff', '#ffd34d', '#ff8fd0', '#b6ffb0'];

// the same city every time: a small generator rather than chance
function seeded(seed: number) {
    return () => {
        seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

type Block = { x: number; width: number; height: number; spire: boolean; windows: number };

function blocks(seed: number, tallest: number, shortest: number): Block[] {
    const random = seeded(seed);
    const list: Block[] = [];
    for (let x = -10; x < 1450;) {
        const width = 44 + random() * 70;
        list.push({ x, width, height: shortest + random() * (tallest - shortest), spire: random() < 0.22, windows: Math.floor(random() * 2) });
        x += width + random() * 6;
    }
    return list;
}

const FAR = blocks(7, 150, 80);
const NEAR = blocks(41, 120, 46);
// the billboards in the middle of town: where, how big, and the color they pulse
const SIGNS: [x: number, y: number, width: number, height: number, color: string][] = [
    [520, 92, 16, 46, '#ff4d9a'], [655, 70, 22, 30, '#38d9ff'], [790, 84, 14, 52, '#ffd34d'], [905, 76, 20, 34, '#b8ff6b'], [1010, 96, 16, 40, '#ff7a3d'],
];

// A ball covered in glittering triangles. The triangles come in three sets that take turns to shine
function Ball() {
    const sets: string[][] = [[], [], []];
    const step = 40 / FACET;
    for (let row = 0; row < FACET; row++) {
        for (let col = 0; col < FACET; col++) {
            const x = col * step;
            const y = row * step;
            sets[(row + col) % 3].push(`M${x} ${y} L${x + step} ${y} L${x} ${y + step} Z`);
            sets[(row + col + 1) % 3].push(`M${x + step} ${y} L${x + step} ${y + step} L${x} ${y + step} Z`);
        }
    }
    return (
        <svg className={styles.ball} viewBox="0 0 40 40" aria-hidden="true">
            <defs>
                <radialGradient id="ball-body" cx="0.38" cy="0.32" r="0.8">
                    <stop offset="0" stopColor="#f4f9ff" />
                    <stop offset="0.55" stopColor="#9fc0ff" />
                    <stop offset="1" stopColor="#4a63c9" />
                </radialGradient>
                <radialGradient id="ball-glow" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0.35" stopColor="#bcd8ff" stopOpacity="0.55" />
                    <stop offset="1" stopColor="#bcd8ff" stopOpacity="0" />
                </radialGradient>
                <clipPath id="ball-clip"><circle cx="20" cy="20" r="18" /></clipPath>
            </defs>
            <circle cx="20" cy="20" r="30" fill="url(#ball-glow)" className={styles.ballGlow} />
            <circle cx="20" cy="20" r="18" fill="url(#ball-body)" />
            <g clipPath="url(#ball-clip)">
                {sets.map((paths, i) => (
                    <path key={i} className={styles.facets} d={paths.join(' ')} fill={LIGHTS[i * 2 % LIGHTS.length]} style={{ animationDelay: `${i * -0.7}s` }} />
                ))}
                <path d="M2 20 H38 M20 2 V38 M7 8 Q20 14 33 8 M7 32 Q20 26 33 32" fill="none" stroke="rgba(255, 255, 255, 0.35)" strokeWidth="0.5" />
            </g>
            <ellipse cx="14" cy="11" rx="6" ry="3.500" transform="rotate(-35 14 11)" fill="rgba(255, 255, 255, 0.6)" />
        </svg>
    );
}

// the tower the ball hangs from: a rooftop pole, screens down the front and the year's numerals, which
// light when the ball lands
function Tower({ year, lit }: { year: string; lit: boolean }) {
    const panels: [number, number, number][] = [];
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 4; col++) panels.push([26 + col * 17, 214 + row * 22, (row * 4 + col) % 3]);
    }
    return (
        <svg className={styles.towerArt} viewBox="0 0 120 400" aria-hidden="true">
            <rect x="58.500" y="24" width="3" height="178" fill="#aab4c8" />
            <circle cx="60" cy="21" r="3.200" fill="#ffd34d" />
            <path d="M61.500 6 L86 12 L61.500 18 Z" fill="#ff6b6b" className={styles.flag} />
            <rect x="10" y="198" width="100" height="9" rx="1.500" fill="#2a3150" />
            <rect x="18" y="207" width="84" height="193" fill="#171d3d" />
            <rect x="18" y="207" width="5" height="193" fill="rgba(255, 255, 255, 0.07)" />
            {/* three sets of screens that take turns to glow, so that three things animate rather than thirty-two */}
            {[0, 1, 2].map((set) => (
                <g key={set} className={styles[`set${set}`]}>
                    {panels.filter((panel) => panel[2] === set).map(([x, y], i) => <rect key={i} className={styles.panel} x={x} y={y} width="15" height="19" rx="1.500" />)}
                </g>
            ))}
            <g className={styles.numerals} data-lit={lit || undefined}>
                <text x="30" y="192" textAnchor="middle">{year.slice(0, 2)}</text>
                <text x="90" y="192" textAnchor="middle">{year.slice(2)}</text>
            </g>
        </svg>
    );
}

// the crowd in the street below, arms up, a few of them waving
function Crowd() {
    const random = seeded(2027);
    return (
        <svg className={styles.crowd} viewBox="0 0 400 44" aria-hidden="true">
            {Array.from({ length: 30 }, (_, i) => {
                const x = 6 + i * 13 + random() * 6;
                const tall = 20 + random() * 8;
                const arms = random() < 0.5;
                return (
                    <g key={i} className={arms ? styles.cheering : undefined} style={{ animationDelay: `${-random() * 1.2}s` }}>
                        <path d={`M${x - 4.500} 44 Q${x - 4.500} ${44 - tall + 6} ${x} ${44 - tall + 6} Q${x + 4.500} ${44 - tall + 6} ${x + 4.500} 44 Z`} />
                        <circle cx={x} cy={44 - tall + 2} r="3.600" />
                        {arms && <path d={`M${x - 3.500} ${44 - tall + 9} L${x - 7} ${44 - tall - 5} M${x + 3.500} ${44 - tall + 9} L${x + 7} ${44 - tall - 5}`} stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />}
                    </g>
                );
            })}
        </svg>
    );
}

type Props = {
    year: string;
    progress: number; // 0 at the top of the pole, 1 on the roof
    ms: number; // how long it takes to get to `progress` from where it is now
    lit: boolean; // it has landed
    confetti: boolean;
};

// Times Square on New Year's Eve, in our own drawing: a city in place of the hills (it covers them by
// marking itself data-backdrop), a tower with a pole and a glittering ball that drops, and a crowd
export default function BallDrop({ year, progress, ms, lit, confetti }: Props) {
    return (
        <div className={styles.city} data-backdrop="city" data-lit={lit || undefined}>
            <i className={styles.glow} />
            <svg className={styles.skyline} viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                    <pattern id="city-windows" width="14" height="16" patternUnits="userSpaceOnUse"><rect x="4" y="4" width="5" height="7" fill="#ffd66b" /></pattern>
                    <pattern id="city-windows-2" width="11" height="13" patternUnits="userSpaceOnUse"><rect x="3" y="3" width="4" height="6" fill="#ffe9a8" /></pattern>
                    <linearGradient id="city-fade" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0.8" style={{ stopColor: 'var(--bg)' }} stopOpacity="0" />
                        <stop offset="1" style={{ stopColor: 'var(--bg)' }} />
                    </linearGradient>
                </defs>
                {FAR.map((b, i) => (
                    <g key={i} className={styles.far}>
                        <rect x={b.x} y={176 - b.height} width={b.width} height={b.height + 4} />
                        {b.spire && <path d={`M${b.x + b.width / 2 - 1} ${176 - b.height} V${176 - b.height - 26} h2 V${176 - b.height} Z`} />}
                    </g>
                ))}
                {NEAR.map((b, i) => (
                    <g key={i}>
                        <rect className={styles.near} x={b.x} y={178 - b.height} width={b.width} height={b.height + 4} />
                        <rect className={styles.lights} x={b.x + 2} y={182 - b.height} width={b.width - 4} height={b.height - 8} fill={`url(#city-windows${b.windows ? '-2' : ''})`} />
                        {b.spire && <path className={styles.near} d={`M${b.x + b.width / 3} ${178 - b.height} V${178 - b.height - 18} h2 V${178 - b.height} Z`} />}
                    </g>
                ))}
                {SIGNS.map(([x, y, width, height, color], i) => (
                    <rect key={i} className={styles.neon} x={x} y={y} width={width} height={height} rx="2" fill={color} style={{ animationDelay: `${i * -0.8}s` }} />
                ))}
                {/* the street, into the page below */}
                <rect className={styles.street} x="0" y="176" width="1440" height="24" />
                <rect fill="url(#city-fade)" x="0" y="160" width="1440" height="40" />
            </svg>

            <Crowd />
            <div className={styles.tower}>
                <Tower year={year} lit={lit} />
                <div className={styles.slide} style={{ '--fall': `${progress * TRAVEL}px`, '--time': `${ms}ms` } as CSSProperties}>
                    <Ball />
                </div>
            </div>
            {confetti && <Confetti count={46} />}
        </div>
    );
}
