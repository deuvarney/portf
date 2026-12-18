import { CSSProperties } from 'react';
import styles from './sky.module.scss';

// shared by every cloud on the page, so they are declared once
export function CloudShading() {
    return (
        <svg width="0" height="0">
            <linearGradient id="sky-cloud" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0.3" stopColor="#fff" />
                <stop offset="1" stopColor="#cfe2f6" />
            </linearGradient>
        </svg>
    );
}

export default function Cloud({ style }: { style: CSSProperties }) {
    return (
        <div className={styles.cloud} style={style}>
            <svg viewBox="0 0 120 62">
                {/* a paler bank behind, for depth */}
                <path className={styles.cloudBack} d="M36 46 C24 46 20 36 26 30 C27 18 41 12 51 18 C57 4 81 2 90 17 C101 13 112 22 109 32 C119 35 118 48 106 48 Z" />
                <path fill="url(#sky-cloud)" d="M20 56 C9 56 2 49 3 41 C4 33 12 28 21 30 C22 19 33 13 43 17 C49 6 68 5 75 20 C84 14 97 19 97 32 C108 30 117 37 116 45 C115 53 108 56 99 56 Z" />
                {/* the folds where one puff sits in front of the next */}
                <g className={styles.cloudFolds}>
                    <path d="M21 30 C28 30 33 34 34 40" />
                    <path d="M43 17 C39 21 38 26 39 30" />
                    <path d="M75 20 C68 23 65 29 66 35" />
                    <path d="M97 32 C91 33 87 37 86 42" />
                    <path d="M34 47 C42 42 52 43 57 49" />
                </g>
                <path className={styles.cloudShade} d="M9 50 C20 54 28 50 34 47 C42 56 56 55 62 49 C72 56 88 54 93 48 C100 52 109 51 114 49 C111 54 106 56 99 56 L20 56 C15 56 11 54 9 50 Z" />
            </svg>
            {/* the edge of the cloud, which turns gold near the sun. Like the sunset clouds, the light
                inside moves the opposite way, so it stays with the sun */}
            <span className={styles.cloudRim}><i /></span>
        </div>
    );
}
