import { useState } from 'react';

import styles from './hero.module.scss';

// A speech bubble that takes its next line each time its animation comes round,
// while it is out of sight
export default function Bubble({ lines, start = 0, step = 1, className = '' }: { lines: string[], start?: number, step?: number, className?: string }) {
    const [round, setRound] = useState(0);

    return (
        <span className={`${styles.bubble} ${className}`} onAnimationIteration={() => setRound((current) => current + 1)}>
            {lines[(start + step * round) % lines.length]}
        </span>
    );
}
