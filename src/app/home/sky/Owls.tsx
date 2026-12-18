import styles from './sky.module.scss';

function Owl() {
    return (
        <g>
            <path className={styles.owlBody} d="M-17 -30 C-22 -12 -16 0 0 0 C16 0 22 -12 17 -30 Z" />
            <path className={styles.owlWing} d="M-17 -30 C-21 -17 -17 -6 -8 -3 C-10 -13 -11 -23 -9 -30 Z" />
            <path className={styles.owlWing} d="M17 -30 C21 -17 17 -6 8 -3 C10 -13 11 -23 9 -30 Z" />
            <path className={styles.owlFeet} d="M-9 0 v4 M-5 0 v4 M5 0 v4 M9 0 v4" />
            <g className={styles.owlHead}>
                <path className={styles.owlBody} d="M-18 -34 L-19 -58 L-9 -50 Q0 -54 9 -50 L19 -58 L18 -34 C18 -22 -18 -22 -18 -34 Z" />
                <g className={styles.owlFace}>
                    <circle className={styles.owlDisc} cx="-7.5" cy="-38" r="9" />
                    <circle className={styles.owlDisc} cx="7.5" cy="-38" r="9" />
                    <g className={styles.owlEyes}>
                        <circle className={styles.owlIris} cx="-7.5" cy="-38" r="5.5" />
                        <circle className={styles.owlIris} cx="7.5" cy="-38" r="5.5" />
                        <circle className={styles.owlPupil} cx="-7.5" cy="-38" r="2.5" />
                        <circle className={styles.owlPupil} cx="7.5" cy="-38" r="2.5" />
                    </g>
                    <path className={styles.owlBeak} d="M-3 -33 L3 -33 L0 -27 Z" />
                </g>
            </g>
        </g>
    );
}

// where each cluster of leaves hangs, and how it is turned
const clusters = [
    [20, 6, -20], [40, 34, 30], [62, 24, 45], [176, 80, 40], [172, 128, 110], [170, 62, 0], [144, 140, 150], [7, 17, -60],
];

function Leaves({ x, y, turn, delay }: { x: number; y: number; turn: number; delay: number }) {
    return (
        <g transform={`translate(${x} ${y}) rotate(${turn})`}>
            {/* sways about the tip of the twig */}
            <g className={styles.leaves} style={{ animationDelay: `${-delay}s` }}>
                {[-55, 0, 55].map((angle) => (
                    <path key={angle} className={styles.leaf} transform={`rotate(${angle})`} d="M0 0 C-4 -4 -4 -10 0 -14 C4 -10 4 -4 0 0 Z" />
                ))}
            </g>
        </g>
    );
}

// A tree in the corner of the sky with an owl on its branch. The second is mirrored
export function OwlTree({ className, second = false }: { className: string; second?: boolean }) {
    return (
        <svg className={`${className} ${second ? styles.secondOwl : ''}`} viewBox="0 0 200 170">
            <g transform={second ? 'translate(200 0) scale(-1 1)' : undefined}>
                <path className={styles.wood} d="M0 170 L0 14 C8 24 14 20 20 6 C20 30 18 40 20 62 C28 58 36 48 40 34 C42 56 34 76 26 100 C50 104 76 100 104 101 C132 102 152 94 176 80 C166 96 152 104 138 108 C152 110 164 116 172 128 C154 120 138 116 118 114 C86 112 56 118 34 118 C34 140 40 158 58 170 Z" />
                {/* roots */}
                <path className={styles.wood} d="M40 148 C46 162 60 164 80 170 L30 170 Z" />
                <g className={styles.twigs}>
                    <path strokeWidth="3" d="M38 44 C46 36 54 34 62 24 M46 37 C44 30 40 28 40 34" />
                    <path strokeWidth="2" d="M20 30 C14 24 10 24 7 17" />
                    <path strokeWidth="3.5" d="M150 92 C160 84 162 74 170 62 M160 80 C154 74 150 74 146 68" />
                    <path strokeWidth="3" d="M128 116 C132 128 140 130 144 140 M136 129 C130 132 128 138 122 138" />
                    <path strokeWidth="2" d="M158 121 C164 122 168 124 172 128" />
                </g>
                {clusters.map(([x, y, turn], i) => <Leaves key={`${x} ${y}`} x={x} y={y} turn={turn} delay={i * 0.7} />)}
                <path className={styles.bark} d="M6 44 C11 70 5 92 9 118 C12 138 8 154 12 170 M16 60 C22 82 16 96 21 108 M23 126 C20 142 28 156 34 168 M5 96 C8 104 6 112 8 118" />
                <path className={styles.bark} d="M30 108 C52 105 70 111 96 107 M104 110 C120 108 134 114 150 122 M112 104 C130 102 144 96 158 90 M44 114 C54 113 62 114 68 112" />
                <path className={styles.moonlit} d="M34 101 C50 104 76 100 104 101 C132 102 152 94 176 80 M20 62 C28 58 36 48 40 34 M20 6 C20 30 18 40 20 62" />
                <ellipse className={styles.hollow} cx="18" cy="134" rx="6.5" ry="10" />
                <g transform="translate(84 101)">
                    <Owl />
                </g>
            </g>
        </svg>
    );
}
