import styles from './winter.module.scss';

// the crests of the sky's two hills
const near = 'M0 104 C160 84 300 118 470 108 C620 98 690 96 800 104 C960 116 1100 86 1240 100 C1330 109 1390 104 1440 98';
const far = 'M0 62 C120 34 250 40 380 66 C500 90 620 70 750 68 C880 66 930 82 1060 60 C1200 36 1320 46 1440 70';

// Snow lying on the ground, fading into the page below. `hills` also caps the far one
export default function SnowGround({ hills = false }: { hills?: boolean }) {
    return (
        <div className={`${styles.winter} ${styles.layer}`}>
            {hills && (
                <svg className={`${styles.ground} ${styles.farSnow}`} viewBox="0 0 1440 140" preserveAspectRatio="none">
                    <linearGradient id="snow-far" x1="0" y1="34" x2="0" y2="110" gradientUnits="userSpaceOnUse">
                        <stop offset="0" style={{ stopColor: 'var(--cap)' }} stopOpacity="0.85" />
                        <stop offset="1" style={{ stopColor: 'var(--cap)' }} stopOpacity="0.1" />
                    </linearGradient>
                    <path d={`${far} L1440 140 L0 140 Z`} fill="url(#snow-far)" />
                </svg>
            )}
            <svg className={styles.ground} viewBox="0 0 1440 140" preserveAspectRatio="none">
                <linearGradient id="snow-near" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" style={{ stopColor: 'var(--snow)' }} />
                    <stop offset="0.7" style={{ stopColor: 'var(--snow-shade)' }} />
                    <stop offset="1" style={{ stopColor: 'var(--bg)' }} />
                </linearGradient>
                <path d={`${near} L1440 140 L0 140 Z`} fill="url(#snow-near)" />
            </svg>
        </div>
    );
}
