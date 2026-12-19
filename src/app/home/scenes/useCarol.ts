import * as React from 'react';

// "O Christmas Tree" (O Tannenbaum), a traditional tune, whistled by the browser.
// Each note is its pitch in Hz and its length in beats
const F = 698.5, G = 784, A = 880;
const NOTES: [number, number][] = [
    [523.3, 1], [F, 0.75], [F, 0.25], [F, 1], [G, 1], [A, 0.75], [A, 0.25], [A, 1.5], [A, 0.5],
    [G, 0.5], [A, 0.5], [932.3, 1], [659.3, 1], [G, 1], [F, 2],
];
const BEAT = 0.55; // seconds

export const NOTE_COUNT = NOTES.length;

// the words, by the note each half starts on
const WORDS: Record<number, string> = {
    0: '♪ O Christmas tree, O Christmas tree ♪',
    8: '♪ how lovely are your branches! ♪',
};

function whistle(context: AudioContext) {
    let at = context.currentTime + 0.05;
    for (const [pitch, beats] of NOTES) {
        const length = beats * BEAT;
        const tone = context.createOscillator();
        const wobble = context.createOscillator();
        const depth = context.createGain();
        const volume = context.createGain();
        // slides up into each note, with the waver of a whistler
        tone.frequency.setValueAtTime(pitch * 0.97, at);
        tone.frequency.exponentialRampToValueAtTime(pitch, at + 0.06);
        wobble.frequency.value = 5.5;
        depth.gain.value = pitch * 0.008;
        wobble.connect(depth).connect(tone.frequency);
        volume.gain.setValueAtTime(0.0001, at);
        volume.gain.exponentialRampToValueAtTime(0.12, at + 0.05);
        volume.gain.setValueAtTime(0.12, at + length * 0.75);
        volume.gain.exponentialRampToValueAtTime(0.0001, at + length * 0.98);
        tone.connect(volume).connect(context.destination);
        for (const source of [tone, wobble]) {
            source.start(at);
            source.stop(at + length);
        }
        at += length;
    }
}

// Sings the carol: how many notes have sounded, and what's being sung
export default function useCarol() {
    const [lit, setLit] = React.useState(0);
    const [line, setLine] = React.useState('');
    const timers = React.useRef<ReturnType<typeof setTimeout>[]>([]);
    const audio = React.useRef<AudioContext | null>(null);

    const silence = React.useCallback(() => {
        timers.current.forEach(clearTimeout);
        timers.current = [];
        audio.current?.close();
        audio.current = null;
    }, []);

    const stop = React.useCallback(() => {
        silence();
        setLine('');
    }, [silence]);

    const start = React.useCallback((aloud: boolean, done: () => void) => {
        silence();
        setLit(0);
        if (aloud) {
            audio.current = new AudioContext();
            whistle(audio.current);
        }
        const after = (seconds: number, then: () => void) => timers.current.push(setTimeout(then, seconds * 1000));
        let at = 0;
        NOTES.forEach(([, beats], i) => {
            after(at, () => {
                setLit(i + 1);
                if (WORDS[i]) setLine(WORDS[i]);
            });
            at += beats * BEAT;
        });
        after(at, () => setLine('Nailed it. Probably.'));
        after(at + 2.5, () => {
            stop();
            done();
        });
    }, [silence, stop]);

    React.useEffect(() => silence, [silence]);

    return { lit, line, start, stop };
}
