import * as React from 'react';

import { Song, SONGS } from './songs';

type Note = { pitch: number; at: number; length: number; vowel: string; words?: string }; // words start a line

const STEPS: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

// "F#4" in Hz
function hertz(name: string) {
    const midi = 12 * (Number(name.slice(-1)) + 1) + STEPS[name[0]] + (name[1] === '#' ? 1 : 0);
    return 440 * 2 ** ((midi - 69) / 12);
}

export function notesOf({ beat, lines }: Song) {
    const notes: Note[] = [];
    let at = 0;
    for (const [line, vowels, words] of lines) {
        const sung = vowels.split(' ');
        line.split(' ').forEach((token, i) => {
            const [name, beats] = token.split(':');
            const length = Number(beats) * beat;
            notes.push({ pitch: hertz(name), at, length, vowel: sung[i], words: i ? undefined : words });
            at += length;
        });
    }
    return { notes, seconds: at };
}

// the three resonances of the mouth that make each vowel, and how strong each one is
const VOWELS: Record<string, number[]> = { a: [750, 1150, 2800], e: [500, 1750, 2500], i: [330, 2100, 2900], o: [480, 850, 2700], u: [360, 750, 2600] };
const STRENGTH = [1, 0.5, 0.18];
const WIDTH = [110, 140, 220]; // Hz

// Three who don't quite agree: each a little out of tune with the others, a little late, wavering at
// their own speed and standing in their own spot. The last sings an octave down
const SINGERS = [
    { octave: 1, cents: 0, late: 0, waver: 5.1, level: 0.34, pan: -0.4 },
    { octave: 1, cents: 8, late: 0.035, waver: 5.8, level: 0.26, pan: 0.4 },
    { octave: 0.5, cents: -6, late: 0.02, waver: 4.6, level: 0.3, pan: 0 },
];

// the sound of a church hall: noise dying away
export function hall(context: BaseAudioContext) {
    const length = Math.round(context.sampleRate * 1.6);
    const buffer = context.createBuffer(2, length, context.sampleRate);
    for (let channel = 0; channel < 2; channel++) {
        const data = buffer.getChannelData(channel);
        for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3;
    }
    const room = context.createConvolver();
    room.buffer = buffer;
    return room;
}

export function sing(context: BaseAudioContext, notes: Note[]) {
    const start = context.currentTime + 0.05;
    const last = notes[notes.length - 1];

    const out = context.createGain();
    out.gain.value = 0.9;
    out.connect(context.destination);
    const room = hall(context);
    const echo = context.createGain();
    echo.gain.value = 0.45;
    room.connect(echo).connect(out);

    // rounder than a sawtooth: the upper harmonics fall away faster
    const harmonics = Float32Array.from({ length: 24 }, (_, n) => (n ? 1 / n ** 1.35 : 0));
    const voice = context.createPeriodicWave(new Float32Array(harmonics.length), harmonics);

    for (const singer of SINGERS) {
        const tone = context.createOscillator();
        const wobble = context.createOscillator();
        const depth = context.createGain();
        const volume = context.createGain();
        const place = context.createStereoPanner();
        tone.setPeriodicWave(voice);
        wobble.frequency.value = singer.waver;
        wobble.connect(depth).connect(tone.frequency);

        const mouth = STRENGTH.map((strength) => {
            const filter = context.createBiquadFilter();
            const level = context.createGain();
            filter.type = 'bandpass';
            level.gain.value = strength;
            tone.connect(filter).connect(level).connect(volume);
            return filter;
        });
        // some of the plain tone underneath, so it isn't thin
        const chest = context.createBiquadFilter();
        const body = context.createGain();
        chest.type = 'lowpass';
        chest.frequency.value = 600;
        body.gain.value = 0.22;
        tone.connect(chest).connect(body).connect(volume);

        place.pan.value = singer.pan;
        volume.connect(place).connect(out);
        place.connect(room);
        volume.gain.setValueAtTime(0.0001, start);

        notes.forEach(({ pitch, at, length, vowel }, i) => {
            const from = start + at + singer.late;
            const hz = pitch * singer.octave * 2 ** (singer.cents / 1200);
            // one breath from note to note: the pitch slides over, and the voice only eases between them
            if (i) tone.frequency.setTargetAtTime(hz, from, 0.022);
            else tone.frequency.setValueAtTime(hz, start);
            mouth.forEach((filter, n) => {
                const resonance = VOWELS[vowel][n];
                if (i) filter.frequency.setTargetAtTime(resonance, from, 0.03);
                else filter.frequency.setValueAtTime(resonance, start);
                if (!i) filter.Q.value = resonance / WIDTH[n];
            });
            // the waver comes in once a note has been held a moment
            depth.gain.setTargetAtTime(hz * 0.002, from, 0.02);
            depth.gain.setTargetAtTime(hz * 0.011, from + Math.min(0.18, length * 0.6), 0.12);
            volume.gain.setTargetAtTime(singer.level * 0.45, from - 0.03 > start ? from - 0.03 : start, 0.012);
            volume.gain.setTargetAtTime(singer.level, from + 0.015, Math.min(0.045, length * 0.2));
        });

        const end = start + last.at + last.length;
        volume.gain.setTargetAtTime(0.0001, end - 0.15, 0.12);
        for (const source of [tone, wobble]) {
            source.start(start);
            source.stop(end + 0.6);
        }
    }
}

// The carollers, heard. Each press sings the next carol and then stops; the words come back a line at
// a time, along with a count of the notes for mouths to move to
export default function useCarollers() {
    const [singing, setSinging] = React.useState(false);
    const [words, setWords] = React.useState('');
    const [note, setNote] = React.useState(0);
    const [sung, setSung] = React.useState(false); // whether there has been a song yet
    // starts somewhere in the list, so a single press isn't always the same carol
    const next = React.useRef(Math.floor(Math.random() * SONGS.length));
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
        setSinging(false);
        setWords('');
        setNote(0);
    }, [silence]);

    const start = React.useCallback(() => {
        stop();
        const { notes, seconds } = notesOf(SONGS[next.current++ % SONGS.length]);
        audio.current = new AudioContext();
        sing(audio.current, notes);
        setSinging(true);
        setSung(true);
        const after = (at: number, then: () => void) => timers.current.push(setTimeout(then, at * 1000));
        notes.forEach((heard, i) => after(heard.at, () => {
            setNote(i + 1);
            if (heard.words) setWords(heard.words);
        }));
        // long enough for the hall to go quiet
        after(seconds + 1.2, stop);
    }, [stop]);

    React.useEffect(() => silence, [silence]);

    return { singing, words, note, sung, start, stop };
}
