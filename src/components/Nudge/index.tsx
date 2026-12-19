"use client";
import * as React from 'react';

import { prefersReducedMotion } from '@/utils/browserUtils';
import { forgetMemory, readMemory, writeMemory } from './memory';
import styles from './styles.module.scss';

/*
 * Brings any element to life to get it noticed: it grows eyes, performs a move
 * and says something. Using it stops the nudges for good; holding it down for
 * a few seconds forgets all that, so they start over.
 *
 * <Nudge id="theme" acts={acts} payoff="Thanks!"><button>…</button></Nudge>
 */

export const MOVES = ['peek', 'swing', 'slump', 'shake'] as const;
export type Move = typeof MOVES[number];

export type Act = {
    line: string;
    move?: Move; // left out, a move is picked at random
    // dodges the mouse the first time, saying `line`, then gives in saying `after`
    dodge?: { line: string; after: string };
};

type Props = {
    id: string; // names what is remembered about this nudge
    acts: Act[]; // one per appearance; after the last it stays quiet, unless `endless`
    children: React.ReactNode;
    enabled?: boolean; // e.g. only on one page; each time it turns on is a visit
    order?: 'sequence' | 'random';
    endless?: boolean; // go round the acts again and again, until used or sent away
    fromVisit?: number; // the first visit that gets an appearance
    delay?: number; // ms on the page before it starts
    stay?: number; // ms it waits to be noticed
    payoff?: string; // said when the element is used during an appearance
    sulk?: string; // said when sent away
    forgot?: string; // said when a long hold has wiped its memory
    align?: 'start' | 'end'; // which side of the element the bubble lines up with
    className?: string; // for placing the wrapper
};

type Phase = 'act' | 'cheer' | 'sulk' | 'leave';
type Show = { act: Act; move?: Move; phase: Phase; preview: boolean; say?: string };

const EXIT_MS = { cheer: 3000, sulk: 1600, leave: 500 };
const PREVIEW = 'nudge:preview';
const HOLD_MS = 3000;

// two elements talking over each other would be too much
let onStage: string | null = null;

const pickRandom = <T,>(items: readonly T[]) => items[Math.floor(Math.random() * items.length)];

