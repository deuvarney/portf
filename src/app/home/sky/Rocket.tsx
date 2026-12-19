"use client";
import * as React from 'react';

import { prefersReducedMotion } from '@/utils/browserUtils';
import styles from './rocket.module.scss';

export type Outcome = 'catch' | 'miss';

const COUNT_MS = 800; // each number of the countdown
const FLIGHT_MS = 17000; // matches --flight in the styles
const EVENT = 'rocket:launch';

/** Launches the rocket with a chosen ending, for trying it out. */
export const launchRocket = (outcome?: Outcome) =>
    window.dispatchEvent(new CustomEvent(EVENT, { detail: { outcome } }));

type Run = { id: number; outcome: Outcome };

// A launch from a tower on the far hill, and a catch on the way back. Each theme lights it its own way
export default function Rocket() {
    const [run, setRun] = React.useState<Run | null>(null);
    const [flying, setFlying] = React.useState(false);
    const [caption, setCaption] = React.useState('');
    const art = React.useRef<HTMLDivElement>(null);
    const pad = React.useRef<HTMLDivElement>(null);

    const launch = React.useCallback((outcome?: Outcome) => {
        if (prefersReducedMotion()) return;
        setRun((last) => ({
            id: (last?.id || 0) + 1,
            outcome: outcome || (Math.random() < 0.2 ? 'miss' : 'catch'),
        }));
    }, []);

    React.useEffect(() => {
        const onLaunch = (event: Event) => launch((event as CustomEvent).detail?.outcome);
        window.addEventListener(EVENT, onLaunch);
        return () => window.removeEventListener(EVENT, onLaunch);
    }, [launch]);

    React.useEffect(() => {
        if (!run) return;
        setFlying(false);
        setCaption('3');
        const liftoff = COUNT_MS * 3;
        const at = (ms: number, then: () => void) => setTimeout(then, ms);
        const timers = [
            at(COUNT_MS, () => setCaption('2')),
            at(COUNT_MS * 2, () => setCaption('1')),
            at(liftoff, () => { setFlying(true); setCaption('Liftoff!'); }),
            at(liftoff + FLIGHT_MS * 0.34, () => setCaption('Stage separation')),
            at(liftoff + FLIGHT_MS * 0.55, () => setCaption('Booster coming home')),
            at(liftoff + FLIGHT_MS * 0.95, () => setCaption(run.outcome === 'catch' ? 'Caught it!' : 'We meant to do that.')),
            at(liftoff + FLIGHT_MS + 2500, () => { setRun(null); setFlying(false); setCaption(''); }),
        ];
        return () => timers.forEach(clearTimeout);
    }, [run]);

    // stays with the far hill as the page scrolls, as the sky's own layers do
    React.useEffect(() => {
        if (prefersReducedMotion()) return;
        const update = () => {
            const shift = `0 ${Math.min(window.scrollY, 900) * 0.08}px`;
            if (art.current) art.current.style.translate = shift;
            if (pad.current) pad.current.style.translate = shift;
        };
        update();
        window.addEventListener('scroll', update, { passive: true });
        return () => window.removeEventListener('scroll', update);
    }, []);

    const phase = flying ? 'flight' : run ? 'count' : 'idle';

    return (
        <>
            {/* behind the text, so nothing flies over it */}
            <div ref={art} className={styles.art} data-phase={phase} data-outcome={run?.outcome} aria-hidden="true">
                {/* keyed, so every launch starts from the beginning */}
                <div key={run?.id || 0}>
                    <div className={styles.jelly}>
                        <svg viewBox="0 0 360 240">
                            <radialGradient id="rocket-bell" cx="0.5" cy="0.2" r="0.75">
                                <stop offset="0" stopColor="#fff" />
                                <stop offset="0.3" stopColor="#bfefff" stopOpacity="0.85" />
                                <stop offset="0.65" stopColor="#8fb8ff" stopOpacity="0.45" />
                                <stop offset="1" stopColor="#ff8fc0" stopOpacity="0.1" />
                            </radialGradient>
                            <path fill="url(#rocket-bell)" d="M180 18 C260 20 330 80 348 146 C300 112 268 126 240 108 C214 132 196 104 180 112 C164 104 146 132 120 108 C92 126 60 112 12 146 C30 80 100 20 180 18 Z" />
                            <g fill="none" stroke="#cfe6ff" strokeLinecap="round" opacity="0.45">
                                <path strokeWidth="7" d="M180 100 C176 150 186 190 172 238" />
                                <path strokeWidth="4" d="M148 112 C132 150 150 180 128 224" />
                                <path strokeWidth="4" d="M214 112 C230 150 208 186 232 222" />
                                <path strokeWidth="2.5" d="M104 116 C80 142 96 170 68 196" />
                                <path strokeWidth="2.5" d="M258 116 C282 142 266 172 296 194" />
                            </g>
                        </svg>
                    </div>

                    <div className={styles.trail} />

                    <div className={styles.upper}>
                        <svg viewBox="0 0 12 28">
                            <path className={styles.hull} d="M1.5 27.5 V11 Q1.5 3 6 0.5 Q10.5 3 10.5 11 V27.5 Z" />
                        </svg>
                        <i className={styles.upperFlame} />
                    </div>

                    <div className={styles.booster}>
                        <svg viewBox="0 0 12 46">
                            <linearGradient id="rocket-silver">
                                <stop offset="0" stopColor="#737d91" />
                                <stop offset="0.4" stopColor="#d3d8e2" />
                                <stop offset="1" stopColor="#848da0" />
                            </linearGradient>
                            <rect className={styles.hull} x="1.5" y="0.5" width="9" height="45" rx="1.5" />
                            <path className={styles.band} d="M1.5 4 H10.5 M1.5 40 H10.5" />
                            {/* grid fins */}
                            <path className={styles.band} d="M1.5 9 H-1.5 M10.5 9 H13.5" />
                        </svg>
                        <i className={styles.flame} />
                    </div>

                    <div className={styles.tower}>
                        <svg viewBox="0 0 24 100">
                            <path d="M4 100 L7 4 H17 L20 100 M7 4 L19 22 L6 40 L19 58 L5 76 L20 94 M17 4 L5 22 L18 40 L5 58 L19 76 L4 94 M12 4 V-8" />
                        </svg>
                        <i className={styles.beacon} />
                    </div>
                    <i className={`${styles.arm} ${styles.upperArm}`} />
                    <i className={`${styles.arm} ${styles.lowerArm}`} />

                    <div className={styles.steam}><i /><i /><i /><i /></div>
                    <i className={styles.boom} />
                </div>
            </div>

            <div ref={pad} className={styles.pad}>
                {/* the tower is the button; the label says so without hover */}
                <button type="button" className={styles.launch} onClick={() => launch()} disabled={Boolean(run)} aria-label="Launch the rocket">
                    <span>Launch</span>
                </button>
                <p className={styles.caption} role="status">{caption}</p>
            </div>
        </>
    );
}
