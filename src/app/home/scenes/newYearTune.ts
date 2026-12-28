import { SONGS } from './songs';
import { hall, notesOf } from './useCarollers';

// "Auld Lang Syne": Robert Burns's words to a traditional tune, both long out of copyright. Played by the
// browser, and only when asked: a music box through the first time round, then horns and bells, ending on a
// chord at the moment the ball lands.

const TUNE = SONGS.find((song) => song.name === 'Auld Lang Syne')!;
const BEAT = 0.5; // seconds a quarter note lasts, a little steadier than the carol
const { notes, seconds: PASS } = notesOf({ ...TUNE, beat: BEAT });
const LAST = notes[notes.length - 1];

/** Seconds from the first note to the ball landing: the last note of the second time round */
export const LAND = PASS + LAST.at;
/** How long it all lasts, with the chord ringing out */
export const TOTAL = LAND + 6.5; // the horns last 4s, and the room takes a moment more to go quiet

// What is on screen in the button, and when: the verse the first time, the chorus the second
const CHORUS = ['For auld lang syne, my dear,', 'for auld lang syne,', 'we’ll take a cup of kindness yet,', 'for auld lang syne!'];

export const CAPTIONS: { at: number; text: string }[] = [
    ...notes.filter((note) => note.words).map((note) => ({ at: note.at, text: note.words! })),
    ...notes.filter((note) => note.words).map((note, i) => ({ at: PASS + note.at, text: CHORUS[i] })),
];

const F = (semitones: number) => 349.23 * 2 ** (semitones / 12); // F4 and the notes around it

// a music box: a few bright partials that die away, the higher ones sooner
function bell(context: AudioContext, out: AudioNode, hz: number, at: number, length: number, level: number) {
    const ring = Math.min(Math.max(length * 1.5, 0.7), 2.6);
    [[1, 1, 1], [2, 0.34, 0.6], [3.01, 0.14, 0.4], [4.2, 0.07, 0.25]].forEach(([ratio, share, fade]) => {
        const tone = context.createOscillator();
        const volume = context.createGain();
        tone.frequency.value = hz * ratio;
        volume.gain.setValueAtTime(0.0001, at);
        volume.gain.exponentialRampToValueAtTime(level * share, at + 0.006);
        volume.gain.exponentialRampToValueAtTime(0.0001, at + ring * fade);
        tone.connect(volume).connect(out);
        tone.start(at);
        tone.stop(at + ring * fade + 0.05);
    });
}

// a horn section: two saws a hair apart, opening up as each note begins
function horn(context: AudioContext, out: AudioNode, hz: number, at: number, length: number, level: number, swell = 0.07) {
    const volume = context.createGain();
    const mouth = context.createBiquadFilter();
    mouth.type = 'lowpass';
    mouth.Q.value = 0.7;
    mouth.frequency.setValueAtTime(450, at);
    mouth.frequency.exponentialRampToValueAtTime(1900, at + swell + 0.12);
    volume.gain.setValueAtTime(0.0001, at);
    volume.gain.exponentialRampToValueAtTime(level, at + swell);
    volume.gain.setValueAtTime(level, at + Math.max(swell, length - 0.12));
    volume.gain.exponentialRampToValueAtTime(0.0001, at + length + 0.12);
    [-6, 5].forEach((cents) => {
        const tone = context.createOscillator();
        tone.type = 'sawtooth';
        tone.frequency.value = hz;
        tone.detune.value = cents;
        tone.connect(mouth);
        tone.start(at);
        tone.stop(at + length + 0.2);
    });
    mouth.connect(volume).connect(out);
}

// noise that dies away: the pop of the confetti, and a cymbal's shimmer behind it
function burst(context: AudioContext, out: AudioNode, at: number, length: number, type: BiquadFilterType, hz: number, level: number) {
    const buffer = context.createBuffer(1, Math.round(context.sampleRate * length), context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 2;
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const volume = context.createGain();
    source.buffer = buffer;
    filter.type = type;
    filter.frequency.value = hz;
    volume.gain.value = level;
    source.connect(filter).connect(volume).connect(out);
    source.start(at);
}

/** Starts the tune on `context`, now. Time zero is the first note. */
export function playTune(context: AudioContext) {
    const start = context.currentTime + 0.08;
    const room = hall(context);
    const dry = context.createGain();
    const wet = context.createGain();
    const master = context.createGain();
    const limiter = context.createDynamicsCompressor();
    dry.gain.value = 1;
    wet.gain.value = 0.35;
    master.gain.value = 0.8;
    dry.connect(master);
    room.connect(wet).connect(master);
    master.connect(limiter).connect(context.destination);
    const to = (node: AudioNode) => { node.connect(room); return node; };
    const voice = context.createGain();
    to(voice).connect(dry);

    // the first time through: a music box on its own
    notes.forEach(({ pitch, at, length }) => bell(context, voice, pitch, start + at, length, 0.55));
    // the second: horns and bells, with the horns an octave down as well. The last note is held for the chord
    notes.forEach(({ pitch, at, length }, i) => {
        const when = start + PASS + at;
        const held = i === notes.length - 1 ? 4 : length;
        bell(context, voice, pitch, when, length, 0.22);
        horn(context, voice, pitch, when, held * 0.96, 0.1);
        horn(context, voice, pitch / 2, when, held * 0.96, 0.09);
    });
    // the landing: F major from the bottom up, a run of bells over it, then the pop and the shimmer
    const land = start + LAND;
    [F(-12), F(-8), F(-5), F(0), F(7)].forEach((hz, i) => horn(context, voice, hz, land, 4, 0.08 - i * 0.006, 0.25));
    [F(12), F(16), F(19), F(24)].forEach((hz, i) => bell(context, voice, hz, land + i * 0.07, 1.4, 0.2));
    burst(context, dry, land, 0.4, 'bandpass', 900, 0.5);
    burst(context, voice, land + 0.03, 2.4, 'highpass', 6000, 0.22);
}
