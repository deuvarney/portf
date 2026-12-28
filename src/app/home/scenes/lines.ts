import { Themes } from '@/constants/themes';
import type { Lines } from '../sky/Character';
import { auroraLines } from '../sky/auroraLines';
import { NEW_YEAR_UNTIL } from './rules';

// always the first thing said over the holidays, whatever the scene
export function greeting(date: Date) {
    const month = date.getMonth();
    const day = date.getDate();
    if (month === 0) return day <= NEW_YEAR_UNTIL ? 'Happy New Year!' : '';
    if (month !== 11) return '';
    if (day === 31) return 'Happy New Year’s Eve!';
    if (day >= 28) return 'New Year’s is almost here!';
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

// the ball drop: said while it hangs there, or has just landed
export const ballLines: Lines = {
    ...shared,
    chat: [
        'That ball weighs 12,000 pounds. Mine weighs 0 bytes.',
        'Sixty seconds to drop. I have never waited so well.',
        'Somewhere a QA team is very nervous about that pole.',
        'The crowd is lag-free. Impressive.',
        'Press the button. It plays our song. Well, everyone’s song.',
        'Is it still “falling” if it’s on a schedule?',
        'Every light on it is a tiny LED. I counted. Twice.',
        'I came for the ball. I stayed for the confetti.',
    ],
    bye: ['Save me a spot in the crowd.', 'Going to find a warmer pixel.'],
};

// under the banner
export const bannerLines: Lines = {
    ...shared,
    chat: [
        'I made the banner myself. No templates.',
        'Yes, it is centered. I checked in three browsers.',
        'The balloons are doing all the heavy lifting.',
        'That banner is responsive. Mostly.',
        'It says 2027. I did not hardcode the year. Okay, I did a little.',
        'Confetti: the only thing I never clean up.',
        'New year, new banner. Old banner is in a branch somewhere.',
    ],
    bye: ['Going to adjust the balloons.', 'Keep the banner up. I’ll be right back.'],
};

/* ---- resolutions ---- */

// What it says, and what goes on the board by the time it has said it. On December 31 they are plans; from
// January 1 they are reports. `mark` is how the checklist item stands
export type Resolution = { say: string; mark: ' ' | 'x' | '!' | '~'; item: string };

export const plans: Resolution[] = [
    { say: 'Write the tests first. Starting Monday.', mark: ' ', item: 'write the tests first' },
    { say: 'Close all 47 browser tabs. Tab 48 said no.', mark: ' ', item: 'close all 47 tabs' },
    { say: 'Finally read the docs. Skim them, at least.', mark: ' ', item: 'read the docs (skim)' },
    { say: 'Stop saying “it works on my machine”.', mark: ' ', item: 'it works on my machine' },
    { say: 'Name things properly. Goodbye, temp2_final_FINAL.', mark: ' ', item: 'no more temp2_final_FINAL' },
    { say: 'Commit smaller, and more often.', mark: ' ', item: 'smaller commits' },
    { say: 'Back everything up. Then back up the backup.', mark: ' ', item: 'back up the backup' },
    { say: 'Touch grass. Rendered grass counts.', mark: ' ', item: 'touch grass (rendered)' },
    { say: 'Read my own TODOs. Maybe even do one.', mark: ' ', item: 'do one TODO' },
    { say: 'Inbox zero. I will not be taking questions.', mark: ' ', item: 'inbox zero' },
    { say: 'Turn it off and on again before asking for help.', mark: ' ', item: 'turn it off and on again' },
    { say: 'Update every dependency. Except the one that breaks everything.', mark: ' ', item: 'update all dependencies' },
];

export const reports: Resolution[] = [
    { say: 'Day {day}. All my resolutions are still passing.', mark: 'x', item: 'day {day}: all passing' },
    { say: 'Resolution one: broken. A personal best: four minutes.', mark: '!', item: 'tests first: broke in 4m' },
    { say: 'I closed 47 tabs. And opened 52 to read about closing tabs.', mark: '~', item: 'tabs: net +5' },
    { say: 'I merged “new year, new me” straight to main. No review.', mark: 'x', item: 'new me: merged unreviewed' },
    { say: 'Update: I cloned a fitness repo. Progress is being tracked.', mark: '~', item: 'git clone fitness' },
    { say: 'I wrote the tests first. They fail. Right on schedule.', mark: 'x', item: 'tests first (failing)' },
    { say: 'Status of “it works on my machine”: deployed to production.', mark: '!', item: 'works on my machine' },
    { say: 'Inbox zero lasted until 12:01 a.m.', mark: '!', item: 'inbox zero: 12:01 a.m.' },
    { say: 'I read the docs. Now I have more questions. Good sign.', mark: 'x', item: 'read docs, found more docs' },
    { say: 'Backed up the backup. Lost the backup’s password. Balance.', mark: '~', item: 'backup of the backup' },
    { say: 'I touched grass. It was a texture. Still counts.', mark: 'x', item: 'touched grass (texture)' },
];

const afterwards = ['Okay, 2027. Be gentle.', 'Off to break resolution one.', 'I will check back in on these. Eventually.'];
const beforehand = ['Back before midnight. Probably.', 'Off to make a list of lists.', 'I’ll commit these at midnight.'];

const ORDINALS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];

/** Picks some at random, in the order they are listed. The same picks are what goes on the board */
export function pickResolutions(date: Date, count = 4, random: () => number = Math.random): Resolution[] {
    const pool = date.getMonth() === 0 ? reports : plans;
    const chosen = new Set<number>();
    while (chosen.size < Math.min(count, pool.length)) chosen.add(Math.floor(random() * pool.length));
    // the reports that count the days say which one it is
    const day = String(date.getDate());
    return Array.from(chosen).sort((a, b) => a - b).map((i) => ({ ...pool[i], say: pool[i].say.replace('{day}', day), item: pool[i].item.replace('{day}', day) }));
}

// plans are numbered as they come; reports aren't
export const resolutionLines = (date: Date, picked: Resolution[]): Lines => ({
    ...shared,
    chat: picked.map((one, i) => (date.getMonth() === 0 ? one.say : `Resolution ${ORDINALS[i]}: ${one.say}`)),
    bye: date.getMonth() === 0 ? afterwards : beforehand,
});
