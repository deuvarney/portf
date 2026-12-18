import styles from './sky.module.scss';

// A disc, a halo and a ring of glow. By day it is white-hot, at sunset orange: the colors are
// set by the theme. The daytime beams and lens flare are drawn around it (see Sky)
export default function Sun() {
    return (
        <svg viewBox="-60 -60 120 120">
            <defs>
                <radialGradient id="sky-sun-disc" cx="-8" cy="-10" r="42" gradientUnits="userSpaceOnUse">
                    <stop offset="0" className={styles.sunCore} />
                    <stop offset="0.55" className={styles.sunBody} />
                    <stop offset="1" className={styles.sunEdge} />
                </radialGradient>
                <radialGradient id="sky-sun-halo">
                    <stop offset="0.45" className={styles.sunHalo} />
                    <stop offset="1" className={styles.sunHalo} stopOpacity="0" />
                </radialGradient>
                {/* the warm ring that keeps a pale sun from fading into a pale sky */}
                <radialGradient id="sky-sun-ring">
                    <stop offset="0.6" stopColor="#ffb71c" />
                    <stop offset="0.74" stopColor="#ffc635" stopOpacity="0.6" />
                    <stop offset="1" stopColor="#ffd257" stopOpacity="0" />
                </radialGradient>
            </defs>

            <circle className={styles.halo} r="54" fill="url(#sky-sun-halo)" />
            <circle className={styles.corona} r="48" fill="url(#sky-sun-ring)" />
            <circle r="31" fill="url(#sky-sun-disc)" />
        </svg>
    );
}
