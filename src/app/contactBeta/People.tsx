import { useEffect, useState } from 'react';

import Bubble from './Bubble';
import { conversations } from './chatter';
import styles from './hero.module.scss';

// The LinkedIn picture: two made-up people meet, connect and have a chat. A new
// pair turns up each time round.

const skins = ['#ffd9b8', '#f1c09a', '#d99a6c', '#b0703f', '#8a5433', '#6b3f27'];
const hairColors = ['#1f1a17', '#4a2e1f', '#8a4b25', '#d9a441', '#c2452d', '#9aa0ad', '#6c5ce7'];
const shirts = ['#ff6b8a', '#2fbf71', '#ffb020', '#8957e5', '#1e90d6', '#ff7a3d'];
const hairStyles = ['short', 'long', 'bun', 'afro', 'curls', 'spikes', 'bald'] as const;

type Looks = {
    skin: string, hair: string, shirt: string, style: typeof hairStyles[number],
    glasses: boolean, beard: boolean, earrings: boolean,
};

const pick = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];

const stranger = (): Looks => ({
    skin: pick(skins), hair: pick(hairColors), shirt: pick(shirts), style: pick(hairStyles),
    glasses: Math.random() < .35, beard: Math.random() < .25, earrings: Math.random() < .3,
});

// two people who don't look alike
function pair(): [Looks, Looks] {
    const first = stranger();
    let second = stranger();
    while (second.style === first.style || second.shirt === first.shirt) second = stranger();
    return [first, second];
}

const first: [Looks, Looks] = [
    { skin: skins[1], hair: hairColors[1], shirt: shirts[4], style: 'short', glasses: true, beard: false, earrings: false },
    { skin: skins[4], hair: hairColors[0], shirt: shirts[0], style: 'bun', glasses: false, beard: false, earrings: true },
];

// drawn around 0,0 to fill a circle of radius 48
function Person({ skin, hair, shirt, style, glasses, beard, earrings }: Looks) {
    return (
        <>
            <circle className={styles.avatar} r="48" />

            {/* hair behind the head */}
            <g fill={hair}>
                {style === 'long' && <path d="M-24 -10 Q-26 -38 0 -38 Q26 -38 24 -10 L28 24 Q14 30 0 22 Q-14 30 -28 24 Z" />}
                {style === 'bun' && <circle cy="-33" r="10" />}
                {style === 'afro' && <circle cy="-12" r="31" />}
            </g>

            <path fill={shirt} d="M-31 35 Q-25 17 0 17 Q25 17 31 35 Q17 45 0 45 Q-17 45 -31 35 Z" />
            <rect fill={skin} x="-7" y="6" width="14" height="15" rx="5" />
            <circle fill={skin} cx="-20" cy="-6" r="5" />
            <circle fill={skin} cx="20" cy="-6" r="5" />
            <ellipse fill={skin} cy="-8" rx="20" ry="23" />

            {beard && <path fill={hair} d="M-20 -6 Q-19 20 0 19 Q19 20 20 -6 Q14 6 0 4 Q-14 6 -20 -6 Z" />}

            {/* hair over the forehead */}
            <g fill={hair}>
                {(style === 'short' || style === 'bun') && <path d="M-21 -10 Q-22 -34 0 -33 Q22 -34 21 -10 Q14 -24 -4 -22 Q-16 -21 -21 -10 Z" />}
                {style === 'long' && <path d="M-21 -8 Q-22 -34 0 -33 Q22 -34 21 -8 Q16 -24 4 -25 Q-6 -14 -21 -8 Z" />}
                {style === 'afro' && <path d="M-21 -12 Q-20 -36 0 -35 Q20 -36 21 -12 Q12 -25 0 -24 Q-12 -25 -21 -12 Z" />}
                {style === 'curls' && [-16, -8, 0, 8, 16].map((x) => <circle key={x} cx={x} cy={-25 - (x === 0 ? 5 : Math.abs(x) < 10 ? 3 : -3)} r="8" />)}
                {style === 'spikes' && <path d="M-20 -16 L-22 -34 L-12 -28 L-8 -41 L0 -30 L9 -42 L12 -28 L23 -34 L20 -16 Q0 -30 -20 -16 Z" />}
            </g>

            <g className={styles.eyes}>
                <circle cx="-8" cy="-9" r="2.8" />
                <circle cx="8" cy="-9" r="2.8" />
            </g>
            <path className={styles.brows} d="M-12 -16 Q-8 -19 -4 -16 M4 -16 Q8 -19 12 -16" />
            {glasses && <path className={styles.glasses} d="M-15 -9 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M1 -9 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M-1 -10 h2" />}

            <path className={styles.smile} d="M-9 2 Q0 13 9 2 Z" />
            <g className={styles.talk}>
                <ellipse cy="6" rx="6" ry="6" />
            </g>

            {earrings && <g fill="#ffc857"><circle cx="-21" cy="2" r="3.5" /><circle cx="21" cy="2" r="3.5" /></g>}
        </>
    );
}

export default function People() {
    const [[you, me], setPeople] = useState(first);

    useEffect(() => setPeople(pair()), []);

    return (
        <>
            <svg viewBox="0 0 240 220">
                <path className={styles.link} pathLength="1" d="M100 128 H140" />
                {/* both fade right out at the end of a round, so the swap isn't seen */}
                <g className={styles.you} onAnimationIteration={(event) => event.target === event.currentTarget && setPeople(pair())}>
                    <g transform="translate(54 128)"><Person {...you} /></g>
                </g>
                <g className={styles.me}>
                    <g transform="translate(186 128)"><Person {...me} /></g>
                </g>
                <path className={styles.spark} d="M120 108 V84 M102 112 L90 92 M138 112 L150 92" />
            </svg>
            <Bubble lines={conversations.map(([says]) => says)} />
            <Bubble lines={conversations.map(([, answers]) => answers)} />
        </>
    );
}
