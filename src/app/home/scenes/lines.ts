import { Themes } from '@/constants/themes';
import type { Lines } from '../sky/Character';
import { auroraLines } from '../sky/auroraLines';

// always the first thing said over the holidays, whatever the scene
export function greeting(date: Date) {
    const month = date.getMonth();
    const day = date.getDate();
    if (month === 0) return day <= 6 ? 'Happy New Year!' : '';
    if (month !== 11) return '';
    if (day === 31) return 'Happy New Year’s Eve!';
    if (day > 25) return 'Hope you had a merry Christmas!';
    if (day >= 24) return 'Merry Christmas!';
    return `Christmas is coming! ${25 - day} days to go.`;
}

const shared = { reach: auroraLines.reach, point: auroraLines.point, bye: auroraLines.bye };

// a plain visit, by time of day
const everyday: Record<Themes, string[]> = {
    [Themes.LIGHT]: [
        'Oh, hey. Nice day for it.',
        "Don't mind me. Just checking the clouds.",
        'I rendered all this myself.',
        'Sunscreen? I am mostly SVG.',
        'Those birds never clock out.',
        "You're browsing, I'm walking. Teamwork.",
    ],
    [Themes.TWILIGHT]: [
        'Golden hour. My good side.',
        'The sun has logged off for the day.',
        "Don't mind me, just catching the sunset.",
        'Migrating birds. No ticket required.',
        'This is my favorite commit of the day.',
        'Stay for the stars. Tap the theme button.',
    ],
    [Themes.DARK]: [
        "Can't sleep either?",
        'The owls and I are on a night shift.',
        'Dark mode. As nature intended.',
        'Comets: the original notifications.',
        'That moon is doing great work.',
        "Shh. I'm debugging the stars.",
    ],
};

const holiday = [
    'Happy holidays!',
    'I decorated. You are welcome.',
    "I've been mostly good this year.",
    'All I want for Christmas is zero warnings.',
    'Is it cocoa o’clock yet?',
];

// only while it is coming down
const snowy = [
    'It never snows like this in production.',
    'Snow day. I am still shipping.',
    'My footprints are the only logs out here.',
];

// about what only stands there once snow is on the hills
const village = [
    'That snowman and I have an understanding.',
    'Who put a cabin here? Oh. Me.',
];

export const visitLines = (theme: Themes, festive: boolean, snowing: boolean): Lines =>
    ({ ...shared, chat: [...(snowing ? snowy : []), ...(snowing && festive ? village : []), ...(festive ? holiday : []), ...everyday[theme]] });

export const northPoleLines: Lines = {
    ...shared,
    chat: [
        'So this is the famous pole.',
        'I expected more elves.',
        'Is the workshop hiring? Asking for a friend.',
        'Cold enough to freeze a build server.',
        'That reindeer keeps looking at me.',
        'Naughty list? I comment my code.',
        'No signal up here. Bliss.',
        'I asked for a ladder to the top. Declined.',
    ],
    bye: ['Tell Santa I said hi.', 'Heading back before my toes file a ticket.'],
};

// for a plain visit that Santa passes over, said in this order as the sleigh crosses
export const santaLines: Lines = {
    ...shared,
    chat: [
        'Hang on. Is that a sleigh?',
        "No way. He's REAL?!",
        'I had SO many questions about chimneys!',
        'Nobody is going to believe me. The owls saw it.',
    ],
    bye: ['I need to go rethink everything.'],
};

export const palmLines: Lines = {
    ...shared,
    chat: ['Psst. Do you hear that?'],
    bye: ['Tropical Christmas. Highly recommend.'],
};

export const treeLines: Lines = {
    ...shared,
    chat: [
        'Now THAT is a tree.',
        'I counted the lights. Twice.',
        'The big present has my name on it. Probably.',
        'No peeking. Okay, one peek.',
        "They're really good. Don't tell them.",
        'Who wrapped these? So tidy.',
        'I untangled those lights myself.',
        'The star is level. I checked.',
        'I only know the first verse.',
        'This tree has zero bugs. I looked.',
    ],
    bye: ['Back in a bit. Cocoa run.', 'Save my spot by the tree.', 'I should stop staring at the presents.'],
};

export const newYearLines: Lines = {
    ...shared,
    chat: [
        'Is it midnight yet? Asking for the whole sky.',
        'My resolution: zero console errors.',
        'New year, new branch.',
        'I packed earplugs. For the owls.',
        'Every burst is a successful deploy.',
        'I rendered every one of those sparks.',
        'Resolution two: read my own TODOs.',
        'Fireworks: the only thing I ship with a bang.',
    ],
    bye: ['Back before midnight. Probably.', 'See you in the next release.'],
};