export default function Nudge({
    id, acts, children, enabled = true, order = 'sequence', endless = false, fromVisit = 2, delay = 3500,
    stay = 12000, payoff = 'Thank you!', sulk = 'Wow. Okay.', forgot = 'Fine. We’ve never met.',
    align = 'end', className = '',
}: Props) {
    const [show, setShow] = React.useState<Show | null>(null);
    const [dodge, setDodge] = React.useState<'no' | 'away' | 'back'>('no');
    const [held, setHeld] = React.useState(false); // being read, so don't leave
    const [holding, setHolding] = React.useState(false); // the element is pressed
    const longHeld = React.useRef(false);
    const [wide, setWide] = React.useState(false);
    const actorRef = React.useRef<HTMLSpanElement>(null);
    const actsRef = React.useRef(acts);
    actsRef.current = acts;

    const chooseAct = React.useCallback((used: number[]) => {
        const all = actsRef.current.map((_, i) => i);
        const unused = all.filter((i) => !used.includes(i));
        const choices = unused.length ? unused : all;
        return order === 'random' ? pickRandom(choices) : choices[0];
    }, [order]);

    const start = React.useCallback((index: number, preview: boolean) => {
        const act = actsRef.current[index];
        if (!act) return;
        onStage = id;
        // a long button tilting as far as an icon does would fly off the screen
        setWide((actorRef.current?.offsetWidth || 0) > 80);
        setDodge('no');
        setHeld(false);
        setShow({ act, move: act.move || pickRandom(MOVES), phase: 'act', preview });
    }, [id]);

    const end = React.useCallback((phase: Exclude<Phase, 'act'>) => {
        setDodge('no');
        setShow((current) => current && current.phase === 'act' ? { ...current, phase } : current);
    }, []);

    const retire = () => writeMemory(id, { ...readMemory(id), done: true });

    // count the visit, and appear if this one calls for it
    React.useEffect(() => {
        if (!enabled) return;
        const timer = setTimeout(() => {
            if (document.hidden) return; // nobody is looking
            const memory = readMemory(id);
            if (memory.done) return;
            memory.visits += 1;
            if (memory.visits >= fromVisit && !onStage) {
                const index = chooseAct(memory.used);
                memory.shown += 1;
                memory.used.push(index);
                if (!endless) memory.done = memory.shown >= actsRef.current.length;
                // a new round; remembering this one stops it playing twice running
                else if (memory.used.length >= actsRef.current.length) memory.used = [index];
                start(index, false);
            }
            writeMemory(id, memory);
        }, delay);
        return () => {
            clearTimeout(timer);
            setShow(null);
        };
    }, [enabled, id, endless, fromVisit, delay, chooseAct, start]);

    // plays one appearance now, whatever is remembered: see docs/implementation-notes.md
    React.useEffect(() => {
        let frame = 0;
        const onPreview = (event: Event) => {
            const detail = (event as CustomEvent).detail;
            if (detail.id !== id) return;
            setShow(null); // and back a frame later, so the animation starts over
            frame = requestAnimationFrame(() => {
                frame = requestAnimationFrame(() => start(detail.act ?? chooseAct([]), true));
            });
        };
        window.addEventListener(PREVIEW, onPreview);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener(PREVIEW, onPreview);
        };
    }, [id, chooseAct, start]);

    const showing = show !== null;
    React.useEffect(() => {
        if (!showing) return;
        onStage = id;
        return () => { onStage = null; };
    }, [showing, id]);

    // gives up after a while, and tidies itself away after its last word
    const phase = show?.phase;
    React.useEffect(() => {
        if (!phase || (phase === 'act' && held)) return;
        const timer = setTimeout(
            () => phase === 'act' ? end('leave') : setShow(null),
            phase === 'act' ? stay : EXIT_MS[phase],
        );
        return () => clearTimeout(timer);
    }, [phase, held, stay, end]);

    React.useEffect(() => {
        if (phase !== 'act') return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key !== 'Escape') return;
            if (!show?.preview) retire();
            end('sulk');
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    });

    React.useEffect(() => {
        if (dodge !== 'away') return;
        const timer = setTimeout(() => setDodge('back'), 1100);
        return () => clearTimeout(timer);
    }, [dodge]);

    React.useEffect(() => {
        if (!holding) return;
        const timer = setTimeout(() => {
            longHeld.current = true;
            setHolding(false);
            forgetMemory(id);
            setDodge('no');
            setShow({ act: actsRef.current[0], phase: 'cheer', preview: false, say: forgot });
        }, HOLD_MS);
        const release = () => setHolding(false);
        window.addEventListener('pointerup', release);
        window.addEventListener('pointercancel', release); // e.g. the page was scrolled
        return () => {
            clearTimeout(timer);
            window.removeEventListener('pointerup', release);
            window.removeEventListener('pointercancel', release);
        };
    }, [holding, id, forgot]);

    const press = (event: React.PointerEvent) => {
        longHeld.current = false;
        if (event.button === 0) setHolding(true);
    };

    // they found it, with or without our help
    const used = (event: React.MouseEvent) => {
        // letting go after a long hold is not a click
        if (longHeld.current) {
            longHeld.current = false;
            event.preventDefault();
            event.stopPropagation();
            return;
        }
        if (!show?.preview) retire();
        end('cheer');
    };

    const dismiss = () => {
        if (!show?.preview) retire();
        end('sulk');
    };

    const tryDodge = () => {
        if (phase !== 'act' || !show?.act.dodge || dodge !== 'no' || prefersReducedMotion()) return;
        // only a mouse can chase it
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setDodge('away');
    };

    let line = '';
    if (show) {
        const { act } = show;
        if (show.phase === 'cheer') line = show.say || payoff;
        else if (show.phase === 'sulk') line = sulk;
        else if (show.phase === 'act') {
            line = dodge === 'away' && act.dodge ? act.dodge.line
                : dodge === 'back' && act.dodge ? act.dodge.after
                : act.line;
        }
    }

    return (
        <span className={`${styles.nudge} ${className}`} data-move={show?.move} data-phase={show?.phase} data-align={align} data-wide={wide || undefined} data-nudging={showing || undefined}>
            <span className={styles.dodger} data-dodging={dodge === 'away' || undefined}>
                <span className={styles.rig}>
                    <span className={styles.cord} aria-hidden="true" />
                    <span
                        ref={actorRef}
                        className={styles.actor}
                        data-holding={holding || undefined}
                        onClickCapture={used}
                        onPointerEnter={tryDodge}
                        onPointerDown={press}
                        // a long touch would otherwise open the browser's menu
                        onContextMenu={(event) => { if (holding || longHeld.current) event.preventDefault(); }}
                    >
                        <span className={styles.body}>{children}</span>
                        {show && (
                            <span className={styles.eyes} aria-hidden="true">
                                <span className={styles.eye} />
                                <span className={styles.eye} />
                            </span>
                        )}
                    </span>
                </span>
            </span>
            <span role="status">
                {line && (
                    <span
                        className={styles.bubble}
                        onPointerEnter={() => setHeld(true)}
                        onPointerLeave={() => setHeld(false)}
                        onFocus={() => setHeld(true)}
                        onBlur={() => setHeld(false)}
                    >
                        {/* keyed, so a new line pops in */}
                        <span key={line} className={styles.line}>{line}</span>
                        {show?.phase === 'act' && (
                            <button type="button" className={styles.close} onClick={dismiss} aria-label="Dismiss">×</button>
                        )}
                    </span>
                )}
            </span>
        </span>
    );
}
