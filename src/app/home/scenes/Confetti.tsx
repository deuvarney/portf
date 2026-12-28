import * as React from 'react';

import styles from './newYear.module.scss';

const COLORS = ['#ffd34d', '#ff6b6b', '#4dabf7', '#ff8fd0', '#69db7c', '#ffffff', '#c9a6ff'];

const between = (low: number, high: number) => low + Math.random() * (high - low);

// Paper falling over the whole sky, in the party colors. Each piece has its own place, weight and spin, drawn once
// so that a repaint doesn't throw it all back up. Gone with reduced motion (see the styles)
export default function Confetti({ count = 40, calm = false }: { count?: number; calm?: boolean }) {
    const pieces = React.useMemo(() => Array.from({ length: count }, (_, i) => ({
        left: between(0, 100),
        width: between(5, 9),
        height: between(8, 14),
        color: COLORS[i % COLORS.length],
        time: between(calm ? 9 : 5, calm ? 15 : 9),
        delay: -between(0, calm ? 15 : 9),
        drift: between(-60, 60),
        spin: between(360, 900) * (Math.random() < 0.5 ? -1 : 1),
    })), [count, calm]);

    return (
        <div className={styles.confetti} aria-hidden="true">
            {pieces.map((piece, i) => (
                <i
                    key={i}
                    style={{
                        left: `${piece.left}%`,
                        width: piece.width,
                        height: piece.height,
                        background: piece.color,
                        animationDuration: `${piece.time}s`,
                        animationDelay: `${piece.delay}s`,
                        '--drift': `${piece.drift}px`,
                        '--spin': `${piece.spin}deg`,
                    } as React.CSSProperties}
                />
            ))}
        </div>
    );
}
