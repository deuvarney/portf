import styles from './character.module.scss';

// hair as locks standing up from the head
const hair = 'M17 29 L12 21 L18 18 L12 11 L21 12 L19 2 L27 8 L30 -2 L35 7 L43 1 L43 10 L51 11 L45 18 L49 23 L43 28 Q43 18 35 17 Q25 15 20 20 Z';

export type Outfit = 'jacket' | 'winter' | 'santa' | 'elf' | 'beach' | 'party';
export type Hat = 'none' | 'santa' | 'elf' | 'party';

export const OUTFITS: Record<Outfit, { coat: string; trim: string; sleeve: string; cuff: string; legs: string }> = {
    jacket: { coat: '#7b5236', trim: '#5d3c28', sleeve: '#6d472e', cuff: '#c3c4ca', legs: '#2f3a57' },
    winter: { coat: '#7b5236', trim: '#5d3c28', sleeve: '#6d472e', cuff: '#c3c4ca', legs: '#2f3a57' },
    santa: { coat: '#c0392b', trim: '#f4f4f6', sleeve: '#a92f27', cuff: '#f4f4f6', legs: '#8f2720' },
    elf: { coat: '#2e8b57', trim: '#c0392b', sleeve: '#27704a', cuff: '#c0392b', legs: '#245c3d' },
    beach: { coat: '#e4572e', trim: '#f6c453', sleeve: '#c9482a', cuff: '#c98a5e', legs: '#2a9d8f' },
    party: { coat: '#2b2f4a', trim: '#1c1f35', sleeve: '#232640', cuff: '#c3c4ca', legs: '#1c1f35' },
};

