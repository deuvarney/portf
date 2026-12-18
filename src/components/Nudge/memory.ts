// What each nudge remembers about a visitor, kept in this browser only

export type Memory = {
    visits: number;
    shown: number;
    done: boolean; // never appear again
    used: number[]; // acts already seen, so a random order doesn't repeat
};

const key = (id: string) => `nudge:${id}`;
const blank = (): Memory => ({ visits: 0, shown: 0, done: false, used: [] });

// storage can be blocked; the nudge then never gets past its first visit
export function readMemory(id: string): Memory {
    try {
        return { ...blank(), ...JSON.parse(localStorage.getItem(key(id)) || '{}') };
    } catch {
        return blank();
    }
}

export function forgetMemory(id: string) {
    try {
        localStorage.removeItem(key(id));
    } catch {
        // nothing to do
    }
}

export function writeMemory(id: string, memory: Memory) {
    try {
        localStorage.setItem(key(id), JSON.stringify(memory));
    } catch {
        // nothing to do
    }
}
