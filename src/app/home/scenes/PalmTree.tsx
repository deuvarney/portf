import { along, Frond, leaf, Point, spine } from './palmShape';
import { NOTE_COUNT } from './useCarol';
import styles from './scenes.module.scss';

const COLORS = ['#ff4d4d', '#ffd34d', '#4dff88', '#4db8ff', '#ff7ad9'];

const CROWN: Point = [130, 100];
const FRONDS: Frond[] = [
    { bend: [70, 52], tip: [6, 116] },
    { bend: [78, 96], tip: [34, 180] },
    { bend: [92, 22], tip: [24, 42] },
    { bend: [128, 22], tip: [88, 8] },
    { bend: [160, 14], tip: [190, 16] },
    { bend: [190, 40], tip: [252, 70] },
    { bend: [200, 92], tip: [240, 176] },
];

// the trunk's spine, from the sand to the crown
const TRUNK: Frond = { bend: [128, 200], tip: CROWN };
const BASE: Point = [172, 288];

// wound round the trunk from the bottom, then out along every frond together: two bulbs for each note
const WOUND: Point[] = Array.from({ length: 9 }, (_, i) => {
    const [x, y] = along(BASE, TRUNK, 0.08 + i * 0.1);
    return [x + (i % 2 ? 8 : -8), y];
});
const BULBS: Point[] = [...WOUND, ...[0.34, 0.6, 0.86].flatMap((t) => FRONDS.map((frond): Point => {
    const [x, y] = along(CROWN, frond, t);
    return [x, y + 4];
}))];

// A big palm in Christmas lights, which come on with the tune
export default function PalmTree({ lit }: { lit: number }) {
    const all = lit >= NOTE_COUNT;
    return (
        <svg className={styles.palm} viewBox="0 0 260 300" data-all={all || undefined}>
            <ellipse cx="170" cy="290" rx="44" ry="7" fill="rgba(0, 0, 0, 0.25)" />
            <path d="M160 290 Q117 200 123 100 L137 99 Q139 196 188 290 Z" fill="#8b5e34" />
            {Array.from({ length: 13 }, (_, i) => {
                const t = 0.03 + i * 0.07;
                const [x, y] = along(BASE, TRUNK, t);
                const half = 14 - t * 7;
                return <path key={i} d={`M${x - half} ${y - 2} q${half} 6 ${half * 2} -1`} fill="none" stroke="#6c4523" strokeWidth="2.5" />;
            })}

            {FRONDS.map((frond, i) => (
                <g key={i}>
                    <path d={leaf(CROWN, frond, 20)} fill={i % 2 ? '#2f8f4e' : '#247a45'} />
                    <path d={spine(CROWN, frond)} fill="none" stroke="#8cc665" strokeWidth="1.8" />
                </g>
            ))}
            {[[122, 106], [138, 108], [130, 116]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="8" fill="#6c4523" />)}

            {/* the wire the bulbs hang from */}
            <path d={`M${BASE.join(' ')} L${WOUND.map((p) => p.join(' ')).join(' L')} L${CROWN.join(' ')}`} fill="none" stroke="#1d2b22" strokeWidth="1" opacity="0.7" />
            {BULBS.map(([x, y], i) => {
                const on = i < lit * 2;
                const color = COLORS[i % COLORS.length];
                return (
                    <circle key={i} className={styles.bulb} cx={x} cy={y} r="4" fill={on ? color : '#8a8f9c'}
                        style={on ? { filter: `drop-shadow(0 0 6px ${color})`, animationDelay: `${(i % 5) * -0.3}s` } : undefined} />
                );
            })}
            <path className={styles.star} d="M130 66 l5 13 14 0.8 -11 9 3.8 14 -11.8 -8 -11.8 8 3.8 -14 -11 -9 14 -0.8 Z" fill={all ? '#ffd34d' : '#b9a46a'} />
        </svg>
    );
}