// A small cartoon of the site's owner, seen from the front. The poses are all in the styles, so any
// scene can use them. Colors are artwork
// `year` puts on the party glasses for it, four digits
export default function Figure({ outfit = 'jacket', hat = 'none', year }: { outfit?: Outfit; hat?: Hat; year?: string }) {
    const wear = OUTFITS[outfit];
    const santa = outfit === 'santa';
    const elf = outfit === 'elf';
    const beach = outfit === 'beach';
    const party = outfit === 'party';
    const beardColor = santa ? '#f4f4f6' : '#3a2416';

    return (
        <svg className={styles.figure} viewBox="0 -4 60 116">
            <g className={`${styles.leg} ${styles.leftLeg}`}>
                {beach ? (
                    <g>
                        {/* shorts and sandals */}
                        <path d="M23 88 H28.5 L28 105 H23.5 Z" fill="#c98a5e" />
                        <path d="M22 74 H29.5 L29.5 90 H22 Z" fill={wear.legs} />
                        <path d="M20 108 Q20 104 25 104 H30 V108 Z" fill="#8b5e34" />
                    </g>
                ) : (
                    <g>
                        <path d="M22 74 H29.5 L29 104 H22.5 Z" fill={wear.legs} />
                        <path d="M19 108 Q19 101 25 102 H30 V108 Z" fill="#1f1a18" />
                    </g>
                )}
            </g>
            <g className={`${styles.leg} ${styles.rightLeg}`}>
                {beach ? (
                    <g>
                        <path d="M31.5 88 H37 L36.5 105 H32 Z" fill="#c98a5e" />
                        <path d="M30.5 74 H38 V90 H30.5 Z" fill={wear.legs} />
                        <path d="M30 108 V104 H35 Q40 104 40 108 Z" fill="#8b5e34" />
                    </g>
                ) : (
                    <g>
                        <path d="M30.5 74 H38 L37.5 104 H31 Z" fill={wear.legs} />
                        <path d="M30 108 V102 H35 Q41 101 41 108 Z" fill="#1f1a18" />
                    </g>
                )}
            </g>

            <g className={styles.body}>
                <path d="M16 50 Q17 42 30 42 Q43 42 44 50 L45 77 Q30 81 15 77 Z" fill={wear.coat} />
                {beach ? (
                    <g>
                        {/* an open holiday shirt covered in flowers */}
                        <path d="M26 42 H34 L30 52 Z" fill="#c98a5e" />
                        <path d="M26 42 L21 46 L28 52 Z M34 42 L39 46 L32 52 Z" fill={wear.trim} />
                        <path d="M30 52 V79" stroke={wear.sleeve} strokeWidth="1" />
                        {[[21, 57], [37, 54], [25, 70], [40, 68], [34, 75], [19, 74], [36, 62]].map(([x, y]) => (
                            <g key={`${x} ${y}`}>
                                <path d={`M${x - 3} ${y} h6 M${x} ${y - 3} v6`} stroke="#fff4e0" strokeWidth="2.2" strokeLinecap="round" />
                                <circle cx={x} cy={y} r="1.2" fill={wear.trim} />
                            </g>
                        ))}
                    </g>
                ) : (
                    <g>
                        <path d="M24 43 H36 L32 66 H28 Z" fill="#c3c4ca" />
                        {/* the raised collar */}
                        <path d="M24 41 L18 49 L28 60 Z M36 41 L42 49 L32 60 Z" fill={wear.trim} />
                        <path d="M30 63 V79" stroke={wear.trim} strokeWidth="1" />
                    </g>
                )}
                {santa && (
                    <g>
                        <path d="M15 76 Q30 80 45 76" fill="none" stroke="#f4f4f6" strokeWidth="4" />
                        <path d="M16 66 Q30 69 44 66" fill="none" stroke="#1f1a18" strokeWidth="4" />
                        <rect x="27" y="64.5" width="6" height="6" rx="1" fill="none" stroke="#e8c24a" strokeWidth="1.5" />
                    </g>
                )}
                {party && (
                    <g>
                        {/* a bow tie and gold buttons */}
                        <path d="M30 45 L24 41.5 V48.5 Z M30 45 L36 41.5 V48.5 Z" fill="#e8c24a" />
                        <circle cx="30" cy="45" r="1.8" fill="#c9482a" />
                        <circle cx="30" cy="58" r="1.2" fill="#e8c24a" />
                        <circle cx="30" cy="66" r="1.2" fill="#e8c24a" />
                        <circle cx="30" cy="74" r="1.2" fill="#e8c24a" />
                    </g>
                )}
                {elf && <path d="M17 45 L21 53 L25 46 L30 55 L35 46 L39 53 L43 45 Q30 39 17 45 Z" fill="#c0392b" />}
                <rect x="27" y="36" width="6" height="8" fill="#b97c52" />

                <g className={`${styles.arm} ${styles.leftArm}`}>
                    <path d="M19 49 Q13 58 13 73" fill="none" stroke={beach ? '#c98a5e' : wear.sleeve} strokeWidth={beach ? 5.5 : 7} strokeLinecap="round" />
                    {beach && <path d="M19 49 Q15 55 14.2 61" fill="none" stroke={wear.sleeve} strokeWidth="7.5" />}
                    <circle cx="13" cy="78" r="3.8" fill="#c98a5e" />
                </g>
                <g className={`${styles.arm} ${styles.rightArm}`}>
                    <path d="M41 49 Q47 58 47 73" fill="none" stroke={beach ? '#c98a5e' : wear.sleeve} strokeWidth={beach ? 5.5 : 7} strokeLinecap="round" />
                    {beach && <path d="M41 49 Q45 55 45.8 61" fill="none" stroke={wear.sleeve} strokeWidth="7.5" />}
                    <circle cx="47" cy="78" r="3.8" fill="#c98a5e" />
                </g>
                {/* raised to wave: elbow out, and only the forearm moves. Stands in for the right arm */}
                <g className={styles.waveArm}>
                    <path d="M41 49 L51.5 57" fill="none" stroke={wear.sleeve} strokeWidth="7" strokeLinecap="round" />
                    <g className={styles.forearm}>
                        <path d="M51.5 57 L54.5 42" fill="none" stroke={beach ? '#c98a5e' : wear.sleeve} strokeWidth={beach ? 5.5 : 6.5} strokeLinecap="round" />
                        <circle cx="55.3" cy="38" r="3.8" fill="#c98a5e" />
                    </g>
                </g>
                {/* where a stretched arm starts from */}
                <circle data-shoulder="left" cx="19" cy="50" r="0.5" fill="none" />
                <circle data-shoulder="right" cx="41" cy="50" r="0.5" fill="none" />

                {outfit === 'winter' && (
                    <g fill="#c0392b">
                        <path d="M33 45 L38 45 L40 66 L34 67 Z" />
                        <path d="M20 39 Q30 46 40 39 L41 45 Q30 53 19 45 Z" />
                    </g>
                )}

                <g className={styles.head}>
                    {elf && <path d="M19 24 L9 18 L18 32 Z M41 24 L51 18 L42 32 Z" fill="#c98a5e" />}
                    <circle cx="17.5" cy="28" r="3" fill="#b97c52" />
                    <circle cx="42.5" cy="28" r="3" fill="#b97c52" />
                    <ellipse cx="30" cy="27" rx="12.5" ry="14" fill="#c98a5e" />
                    <path d={hair} fill="#4a2a18" />
                    <path d="M21 12 L24 17 M28 8 L30 15 M38 9 L36 16 M45 13 L40 18 M16 19 L21 20" stroke="#8a5830" strokeWidth="1.4" strokeLinecap="round" />

                    {santa && <path d="M18 30 Q17 49 30 55 Q43 49 42 30 Q36 37 30 36 Q24 37 18 30 Z" fill="#f4f4f6" />}

                    <g className={styles.face}>
                        <path d="M21 21.5 Q24.5 19.8 28 21.3 M32 21.3 Q35.5 19.8 39 21.5" fill="none" stroke="#3a2416" strokeWidth="1.5" strokeLinecap="round" />
                        <ellipse cx="24.8" cy="26" rx="2.3" ry="1.9" fill="#fff" />
                        <ellipse cx="35.2" cy="26" rx="2.3" ry="1.9" fill="#fff" />
                        <circle className={styles.pupil} cx="24.8" cy="26" r="1.3" fill="#241409" />
                        <circle className={styles.pupil} cx="35.2" cy="26" r="1.3" fill="#241409" />
                        {year ? (
                            <g>
                                {/* party glasses: each digit is a frame, and the eyes look through the two in the middle. Red, so they can be told from far off against a bright day sky */}
                                <g fill="rgba(255, 255, 255, 0.3)" stroke="#c4162a" strokeWidth="1.2">
                                    <circle cx="24.8" cy="26" r="4.6" />
                                    <circle cx="35.2" cy="26" r="4.6" />
                                </g>
                                <path d="M29.2 25.5 H30.8" stroke="#c4162a" strokeWidth="1.4" />
                                {year.slice(0, 4).split('').map((digit, i) => (
                                    <text key={i} x={14.4 + i * 10.3} y={30.4} className={i === 1 || i === 2 ? styles.lensDigit : styles.glassDigit} textAnchor="middle" fontSize="11.5" fontWeight="900" stroke="#fff" strokeWidth="1.1" fill="#e5192e" paintOrder="stroke">
                                        {digit}
                                    </text>
                                ))}
                            </g>
                        ) : (
                            <g>
                                {/* rectangular glasses */}
                                <g fill="rgba(190, 225, 255, 0.14)" stroke="#8d7a5c" strokeWidth="1">
                                    <rect x="20.2" y="23" width="9" height="6.4" rx="1.4" />
                                    <rect x="30.8" y="23" width="9" height="6.4" rx="1.4" />
                                </g>
                                <path d="M29.2 25 Q30 24.2 30.8 25 M20.2 25 L17.5 24.5 M39.8 25 L42.5 24.5" fill="none" stroke="#8d7a5c" strokeWidth="1" />
                            </g>
                        )}
                        <path d="M30 28 Q28.6 31.5 30.8 32" fill="none" stroke="#9c6540" strokeWidth="1" strokeLinecap="round" />
                        <path d="M25 34.6 Q30 32.6 35 34.6" fill="none" stroke={beardColor} strokeWidth={santa ? 3 : 1.6} strokeLinecap="round" />
                        <path className={styles.mouth} d="M26.5 35.6 Q30 39 33.5 35.6 Z" fill="#fff" stroke="#6e3326" strokeWidth="0.8" />
                        {!santa && <path d="M27.5 39.2 Q30 38.4 32.5 39.2 Q31.8 42.6 30 42.8 Q28.2 42.6 27.5 39.2 Z" fill="#3a2416" />}
                    </g>

                    {hat === 'santa' && (
                        <g>
                            <path d="M17 17 Q21 -3 39 0 Q52 2 53 17 L47 14 Q45 8 42 10 L43 17 Z" fill="#c0392b" />
                            <rect x="15.5" y="13.5" width="29" height="6" rx="3" fill="#f4f4f6" />
                            <circle cx="51" cy="18" r="3.6" fill="#f4f4f6" />
                        </g>
                    )}
                    {hat === 'party' && (
                        <g>
                            {/* a striped cone with a pom-pom, tilted a little */}
                            <path d="M20 17 L34 -9 L45 15 Z" fill="#e8c24a" />
                            <path d="M25 11 L31 3 L39 9 Z M31.5 -2 L36 3 L41 -1 Z" fill="#c9482a" />
                            <path d="M18 16.5 Q32 21 47 15.5" fill="none" stroke="#c9482a" strokeWidth="2.4" strokeLinecap="round" />
                            <circle cx="34" cy="-9.5" r="3.4" fill="#f4f4f6" />
                        </g>
                    )}
                    {hat === 'elf' && (
                        <g>
                            <path d="M17 17 L29 -5 Q41 -3 48 9 L42 8 L43 17 Z" fill="#2e8b57" />
                            <path d="M15.5 14 H44.5 L42 19.5 L38 16 L34 19.5 L30 16 L26 19.5 L22 16 L18 19.5 Z" fill="#c0392b" />
                            <circle cx="48" cy="11" r="2.8" fill="#e8c24a" />
                        </g>
                    )}
                </g>
            </g>
        </svg>
    );
}
