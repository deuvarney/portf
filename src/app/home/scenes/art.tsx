import { CSSProperties } from 'react';

// Holiday pieces that more than one place uses. All drawn for this site

type Props = { className?: string; style?: CSSProperties };

export const Cane = (props: Props) => (
    <svg {...props} viewBox="0 0 16 36">
        <path d="M6 36 V9 Q6 2 11 3 Q15 5 13 11" fill="none" stroke="#f4f4f6" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M6 36 V9 Q6 2 11 3 Q15 5 13 11" fill="none" stroke="#d0392e" strokeWidth="4.5" strokeDasharray="4 4" />
    </svg>
);

export const Snowman = (props: Props) => (
    <svg {...props} viewBox="0 0 44 74">
        <ellipse cx="22" cy="72" rx="18" ry="2.5" fill="rgba(0, 0, 0, 0.18)" />
        <circle cx="22" cy="58" r="14" fill="#e6eef9" />
        <circle cx="22" cy="39" r="11" fill="#f2f6fc" />
        <circle cx="22" cy="22" r="9" fill="#fbfdff" />
        <path d="M12 37 L1 27 M5 31 L2 24 M32 37 L43 27 M39 31 L43 25" fill="none" stroke="#6b4a32" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="19" cy="20" r="1.4" fill="#222" /><circle cx="25" cy="20" r="1.4" fill="#222" />
        <path d="M22 23 L32 25 L22 26.500 Z" fill="#f08a24" />
        <path d="M14 16 Q22 3 30 16 Z" fill="#3f6fb5" />
        <path d="M14 16 H30" stroke="#f4f7fb" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="22" cy="7" r="3" fill="#eef3fa" />
        <path d="M14 29 Q22 34 30 29 M27 31 L31 42" fill="none" stroke="#d0392e" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="22" cy="37" r="1.6" fill="#333" /><circle cx="22" cy="44" r="1.6" fill="#333" />
    </svg>
);

// a gingerbread house: iced roof, gumdrops and lit windows. `name` puts a board over the door
export const Cabin = ({ name, glow, ...props }: Props & { name?: string; glow: string }) => (
    <svg {...props} viewBox="0 0 84 66">
        <rect x="57" y="10" width="9" height="18" fill="#7c4524" />
        <rect x="55.5" y="8.5" width="12" height="4" rx="2" fill="#f4f7fb" />
        <path d="M14 62 V32 L42 10 L70 32 V62 Z" fill="#9a5b30" />
        <path d="M4 37 L42 6 L80 37" fill="none" stroke="#f4f7fb" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M10 37 q4 6 8 -1 q3 7 8 -5 q3 6 7 -4 M50 27 q4 7 8 2 q3 8 8 3 q4 6 8 1" fill="none" stroke="#f4f7fb" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M34 62 V46 Q34 38 42 38 Q50 38 50 46 V62 Z" fill="#5c331b" stroke="#f4f7fb" strokeWidth="1.4" />
        <circle cx="47" cy="52" r="1.2" fill="#e8c24a" />
        <g className={glow} fill="#ffd66b">
            <rect x="19" y="41" width="11" height="11" rx="1.5" />
            <rect x="54" y="41" width="11" height="11" rx="1.5" />
            <circle cx="42" cy="22" r="4.5" />
        </g>
        <path d="M24.500 41 V52 M19 46.500 H30 M59.500 41 V52 M54 46.500 H65 M42 17.500 V26.500 M37.500 22 H46.500" stroke="#7c4524" strokeWidth="1" />
        <path d="M18 41 h13 M53 41 h13 M18 53 h13 M53 53 h13" stroke="#f4f7fb" strokeWidth="1.6" strokeLinecap="round" />
        {[[17, 59, '#d0392e'], [25, 59, '#2e8b57'], [59, 59, '#2e8b57'], [67, 59, '#d0392e'], [42, 6, '#d0392e']].map(([x, y, fill]) => (
            <circle key={`${x} ${y}`} cx={x} cy={y} r="2.6" fill={`${fill}`} />
        ))}
        {name && (
            <g>
                <rect x="27" y="29" width="30" height="7.5" rx="2" fill="#2e8b57" stroke="#f4f7fb" strokeWidth="0.8" />
                <text x="42" y="34.600" fill="#fff" fontSize="4.8" fontWeight="700" textAnchor="middle">{name}</text>
            </g>
        )}
    </svg>
);

export const Sign = (props: Props) => (
    <svg {...props} viewBox="0 0 58 62">
        <path d="M12 62 V6" stroke="#f4f4f6" strokeWidth="6" strokeLinecap="round" />
        <path d="M12 62 V6" stroke="#d0392e" strokeWidth="6" strokeDasharray="6 7" />
        <circle cx="12" cy="6" r="5" fill="#e8c24a" />
        <path d="M15 16 H50 L56 23 L50 30 H15 Z" fill="#7c4524" />
        <path d="M15 16 H50" stroke="#f4f7fb" strokeWidth="2.5" strokeLinecap="round" />
        <text x="32" y="26" fill="#fff" fontSize="9" fontWeight="700" textAnchor="middle">N. Pole</text>
    </svg>
);

// one reindeer, facing left, its antlers up to 28 above its place
export const Reindeer = ({ x, legs }: { x: number; legs?: string }) => (
    <g transform={`translate(${x} 22)`}>
        <g className={legs} stroke="#6e4526" strokeWidth="3" strokeLinecap="round">
            <path d="M16 30 L9 44 M20 31 L22 46" />
            <path d="M38 31 L34 45 M42 30 L51 42" />
        </g>
        <ellipse cx="29" cy="27" rx="17" ry="9" fill="#8a5a32" />
        <path d="M17 24 L9 10 L16 8 L24 21 Z" fill="#8a5a32" />
        <ellipse cx="9" cy="11" rx="8" ry="5.5" fill="#8a5a32" />
        <circle cx="7" cy="9.5" r="1.3" fill="#1d120a" />
        <path d="M12 6 Q10 -4 3 -6 M10 0 L4 0 M14 6 Q18 -3 25 -4 M17 0 L20 -7" fill="none" stroke="#c9a06a" strokeWidth="2" strokeLinecap="round" />
        <path d="M45 23 L51 19" stroke="#e9ddcd" strokeWidth="4" strokeLinecap="round" />
    </g>
);
