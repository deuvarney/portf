import { useEffect, useRef } from 'react';

import { prefersReducedMotion } from '@/utils/browserUtils';
import styles from './sky.module.scss';

const R = 50.5;
const K = 0.5523; // bezier handle length for a quarter circle
// degrees the shadow leans from upright, so the lit side points down toward where the sun set
const TILT = 30;
// seconds for a full cycle of phases, and how far into it the moon starts (waxing, mostly lit)
const CYCLE = 48;
const START = 17;

// x, y and radius
const craters = [
    [-18, -22, 8], [19, -10, 6], [-7, 23, 7], [8, 30, 5], [27, 29, 4], [-35, 9, 4.5],
    [11, -36, 5], [3, 1, 3], [-22, 38, 3.5], [38, -5, 3], [-41, -14, 2.5], [-5, -44, 2.5],
];
const specks = [
    [-12, -6], [16, 16], [33, -26], [-28, 26], [20, 42], [-2, -18], [42, 14], [-16, 46], [6, -26], [-44, 22],
];

// The part of the disc in shadow: between one edge (-R left, R right) and the terminator,
// which bulges from -R to R. Every shape has the same commands, so they can be blended
function shadow(edge: number, terminator: number) {
    const e = edge * K;
    const t = terminator * K;
    return `M0 ${-R} C${e} ${-R} ${edge} ${-R * K} ${edge} 0 C${edge} ${R * K} ${e} ${R} 0 ${R} `
        + `C${t} ${R} ${terminator} ${R * K} ${terminator} 0 C${terminator} ${-R * K} ${t} ${-R} 0 ${-R} Z`;
}

// new, first quarter, full (lit from the right), then full, last quarter, new (lit from the left)
const phases = [
    shadow(-R, R), shadow(-R, 0), shadow(-R, -R),
    shadow(R, R), shadow(R, 0), shadow(R, -R),
].join(';');

export default function Moon({ active }: { active: boolean }) {
    const moon = useRef<SVGSVGElement>(null);

    // CSS can't stop the phases, which are animated by the SVG itself
    useEffect(() => {
        const svg = moon.current;
        if (!svg) return;
        if (prefersReducedMotion()) {
            svg.pauseAnimations();
            svg.setCurrentTime(0);
        } else if (active) {
            svg.unpauseAnimations();
        } else {
            svg.pauseAnimations();
        }
    }, [active]);

    return (
        <svg ref={moon} viewBox="-60 -60 120 120">
            <clipPath id="sky-moon-disc">
                <circle r="50" />
            </clipPath>
            {/* darker toward the rim, so it looks round */}
            <radialGradient id="sky-moon-light" cx="-10" cy="-12" r="66" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#fbfcff" />
                <stop offset="0.7" stopColor="#e3e8f4" />
                <stop offset="1" stopColor="#b9c2d8" />
            </radialGradient>
            <circle r="50" fill="url(#sky-moon-light)" />
            <g clipPath="url(#sky-moon-disc)">
                <g className={styles.craters}>
                    {/* the broad dark plains */}
                    <path className={styles.plain} d="M-36 -22 C-30 -38 -10 -40 -4 -30 C4 -28 2 -16 -8 -14 C-12 -4 -26 -2 -30 -10 C-40 -10 -40 -18 -36 -22 Z" />
                    <path className={styles.plain} d="M8 -24 C18 -34 34 -26 32 -16 C40 -8 30 2 22 -2 C12 4 2 -6 8 -12 C4 -16 4 -20 8 -24 Z" />
                    <path className={styles.plain} d="M-30 12 C-20 4 -8 10 -10 18 C0 20 -2 32 -14 30 C-26 36 -38 22 -30 12 Z" />
                    <path className={styles.plain} d="M30 10 C40 8 46 18 38 24 C30 28 22 16 30 10 Z" />
                    {/* bright streaks thrown out of the youngest crater */}
                    <path className={styles.streaks} d="M8 30 L-22 4 M8 30 L-6 50 M8 30 L36 40 M8 30 L18 -2 M8 30 L-28 36 M8 30 L26 52" />
                    {craters.map(([x, y, r]) => (
                        <g key={`${x} ${y}`} transform={`translate(${x} ${y})`}>
                            {/* a lit lip on the far side, then the floor, then the near wall's shadow */}
                            <circle className={styles.craterLip} cx="0.7" cy="0.8" r={r} />
                            <circle className={styles.craterFloor} r={r} />
                            <path className={styles.craterWall} d={`M${-r} 0 A${r} ${r} 0 0 1 0 ${-r} A${r * 1.25} ${r * 1.25} 0 0 0 ${-r} 0 Z`} />
                        </g>
                    ))}
                    {specks.map(([x, y]) => <circle key={`${x} ${y}`} className={styles.craterFloor} cx={x} cy={y} r="1.1" />)}
                </g>
            </g>
            <path className={styles.moonShadow} transform={`rotate(${TILT})`} d={shadow(-R, -R * 0.6)}>
                <animate attributeName="d" values={phases} keyTimes="0;0.25;0.5;0.5;0.75;1" dur={`${CYCLE}s`} begin={`-${START}s`} repeatCount="indefinite" />
            </path>
        </svg>
    );
}
