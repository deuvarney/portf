import type { Act } from '@/components/Nudge';
import { Themes } from '@/constants/themes';

// what the theme button does and says to get noticed, one act per appearance
export const themeActs: Act[] = [
    { move: 'peek', line: 'Psst. Up here. Yes, the button. I talk now.' },
    {
        move: 'swing',
        line: 'I control the ENTIRE SKY and you walked right past me.',
        dodge: { line: 'Nope. Say please.', after: 'Kidding. I’m desperate.' },
    },
    { move: 'slump', line: 'The developer only gave me four scenes. This is number three. No pressure.' },
    { move: 'shake', line: 'CLICK. ME. I AM A BUTTON. IT IS MY WHOLE THING!' },
];

// said after the click, about the sky they just got
export const themePayoffs = {
    [Themes.LIGHT]: 'SUNSHINE. Birds! You’re welcome.',
    [Themes.TWILIGHT]: 'A sunset. Very moody. Very you.',
    [Themes.DARK]: 'SEE? Owls! Was that so hard?',
};
