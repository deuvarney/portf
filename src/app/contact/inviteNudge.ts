import type { Act } from '@/components/Nudge';

// what the "Try it" button does and says to get noticed, one act per appearance
export const inviteActs: Act[] = [
    { move: 'peek', line: 'Psst. There’s a better version of this page. I’m the door.' },
    {
        move: 'swing',
        line: 'Flying envelopes. A ringing phone. And you’re reading THIS one?',
        dodge: { line: 'Too slow.', after: 'Fine. Go on. I deserve it.' },
    },
    { move: 'slump', line: 'Someone wrote jokes for that page. Nobody has heard them.' },
    { move: 'shake', line: 'TRY. IT. THE ENVELOPE HAS BEEN PRACTICING!' },
];
