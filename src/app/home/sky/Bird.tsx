import { CSSProperties } from 'react';
import styles from './sky.module.scss';

// One wing, pointing left. The inner half swings from the body and the outer half from the elbow,
// a moment behind, which is what reads as flapping
function Wing() {
    return (
        <g className={styles.wing}>
            <path d="M0 -1.6 C-3 -3.6 -6 -3.8 -9.5 -2.4 L-9 0.2 C-6 0.2 -3 1 0 2 Z" />
            <g className={styles.wingTip}>
                <path d="M-8.5 -2.6 C-13 -3 -17 -1.4 -20 1.8 C-15 0.4 -11.5 0.8 -8.5 0.4 Z" />
            </g>
        </g>
    );
}

export default function Bird({ delay }: { delay: number }) {
    return (
        <svg viewBox="-21 -13 42 26" className={styles.bird} style={{ '--beat': `${-delay}s` } as CSSProperties}>
            {/* the body lifts as the wings push down */}
            <g className={styles.birdBody}>
                <Wing />
                <g transform="scale(-1 1)"><Wing /></g>
                <ellipse rx="2" ry="3.4" />
                <circle cy="-3.6" r="1.6" />
                <path d="M-1.4 2.4 L-2.4 6 L0 5 L2.4 6 L1.4 2.4 Z" />
            </g>
        </svg>
    );
}
