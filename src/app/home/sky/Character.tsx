"use client";
import * as React from 'react';

import { prefersReducedMotion } from '@/utils/browserUtils';
import Figure from './Figure';
import useGestures, { ArmMode, EyeMode, Sight } from './useGestures';
import styles from './character.module.scss';

export type Lines = { chat: string[]; reach: string[]; point: string[]; bye: string[] };

export type Settings = {
    lines: number; // said in one visit; 0 keeps talking
    stay: number; // seconds each line is up
    gap: number; // seconds between lines
    arrive: number; // seconds before walking in
    back: number; // seconds before coming back; 0 doesn't
    shuffle: boolean;
    arm: ArmMode; // what it does about a pointer in the sky
    eyes: EyeMode;
    watch: string[]; // which sights the eyes go to, when they're on sights
};

export const defaults: Settings = { lines: 4, stay: 4.5, gap: 2.5, arrive: 3, back: 0, shuffle: true, arm: 'reach', eyes: 'scene', watch: ['lights', 'moon', 'owls', 'stars'] };

type Command = 'come' | 'say' | 'leave';
type Phase = 'away' | 'walkIn' | 'look' | 'talk' | 'pause' | 'bye' | 'walkOut';

const EVENT = 'character:do';
const WALK_MS = 3200; // matches the walk in the styles
const BYE_MS = 2800;
const AGAIN_MS = 5000; // at least this long between remarks about the pointer

/** Tells the character what to do now. */
export const tellCharacter = (command: Command) => window.dispatchEvent(new CustomEvent(EVENT, { detail: command }));

const standing: Phase[] = ['look', 'talk', 'pause'];

// hands out every line once before any repeats
function useBag(list: string[], shuffle: boolean) {
    const bag = React.useRef<string[]>([]);
    React.useEffect(() => { bag.current = []; }, [shuffle]);

    return React.useCallback(() => {
        if (!bag.current.length) {
            bag.current = [...list];
            if (shuffle) {
                for (let i = bag.current.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [bag.current[i], bag.current[j]] = [bag.current[j], bag.current[i]];
                }
            }
        }
        return bag.current.shift() || '';
    }, [list, shuffle]);
}

type Props = { on: boolean; lines: Lines; sights: Sight[]; settings: Settings };

