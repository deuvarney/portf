import { CSSProperties } from 'react';
import styles from './sky.module.scss';

// x and y are percentages of the sky, width is in pixels. Far clouds are small, slow and low by
// the horizon; near ones are big, quicker and higher
const clouds = [
    { x: 66, y: 84, width: 120, time: 150, depth: styles.far, shape: styles.streak },
    { x: 86, y: 80, width: 90, time: 170, depth: styles.far, shape: styles.puff },
    { x: 30, y: 82, width: 130, time: 160, depth: styles.far, shape: styles.puff },
    { x: 72, y: 74, width: 230, time: 105, depth: styles.middle, shape: styles.puff },
    { x: 12, y: 70, width: 200, time: 118, depth: styles.middle, shape: styles.streak },
    { x: 84, y: 58, width: 350, time: 74, depth: styles.near, shape: styles.streak },
    { x: 46, y: 3, width: 420, time: 64, depth: styles.near, shape: styles.puff },
];

// Sunset clouds. Each is a window in the shape of a cloud: the sun's light inside it moves the
// opposite way at the same speed, so it stays put and the cloud changes color as it passes
export default function DuskClouds() {
    return (
        <div className={styles.duskClouds}>
            {clouds.map(({ x, y, width, time, depth, shape }) => (
                <div
                    key={`${x} ${y}`}
                    className={`${styles.duskCloud} ${depth} ${shape}`}
                    style={{ '--x': x, '--y': y, '--w': `${width}px`, '--time': `${time}s`, '--delay': `${-x / 100 * time}s` } as CSSProperties}
                >
                    <i />
                </div>
            ))}
        </div>
    );
}
