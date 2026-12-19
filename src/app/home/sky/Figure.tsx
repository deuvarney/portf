import styles from './character.module.scss';

// hair as locks standing up from the head
const hair = 'M17 29 L12 21 L18 18 L12 11 L21 12 L19 2 L27 8 L30 -2 L35 7 L43 1 L43 10 L51 11 L45 18 L49 23 L43 28 Q43 18 35 17 Q25 15 20 20 Z';

// A small cartoon of the site's owner, seen from the front. The poses are all in the styles, so any
// scene can use them. Colors are artwork
export default function Figure() {
    return (
        <svg className={styles.figure} viewBox="0 -4 60 116">
            <g className={`${styles.leg} ${styles.leftLeg}`}>
                <path d="M22 74 H29.5 L29 104 H22.5 Z" fill="#2f3a57" />
                <path d="M19 108 Q19 101 25 102 H30 V108 Z" fill="#1f1a18" />
            </g>
            <g className={`${styles.leg} ${styles.rightLeg}`}>
                <path d="M30.5 74 H38 L37.5 104 H31 Z" fill="#2f3a57" />
                <path d="M30 108 V102 H35 Q41 101 41 108 Z" fill="#1f1a18" />
            </g>

            <g className={styles.body}>
                <path d="M16 50 Q17 42 30 42 Q43 42 44 50 L45 77 Q30 81 15 77 Z" fill="#7b5236" />
                <path d="M24 43 H36 L32 66 H28 Z" fill="#c3c4ca" />
                {/* the raised collar */}
                <path d="M24 41 L18 49 L28 60 Z M36 41 L42 49 L32 60 Z" fill="#5d3c28" />
                <path d="M30 63 V79" stroke="#4a2f20" strokeWidth="1" />
                <rect x="27" y="36" width="6" height="8" fill="#b97c52" />

                <g className={`${styles.arm} ${styles.leftArm}`}>
                    <path d="M19 49 Q13 58 13 73" fill="none" stroke="#6d472e" strokeWidth="7" strokeLinecap="round" />
                    <circle cx="13" cy="78" r="3.8" fill="#c98a5e" />
                </g>
                <g className={`${styles.arm} ${styles.rightArm}`}>
                    <path d="M41 49 Q47 58 47 73" fill="none" stroke="#6d472e" strokeWidth="7" strokeLinecap="round" />
                    <circle cx="47" cy="78" r="3.8" fill="#c98a5e" />
                </g>
                {/* where a stretched arm starts from */}
                <circle data-shoulder="left" cx="19" cy="50" r="0.5" fill="none" />
                <circle data-shoulder="right" cx="41" cy="50" r="0.5" fill="none" />

                <g className={styles.head}>
                    <circle cx="17.5" cy="28" r="3" fill="#b97c52" />
                    <circle cx="42.5" cy="28" r="3" fill="#b97c52" />
                    <ellipse cx="30" cy="27" rx="12.5" ry="14" fill="#c98a5e" />
                    <path d={hair} fill="#4a2a18" />
                    <path d="M21 12 L24 17 M28 8 L30 15 M38 9 L36 16 M45 13 L40 18 M16 19 L21 20" stroke="#8a5830" strokeWidth="1.4" strokeLinecap="round" />

                    <g className={styles.face}>
                        <path d="M21 21.5 Q24.5 19.8 28 21.3 M32 21.3 Q35.5 19.8 39 21.5" fill="none" stroke="#3a2416" strokeWidth="1.5" strokeLinecap="round" />
                        <ellipse cx="24.8" cy="26" rx="2.3" ry="1.9" fill="#fff" />
                        <ellipse cx="35.2" cy="26" rx="2.3" ry="1.9" fill="#fff" />
                        <circle className={styles.pupil} cx="24.8" cy="26" r="1.3" fill="#241409" />
                        <circle className={styles.pupil} cx="35.2" cy="26" r="1.3" fill="#241409" />
                        {/* rectangular glasses */}
                        <g fill="rgba(190, 225, 255, 0.14)" stroke="#8d7a5c" strokeWidth="1">
                            <rect x="20.2" y="23" width="9" height="6.4" rx="1.4" />
                            <rect x="30.8" y="23" width="9" height="6.4" rx="1.4" />
                        </g>
                        <path d="M29.2 25 Q30 24.2 30.8 25 M20.2 25 L17.5 24.5 M39.8 25 L42.5 24.5" fill="none" stroke="#8d7a5c" strokeWidth="1" />
                        <path d="M30 28 Q28.6 31.5 30.8 32" fill="none" stroke="#9c6540" strokeWidth="1" strokeLinecap="round" />
                        <path d="M25 34.6 Q30 32.6 35 34.6" fill="none" stroke="#3a2416" strokeWidth="1.6" strokeLinecap="round" />
                        <path className={styles.mouth} d="M26.5 35.6 Q30 39 33.5 35.6 Z" fill="#fff" stroke="#6e3326" strokeWidth="0.8" />
                        <path d="M27.5 39.2 Q30 38.4 32.5 39.2 Q31.8 42.6 30 42.8 Q28.2 42.6 27.5 39.2 Z" fill="#3a2416" />
                    </g>
                </g>
            </g>
        </svg>
    );
}