// Walks in, looks up, remarks on the scene and wanders off. The scene decides when (`on`), what is said
// and what there is to look at
export default function Character({ on, lines, sights, settings }: Props) {
    const [phase, setPhase] = React.useState<Phase>('away');
    const [said, setSaid] = React.useState(0);
    const [line, setLine] = React.useState('');
    const [aside, setAside] = React.useState('');
    const [visits, setVisits] = React.useState(0);
    const [gesturing, setGesturing] = React.useState(false);
    const [seen, setSeen] = React.useState(false);
    const spot = React.useRef<HTMLDivElement>(null);

    // on a short window the hill starts below the screen: don't walk in where nobody is looking
    React.useEffect(() => {
        const watcher = new IntersectionObserver(([entry]) => setSeen(entry.intersectionRatio >= 0.75), { threshold: 0.75 });
        watcher.observe(spot.current!);
        return () => watcher.disconnect();
    }, []);

    const chat = useBag(lines.chat, settings.shuffle);
    const reachLine = useBag(lines.reach, settings.shuffle);
    const pointLine = useBag(lines.point, settings.shuffle);
    const byeLine = useBag(lines.bye, settings.shuffle);

    const layer = React.useRef<HTMLDivElement>(null);
    const body = React.useRef<HTMLDivElement>(null);
    const sleeve = React.useRef<SVGPathElement>(null);
    const openHand = React.useRef<SVGGElement>(null);
    const pointingHand = React.useRef<SVGGElement>(null);
    const phaseRef = React.useRef(phase);
    phaseRef.current = phase;

    const talk = React.useCallback((count: number) => {
        setLine(chat());
        setSaid(count);
        setPhase('talk');
    }, [chat]);

    const leave = React.useCallback(() => {
        setAside('');
        setLine(byeLine());
        setPhase('bye');
    }, [byeLine]);

    // the script. Each step waits, then moves to the next
    React.useEffect(() => {
        if (!on) {
            setVisits(0);
            setAside('');
            if (phase !== 'away' && phase !== 'walkOut') setPhase('walkOut');
        }
        if (!on && phase !== 'walkOut') return;
        // everything waits while the arm is busy with the pointer
        if (gesturing && standing.includes(phase)) return;

        const after = (ms: number, then: () => void) => {
            const timer = setTimeout(then, ms);
            return () => clearTimeout(timer);
        };
        const last = settings.lines > 0 && said >= settings.lines;

        switch (phase) {
            case 'away':
                if (!seen || (visits && !settings.back)) return;
                return after((visits ? settings.back : settings.arrive) * 1000, () => {
                    setVisits(visits + 1);
                    setSaid(0);
                    setPhase('walkIn');
                });
            case 'walkIn': return after(WALK_MS, () => setPhase('look'));
            case 'look': return after(1400, () => talk(1));
            case 'talk': return after(settings.stay * 1000, () => (last ? leave() : setPhase('pause')));
            case 'pause': return after(settings.gap * 1000, () => talk(said + 1));
            case 'bye': return after(BYE_MS, () => setPhase('walkOut'));
            case 'walkOut': return after(WALK_MS, () => setPhase('away'));
        }
    }, [on, seen, phase, said, visits, gesturing, settings.lines, settings.stay, settings.gap, settings.arrive, settings.back, talk, leave]);

    React.useEffect(() => {
        const obey = (event: Event) => {
            const command = (event as CustomEvent<Command>).detail;
            const here = standing.includes(phaseRef.current);
            if (!on) return;
            if (command === 'leave') {
                if (here || phaseRef.current === 'walkIn') leave();
            } else if (here) {
                if (command === 'say') talk(said + 1);
            } else if (phaseRef.current !== 'walkIn') {
                setVisits((count) => count + 1);
                setSaid(0);
                setPhase('walkIn');
            }
        };
        window.addEventListener(EVENT, obey);
        return () => window.removeEventListener(EVENT, obey);
    }, [on, said, talk, leave]);

    // a word about the pointer, but not every single time
    const lastRemark = React.useRef(0);
    React.useEffect(() => {
        if (!gesturing || Date.now() - lastRemark.current < AGAIN_MS) return;
        lastRemark.current = Date.now();
        setAside(settings.arm === 'point' ? pointLine() : reachLine());
    }, [gesturing, settings.arm, reachLine, pointLine]);

    React.useEffect(() => {
        if (!aside) return;
        const timer = setTimeout(() => setAside(''), settings.stay * 1000);
        return () => clearTimeout(timer);
    }, [aside, settings.stay]);

    useGestures({ stage: layer, figure: body, sleeve, openHand, pointingHand }, {
        present: phase !== 'away',
        standing: standing.includes(phase),
        arm: settings.arm,
        eyes: settings.eyes,
        watch: settings.watch,
        sights,
        onGesture: setGesturing,
    });

    const speech = aside || (phase === 'talk' || phase === 'bye' ? line : '');

    return (
        <div ref={layer} className={styles.layer} aria-hidden="true">
            {/* behind the character, so an arm crossing over passes behind the body */}
            <svg className={styles.stretch}>
                <path ref={sleeve} fill="none" stroke="#6d472e" strokeLinecap="round" />
                <g ref={openHand} style={{ display: 'none' }}>
                    <path d="M-5 0 H-1" stroke="#c3c4ca" strokeWidth="7" />
                    <circle cx="3" cy="0" r="4.6" fill="#c98a5e" />
                    <path d="M5 -3 L11 -5 M6 -1 L13 -1.5 M6 1.5 L12.5 2.5 M2 4 L5 9" stroke="#c98a5e" strokeWidth="2.4" strokeLinecap="round" />
                </g>
                <g ref={pointingHand} style={{ display: 'none' }}>
                    <path d="M-5 0 H-1" stroke="#c3c4ca" strokeWidth="7" />
                    <circle cx="2.5" cy="0.5" r="4.2" fill="#c98a5e" />
                    <path d="M4 -1.5 L14 -1.5 M2 -3 L5 -5.5" stroke="#c98a5e" strokeWidth="2.8" strokeLinecap="round" />
                </g>
            </svg>

            {/* where the character stands */}
            <div ref={spot} className={styles.spot} />
            <div ref={body} className={styles.character} data-phase={phase} data-talking={speech ? '' : undefined}>
                <Figure />
                {speech && <p key={speech} className={styles.bubble}>{speech}</p>}
            </div>
        </div>
    );
}
