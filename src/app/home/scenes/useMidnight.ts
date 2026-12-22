import * as React from 'react';

// How busy the sky is, by how near midnight is
export type Show = 'eve' | 'near' | 'finale' | 'new';

export type Midnight = {
    show: Show;
    // the countdown, while there is one: what it says, and whether it is down to the last ten seconds
    label: { text: string; big: boolean } | null;
    cheer: boolean; // the first moments of the new year
};

const FINALE_MS = 15000;
const CHEER_MS = 5000;
const CALM: Midnight = { show: 'new', label: null, cheer: false };

const two = (n: number) => String(n).padStart(2, '0');

function stateAt(left: number): Midnight {
    if (left > 60000) return { show: 'eve', label: { text: clock(left), big: false }, cheer: false };
    if (left > 10000) return { show: 'near', label: { text: clock(left), big: false }, cheer: false };
    if (left > 0) return { show: 'near', label: { text: String(Math.ceil(left / 1000)), big: true }, cheer: false };
    if (left > -FINALE_MS) return { show: 'finale', label: left > -CHEER_MS ? { text: 'Happy New Year!', big: true } : null, cheer: left > -CHEER_MS };
    return CALM;
}

function clock(left: number) {
    const seconds = Math.floor(left / 1000);
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return h ? `${h}:${two(m)}:${two(seconds % 60)}` : `${m}:${two(seconds % 60)}`;
}

/**
 * Counts down to the midnight that ends December 31, by the visitor's clock. `date` is what the scene
 * thinks it is now (a preview can pretend), and time carries on from there. Without a date, or on any
 * day but the 31st, there is no countdown and the show is the calm one.
 */
export default function useMidnight(date: Date | undefined, run: number | undefined): Midnight {
    const [state, setState] = React.useState<Midnight>(CALM);

    React.useEffect(() => {
        if (!date || date.getMonth() !== 11 || date.getDate() !== 31) {
            setState(CALM);
            return;
        }
        const midnight = new Date(date.getFullYear() + 1, 0, 1).getTime();
        const base = date.getTime();
        const began = Date.now();
        let key = '';
        const update = () => {
            const next = stateAt(midnight - (base + Date.now() - began));
            // only when something changes: a new second, or a new part of the show
            const now = `${next.show}|${next.label?.text}|${next.cheer}`;
            if (now === key) return;
            key = now;
            setState(next);
        };
        update();
        const timer = setInterval(update, 250);
        return () => clearInterval(timer);
    }, [date, run]);

    return state;
}
