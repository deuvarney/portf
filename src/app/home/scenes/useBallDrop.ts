import * as React from 'react';

import { CAPTIONS, LAND, playTune, TOTAL } from './newYearTune';
import { newYearOf } from './rules';
import useMidnight, { Midnight } from './useMidnight';

const DROP_MS = 60000; // the real drop takes a minute
const LAND_MS = LAND * 1000;
const FINALE_MS = 15000; // see useMidnight
const RISE_MS = 2400;

export type BallDrop = {
    midnight: Midnight; // what the scoreboard and the cheering follow
    progress: number; // 0 on the pole, 1 on the roof
    ms: number; // the time to take getting there
    playing: boolean; // the tune
    words: string; // what is being sung
    toggle: () => void; // press: play the tune and drop the ball with it, or stop
};

// The midnight that ends December 31, the 1st of the year to come
const midnightOf = (date: Date) => new Date(date.getFullYear() + 1, 0, 1).getTime();
// how late the automatic start may be, in milliseconds, before it is let go (a tab that was asleep)
const LATE_MS = 3000;

/**
 * The ball: from December 28 it waits on the pole, and on December 31 it drops over the last minute before the visitor's midnight, as the countdown
 * runs; from January 1 it has landed. Pressing the button plays the tune from a drop that is timed to
 * land on its last note, whatever the day, and when that is over the ball goes back to where it was.
 * On December 31 the tune also starts by itself, `LAND` seconds before the visitor's midnight so that it lands with the
 * real ball, if the scene is showing then and the browser lets a page make a sound (the visitor has used it, or
 * the browser's own rules allow it). Pressing the button at any point means the visitor is in charge, and it won't start itself.
 * `visit` is the scene's date and which showing of it this is; leave it out when the scene isn't on.
 */
export default function useBallDrop(visit: { date: Date; run: number } | undefined): BallDrop {
    // what the scene's clock says, once it isn't the plain one: `demo` is the button's drop, timed to the tune
    const [clock, setClock] = React.useState<{ date: Date; demo: boolean } | undefined>();
    const [round, setRound] = React.useState(0);
    const [playing, setPlaying] = React.useState(false);
    const [words, setWords] = React.useState('');
    const audio = React.useRef<AudioContext | null>(null);
    const timers = React.useRef<ReturnType<typeof setTimeout>[]>([]);
    const loaded = React.useRef(Date.now()); // when this showing began, for the clock
    const touched = React.useRef(false); // the visitor has pressed the button

    const midnight = useMidnight(visit ? clock?.date ?? visit.date : undefined, visit ? visit.run * 1000 + round : undefined);

    const quiet = React.useCallback(() => {
        timers.current.forEach(clearTimeout);
        timers.current = [];
        audio.current?.close();
        audio.current = null;
        setPlaying(false);
        setWords('');
    }, []);

    const date = visit?.date;
    // back to how things really are: the countdown by the clock, or the landed ball. The scene's date is when it began,
    // so the time since is added, or the clock would go back to then
    const reset = React.useCallback(() => {
        if (date) setClock({ date: new Date(date.getTime() + Date.now() - loaded.current), demo: false });
        setRound((count) => count + 1);
    }, [date]);

    const stop = React.useCallback(() => {
        quiet();
        reset();
    }, [quiet, reset]);

    // Plays the tune. With `timed` the ball's drop is made to fit it (the button, whatever the day); without, the clock
    // is left alone, and the tune is set to land with midnight itself
    const begin = React.useCallback(
        (context: AudioContext, timed: boolean) => {
            if (!date) return;
            audio.current = context;
            playTune(context);
            if (timed) {
                // the pretend clock starts just short of the time it takes the tune to get to the last note
                setClock({ date: new Date(new Date(newYearOf(date), 0, 1).getTime() - LAND_MS), demo: true });
                setRound((count) => count + 1);
            }
            setPlaying(true);
            const after = (seconds: number, then: () => void) => timers.current.push(setTimeout(then, seconds * 1000));
            CAPTIONS.forEach(({ at, text }) => after(at, () => setWords(text)));
            after(TOTAL, () => {
                audio.current?.close();
                audio.current = null;
                setPlaying(false);
                setWords('');
            });
            // the confetti has had its time too: the ball goes back up
            if (timed) after(LAND + FINALE_MS / 1000 + 3, reset);
        },
        [date, reset]
    );
    const beginRef = React.useRef(begin);
    beginRef.current = begin;

    const run = visit?.run;
    // a new showing, or leaving the scene, ends it. On the 31st, a start is set for the moment the tune has to begin
    React.useEffect(() => {
        setClock(undefined);
        touched.current = false;
        loaded.current = Date.now();
        if (!date || date.getMonth() !== 11 || date.getDate() !== 31) return quiet;
        const wait = midnightOf(date) - date.getTime() - LAND_MS - 80;
        let asleep: ReturnType<typeof setTimeout> | undefined;
        if (wait >= 0) {
            const due = Date.now() + wait;
            asleep = setTimeout(async () => {
                // not for a visitor who isn't looking, or a tab that woke up late, or one who is already at the button
                if (touched.current || document.hidden || Date.now() - due > LATE_MS) return;
                const context = new AudioContext();
                // a page that nobody has used can't make a sound: say nothing rather than play it later, off the beat
                // (the browser doesn't refuse: it leaves the promise waiting until the visitor does something)
                await Promise.race([context.resume().catch(() => undefined), new Promise((done) => setTimeout(done, 400))]);
                if (context.state !== 'running' || touched.current) return void context.close();
                beginRef.current(context, false);
            }, wait);
        }
        return () => {
            clearTimeout(asleep);
            quiet();
        };
    }, [run, date, quiet]);

    const toggle = React.useCallback(() => {
        if (!date) return;
        touched.current = true;
        if (playing) return stop();
        quiet();
        begin(new AudioContext(), true);
    }, [date, playing, quiet, stop, begin]);

    // how far down it is, a second ahead of the clock so that each second's slide ends as the next begins
    const demo = !!clock?.demo;
    // from the 28th to the 30th there is no countdown yet, and the ball waits at the top. The calm state means "after" only on the 31st or later
    const waiting = !!visit && !demo && visit.date.getMonth() === 11 && visit.date.getDate() < 31;
    let progress = 0;
    if (waiting) progress = 0;
    else if (midnight.show === 'finale' || midnight.show === 'new') progress = 1;
    else progress = Math.min(1, Math.max(0, 1 - (midnight.left - 1000) / (demo ? LAND_MS : DROP_MS)));

    const before = React.useRef(progress);
    const rising = progress < before.current - 0.2;
    React.useEffect(() => { before.current = progress; }, [progress]);

    return { midnight, progress, ms: rising ? RISE_MS : 1000, playing, words, toggle };
}
