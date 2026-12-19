"use client";
import * as React from 'react';

import styles from './flurry.module.scss';

// An original snowman who has come to life. He stays put and takes turns at these
type Act = 'rest' | 'sway' | 'turn' | 'wave' | 'tap' | 'talk';
const ACTS: Act[] = ['sway', 'turn', 'wave', 'tap', 'talk', 'talk'];

const LINES = [
    'Oh! Hello. I was just chilling.',
    'Is it cold, or is it me? It is me.',
    'Three segments. Zero bugs.',
    'Please do not mention spring.',
    'This nose is locally grown.',
    'Somebody said cocoa. Rude.',
    'I have been standing here all sprint.',
    'Nice jacket. I went with mittens.',
];
const TAPPING = 'Tap, tap. Still all snow up here.';

const ARRIVE_MS = 2500;
const ACT_MS = 2600;
const REST_MS = 1600;

const Mitten = ({ x, y }: { x: number; y: number }) => (
    <g fill="#d0392e">
        <circle cx={x} cy={y} r="6" />
        <circle cx={x + 5} cy={y - 3} r="2.6" />
    </g>
);

/** `left` is where he stands. While `quiet`, someone else is speaking: he moves but says nothing. */
export default function Flurry({ left, quiet = false }: { left: string; quiet?: boolean }) {
    const [act, setAct] = React.useState<Act>('rest');
    const [facing, setFacing] = React.useState<'left' | 'right'>('right');
    const [line, setLine] = React.useState('');
    const quietRef = React.useRef(quiet);
    quietRef.current = quiet;

    React.useEffect(() => {
        let timer: ReturnType<typeof setTimeout>;
        let previous: Act = 'rest';
        let said = Math.floor(Math.random() * LINES.length);

        const perform = () => {
            // never the same twice running, and no talking over anyone
            const choices = ACTS.filter((choice) => choice !== previous && !(choice === 'talk' && quietRef.current));
            const next = choices[Math.floor(Math.random() * choices.length)];
            previous = next;
            setAct(next);
            if (next === 'turn') setFacing((side) => (side === 'left' ? 'right' : 'left'));
            setLine(next === 'talk' ? LINES[said++ % LINES.length] : next === 'tap' && !quietRef.current ? TAPPING : '');
            timer = setTimeout(rest, ACT_MS);
        };
        const rest = () => {
            setAct('rest');
            setLine('');
            timer = setTimeout(perform, REST_MS);
        };
        timer = setTimeout(perform, ARRIVE_MS);
        return () => clearTimeout(timer);
    }, []);

    const speech = quiet ? '' : line;

    return (
        <div className={styles.flurry} style={{ left }} data-act={act} data-facing={facing} data-talking={speech ? '' : undefined} aria-hidden="true">
            {speech && <p key={speech} className={styles.bubble}>{speech}</p>}
            <svg viewBox="0 0 100 128">
                <ellipse cx="50" cy="124" rx="36" ry="4" fill="rgba(0, 0, 0, 0.18)" />
                <circle cx="50" cy="100" r="26" fill="#e6eef9" />

                {/* everything above the waist leans together */}
                <g className={styles.top}>
                    <g className={styles.leftArm}>
                        <path d="M33 66 L12 78 M20 73 L14 68" fill="none" stroke="#6b4a32" strokeWidth="3.2" strokeLinecap="round" />
                        <Mitten x={11} y={79} />
                    </g>
                    <circle cx="50" cy="71" r="20" fill="#f4f8fe" />
                    <circle cx="50" cy="70" r="2.4" fill="#333" /><circle cx="50" cy="80" r="2.4" fill="#333" />

                    {/* one arm down, and the two it swaps for */}
                    <g className={styles.rightArm}>
                        <path d="M67 66 L88 78 M80 73 L86 68" fill="none" stroke="#6b4a32" strokeWidth="3.2" strokeLinecap="round" />
                        <Mitten x={89} y={79} />
                    </g>
                    <g className={styles.waveArm}>
                        <path d="M67 66 L85 62" fill="none" stroke="#6b4a32" strokeWidth="3.2" strokeLinecap="round" />
                        <g className={styles.waveForearm}>
                            <path d="M85 62 L92 42" fill="none" stroke="#6b4a32" strokeWidth="3.2" strokeLinecap="round" />
                            <Mitten x={93} y={39} />
                        </g>
                    </g>

                    <g className={styles.head}>
                        <circle cx="50" cy="39" r="17" fill="#fbfdff" />
                        <g className={styles.face}>
                            <circle cx="45" cy="35" r="2.3" fill="#222" /><circle cx="57" cy="35" r="2.3" fill="#222" />
                            <path d="M53 40 L72 43 L53 45 Z" fill="#f08a24" />
                            <path className={styles.mouth} d="M44 48 Q51 53 58 48" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
                        </g>
                        {/* a bobble hat */}
                        <path d="M32 29 Q33 8 50 8 Q67 8 68 29 Z" fill="#1f8f8a" />
                        <rect x="30" y="24" width="40" height="8" rx="4" fill="#f4f7fb" />
                        <circle cx="50" cy="7" r="6" fill="#f4f7fb" />
                    </g>

                    {/* scarf */}
                    <path d="M34 52 Q50 62 66 52 L67 58 Q50 69 33 58 Z" fill="#f2784b" />
                    <path d="M60 58 L66 79 L74 76 L68 55 Z" fill="#f2784b" />
                    <path d="M42 58 l1 5 M52 60 v5 M63 66 l8 -2.5 M65 72 l8 -2.5" stroke="#1f8f8a" strokeWidth="2.6" />

                    <g className={styles.tapArm}>
                        <path d="M67 66 L89 46" fill="none" stroke="#6b4a32" strokeWidth="3.2" strokeLinecap="round" />
                        <g className={styles.tapForearm}>
                            <path d="M89 46 L70 24" fill="none" stroke="#6b4a32" strokeWidth="3.2" strokeLinecap="round" />
                            <Mitten x={67} y={21} />
                        </g>
                    </g>
                </g>
            </svg>
        </div>
    );
}
