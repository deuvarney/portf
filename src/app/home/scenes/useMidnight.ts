import * as React from 'react';

// How busy the sky is, by how near midnight is
export type Show = 'eve' | 'near' | 'finale' | 'new';

export type Midnight = {
    show: Show;
    // the countdown, while there is one: what it says, and whether it is down to the last ten seconds
    label: { text: string; big: boolean } | null;
    cheer: boolean; // the first moments of the new year
    left: number; // milliseconds to midnight when this was worked out, as of the last change of second. Negative after it
};

const FINALE_MS = 15000;
const CHEER_MS = 5000;
const CALM: Midnight = { show: 'new', label: null, cheer: false, left: -Infinity };

const two = (n: number) => String(n).padStart(2, '0');

export function stateAt(left: number): Midnight {
    if (left > 60000) return { show: 'eve', label: { text: clock(left), big: false }, cheer: false, left };
    if (left > 10000) return { show: 'near', label: { text: clock(left), big: false }, cheer: false, left };
    if (left > 0) return { show: 'near', label: { text: String(Math.ceil(left / 1000)), big: true }, cheer: false, left };
    if (left > -FINALE_MS) return { show: 'finale', label: left > -CHEER_MS ? { text: 'Happy New Year!', big: true } : null, cheer: left > -CHEER_MS, left };
    return CALM;
}

function clock(left: number) {
    const seconds = Math.floor(left / 1000);
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return h ? `${h}:${two(m)}:${two(seconds % 60)}` : `${m}:${two(seconds % 60)}`;
}

const eve = (date: Date | undefined): date is Date => !!date && date.getMonth() === 11 && date.getDate() === 31;
const midnightAfter = (date: Date) => new Date(date.getFullYear() + 1, 0, 1).getTime();

/**
 * Counts down to the midnight that ends December 31, by the visitor's clock. `date` is what the scene
 * thinks it is now (a preview can pretend), and time carries on from there. Without a date, or on any
 * day but the 31st, there is no countdown and the show is the calm one. A new `date` or `run` starts it over.
 */
export default function useMidnight(date: Date | undefined, run: number | undefined): Midnight {
    // one for each start, so that what was worked out for the last one is never taken for this one
    const start = React.useMemo(() => ({ date, run }), [date, run]);
    // what it says the moment it starts, so a scene never shows one frame of the wrong part of the night
    const first = React.useMemo(() => (eve(start.date) ? stateAt(midnightAfter(start.date) - start.date.getTime()) : CALM), [start]);
    const [live, setLive] = React.useState<{ start: object; state: Midnight } | null>(null);

    React.useEffect(() => {
        if (!eve(start.date)) return;
        const midnight = midnightAfter(start.date);
        const base = start.date.getTime();
        const began = Date.now();
        let key = '';
        const update = () => {
            const next = stateAt(midnight - (base + Date.now() - began));
            // only when something changes: a new second, or a new part of the show
            const now = `${next.show}|${next.label?.text}|${next.cheer}`;
            if (now === key) return;
            key = now;
            setLive({ start, state: next });
        };
        update();
        const timer = setInterval(update, 250);
        return () => clearInterval(timer);
    }, [start]);

    return live?.start === start ? live.state : first;
}
