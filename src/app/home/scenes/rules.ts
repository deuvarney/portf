// What a visit to the homepage can show, and what goes with what.
//
// A visit is a few facts (where, weather, climate, time of day, occasion). Every item says which facts
// it needs, so nothing turns up where it makes no sense. A scene says where it takes place, and can
// override the items' rules: `never` beats `always`, and `always` beats what an item needs.
//
// Keep this file free of imports: `scripts/check-scene-rules.mjs` runs it on its own.

export type Place = 'hills' | 'beach' | 'northpole' | 'city';
export type Weather = 'clear' | 'snow'; // rain can join them
export type Climate = 'warm' | 'mild' | 'cold';
export type Ground = 'bare' | 'snow' | 'sand'; // what is underfoot
export type Time = 'day' | 'dusk' | 'night'; // the theme
export type Occasion = 'christmas' | 'holidays' | 'none'; // December 1 to 25, then on to January 6

export type Event = 'newyear' | 'none'; // December 28 to January 7, partly within the holidays

// What a visit is about, which the things that belong to an occasion look at: the Christmas things (Santa and
// his clothes) are for a Christmas visit, and the New Year's things (the party clothes, the glasses, the
// scoreboard) for a New Year's one. A scene has one (an occasion scene its own; a plain visit goes by the date)
export type Group = 'everyday' | 'christmas' | 'newyear';
export const GROUPS: Record<Group, string> = { everyday: 'Everyday', christmas: 'Christmas', newyear: 'New Year’s' };

export type Facts = { place: Place; weather: Weather; climate: Climate; ground: Ground; time: Time; occasion: Occasion; event: Event; group: Group };

// every fact listed has to match
type Needs = { place?: Place[]; weather?: Weather[]; climate?: Climate[]; ground?: Ground[]; time?: Time[]; occasion?: Occasion[]; event?: Event[]; group?: Group[] };

type Item = {
    slot: 'body' | 'hat' | 'thing'; // one body and at most one hat; any number of things
    needs: Needs;
    share?: number; // body and hat: its share of the draw
    chance?: (date: Date) => number; // things: how often it turns up when it's allowed. Always, if not given
    hat?: ItemId; // a costume that comes with its own hat
    not?: ItemId[]; // never alongside these, which are drawn first
};

const HOLIDAYS: Occasion[] = ['christmas', 'holidays'];
const DAY_MS = 86400000;

// Christmas Eve and Day
const theDay = (date: Date) => date.getMonth() === 11 && (date.getDate() === 24 || date.getDate() === 25);

// before midnight (the 28th on), as against the days after
const onTheNight = (date: Date) => date.getMonth() === 11;

// 0 outside December 1 to 25, then rising from 1 to 4 on the day itself
function runUp(date: Date) {
    const today = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const left = Math.round((new Date(date.getFullYear(), 11, 25).getTime() - today.getTime()) / DAY_MS);
    return left >= 0 && left <= 24 ? 1 + 3 * (1 - left / 24) : 0;
}

export function occasionOf(date: Date): Occasion {
    if (date.getMonth() === 11) return date.getDate() <= 25 ? 'christmas' : 'holidays';
    return date.getMonth() === 0 && date.getDate() <= 6 ? 'holidays' : 'none';
}

// New Year's: the run-up from the 28th, the Eve, the Day and the week after. The New Year's scenes are on for all of it
export const NEW_YEAR_FROM = 28; // December
export const NEW_YEAR_UNTIL = 7; // January
export function eventOf(date: Date): Event {
    return (date.getMonth() === 11 && date.getDate() >= NEW_YEAR_FROM) || (date.getMonth() === 0 && date.getDate() <= NEW_YEAR_UNTIL) ? 'newyear' : 'none';
}

// what a plain visit is about: it takes the season. A scene that is about an occasion says so itself
export function seasonOf(date: Date): Group {
    if (eventOf(date) === 'newyear') return 'newyear';
    return occasionOf(date) === 'none' ? 'everyday' : 'christmas';
}

// the year the party is for: the one that begins at midnight on December 31, and the one that has just begun
export const newYearOf = (date: Date) => date.getFullYear() + (date.getMonth() === 11 ? 1 : 0);

// the days until January 1 by the calendar (4 on the 28th, 2 on the 30th). On the 31st the clock takes over, and
// after midnight there is nothing to count
export function daysToGo(date: Date) {
    return date.getMonth() === 11 && date.getDate() < 31 ? 32 - date.getDate() : 0;
}

// whether midnight has gone by: December is before it, the 1st the day after
export const afterMidnight = (date: Date) => date.getMonth() === 0;

/* ---- weather ---- */

// how often it snows in each place
export const SNOW: Record<Place, (date: Date) => number> = {
    hills: (date) => (occasionOf(date) === 'none' ? 0 : theDay(date) ? 0.8 : 0.4),
    northpole: () => 0.7,
    beach: () => 0,
    city: () => 0,
};

// can it snow there at all? Somewhere it never snows can't be made to, even when previewing. The city
// is clear for the ball, so it can be seen
const snows = (place: Place) => place !== 'beach' && place !== 'city';

function climateOf(place: Place, weather: Weather, occasion: Occasion): Climate {
    if (place === 'beach') return 'warm';
    return place === 'northpole' || weather === 'snow' || occasion !== 'none' ? 'cold' : 'mild';
}

// snow always lies at the North Pole, and on the hills while it is falling
function groundOf(place: Place, weather: Weather): Ground {
    if (place === 'beach') return 'sand';
    return place === 'northpole' || weather === 'snow' ? 'snow' : 'bare';
}

/* ---- items ---- */

export type ItemId =
    | 'jacket' | 'winterCoat' | 'santaSuit' | 'elfSuit' | 'beachShirt' | 'partySuit'
    | 'santaHat' | 'elfHat' | 'partyHat'
    | 'owlTrees' | 'birds' | 'santaFlight' | 'flurry' | 'aurora' | 'palm' | 'presents' | 'beachBall' | 'fireworks'
    | 'ballTower' | 'yearBanner' | 'resolutionBoard' | 'yearGlasses' | 'countdown'
    | 'snowman' | 'cabin' | 'sign' | 'canes' | 'workshop' | 'reindeer' | 'bigTree' | 'carollers' | 'sunGlare';

// drawn in this order, so `not` can look back at what is already there
export const ITEMS: Record<ItemId, Item> = {
    // the sky's own trees and owls belong to the hills, and its flocks stay down while anything is falling
    owlTrees: { slot: 'thing', needs: { place: ['hills'] } },
    birds: { slot: 'thing', needs: { weather: ['clear'] } },
    // the daytime sun's lens flare: not over Christmas
    sunGlare: { slot: 'thing', needs: { occasion: ['none'] } },

    // passing overhead: at dusk and by night before Christmas, likelier each day
    santaFlight: { slot: 'thing', needs: { time: ['dusk', 'night'], occasion: ['christmas'], group: ['christmas'] }, chance: (date) => runUp(date) / 5 },

    jacket: { slot: 'body', needs: { climate: ['mild'] }, share: 1 },
    winterCoat: { slot: 'body', needs: { climate: ['cold'] }, share: 0.7 },
    // can't be amazed to see Santa while dressed as him. They are for a Christmas visit, and put away for a New Year's one
    santaSuit: { slot: 'body', needs: { climate: ['cold'], occasion: HOLIDAYS, group: ['christmas'] }, share: 0.15, hat: 'santaHat', not: ['santaFlight'] },
    elfSuit: { slot: 'body', needs: { climate: ['cold'], occasion: HOLIDAYS, group: ['christmas'] }, share: 0.15, hat: 'elfHat' },
    beachShirt: { slot: 'body', needs: { climate: ['warm'] }, share: 1 },
    // dressed up for the night, on the hills. It brings its own hat
    partySuit: { slot: 'body', needs: { place: ['hills', 'city'], group: ['newyear'] }, share: 4, hat: 'partyHat' },

    santaHat: { slot: 'hat', needs: { occasion: HOLIDAYS, group: ['christmas'] }, share: 0.85 },
    elfHat: { slot: 'hat', needs: { occasion: HOLIDAYS, group: ['christmas'] }, share: 0.15 },
    partyHat: { slot: 'hat', needs: { group: ['newyear'] }, share: 1 },

    // only the scene that is about them has the northern lights
    aurora: { slot: 'thing', needs: { place: [] } },
    palm: { slot: 'thing', needs: { place: ['beach'] } },
    presents: { slot: 'thing', needs: { place: ['beach', 'northpole'], occasion: HOLIDAYS } },
    beachBall: { slot: 'thing', needs: { place: ['beach'] }, chance: () => 0.6 },

    // the snowman who comes to life. When he does, he stands in for the one who doesn't
    flurry: { slot: 'thing', needs: { ground: ['snow'], occasion: HOLIDAYS }, chance: () => 0.35 },
    snowman: { slot: 'thing', needs: { ground: ['snow'] }, not: ['flurry'] },
    // the North Pole's things: bare hills don't get them
    cabin: { slot: 'thing', needs: { place: ['hills'], ground: ['snow'], occasion: HOLIDAYS } },
    sign: { slot: 'thing', needs: { ground: ['snow'] } },
    canes: { slot: 'thing', needs: { ground: ['snow'], occasion: HOLIDAYS } },
    workshop: { slot: 'thing', needs: { place: ['northpole'] } },
    reindeer: { slot: 'thing', needs: { place: ['northpole'] } },
    // like the northern lights, only their own scene has these
    fireworks: { slot: 'thing', needs: { place: [] } },
    ballTower: { slot: 'thing', needs: { place: [] } },
    yearBanner: { slot: 'thing', needs: { place: [] } },
    resolutionBoard: { slot: 'thing', needs: { place: [] } },
    // party glasses with the year on them, now and then, wherever the party clothes are worn
    yearGlasses: { slot: 'thing', needs: { group: ['newyear'] }, chance: () => 0.4 },
    // the scoreboard: the clock on the 31st, the days to go before. The fireworks and the ball drop always have it;
    // the others now and then. It has nothing to say on January 1
    countdown: { slot: 'thing', needs: { group: ['newyear'] }, chance: (date) => (date.getMonth() === 11 ? 0.5 : 0) },
    // like the northern lights, only their own scene has these
    bigTree: { slot: 'thing', needs: { place: [] } },
    carollers: { slot: 'thing', needs: { place: [] } },
};

/* ---- scenes ---- */

export type SceneId = 'visit' | 'aurora' | 'palm' | 'northpole' | 'carols' | 'fireworks' | 'ballDrop' | 'banner' | 'resolutions';

type Scene = {
    label: string;
    group: Group;
    when: string; // the limits below, in words
    place: Place;
    time?: Time[]; // only then
    occasion?: Occasion[]; // only then
    event?: Event[]; // only then
    weather?: Weather; // unless another is asked for
    ground?: Ground; // underfoot whatever the weather is doing
    share: (date: Date) => number; // of the draw
    always?: ItemId[];
    never?: ItemId[];
};

export const SCENES: Record<SceneId, Scene> = {
    visit: { label: 'Just a visit', group: 'everyday', when: 'any time', place: 'hills', share: () => 2 },
    aurora: { label: 'Northern lights', group: 'everyday', when: 'at night, outside the holidays', place: 'hills', time: ['night'], occasion: ['none'], share: () => 1.5, always: ['aurora'] },
    palm: { label: 'Tropical Christmas', group: 'christmas', when: 'December 1 to 25, at dusk or night', place: 'beach', time: ['dusk', 'night'], occasion: ['christmas'], share: (date) => runUp(date) * 1.2, always: ['palm'] },
    northpole: { label: 'North Pole', group: 'christmas', when: 'December to January 6', place: 'northpole', occasion: HOLIDAYS, share: (date) => runUp(date) || 1 },
    // the big tree stands where the cabin, sign and canes would. The owls and birds aren't part of
    // Christmas, and it snows
    carols: { label: 'Carols by the tree', group: 'christmas', when: 'December to January 6', place: 'hills', occasion: HOLIDAYS, weather: 'snow', ground: 'snow', share: (date) => runUp(date) || 1, always: ['bigTree', 'carollers', 'presents'], never: ['cabin', 'sign', 'canes', 'owlTrees', 'birds'] },
    // The New Year's scenes. The party clothes are always on (no winter coat), and the skies are clear.
    // Loud ones have no birds; the owls stay on the hills
    fireworks: { label: 'New Year’s fireworks', group: 'newyear', when: 'December 28 to January 7, at dusk or night', place: 'hills', time: ['dusk', 'night'], event: ['newyear'], weather: 'clear', share: (date) => (onTheNight(date) ? 3 : 2), always: ['fireworks', 'countdown'], never: ['birds', 'winterCoat', 'jacket'] },
    // the ball is only worth seeing when it is dark. Likeliest on the night itself
    ballDrop: { label: 'The ball drop', group: 'newyear', when: 'December 28 to January 7, at dusk or night', place: 'city', time: ['dusk', 'night'], event: ['newyear'], share: (date) => (onTheNight(date) ? 3 : 1), always: ['ballTower', 'countdown'], never: ['birds', 'winterCoat', 'jacket'] },
    banner: { label: 'The big banner', group: 'newyear', when: 'December 28 to January 7', place: 'hills', event: ['newyear'], weather: 'clear', share: (date) => (onTheNight(date) ? 2 : 3), always: ['yearBanner'], never: ['winterCoat', 'jacket'] },
    resolutions: { label: 'Resolutions', group: 'newyear', when: 'December 28 to January 7', place: 'hills', event: ['newyear'], weather: 'clear', share: (date) => (onTheNight(date) ? 2 : 3), always: ['resolutionBoard'], never: ['winterCoat', 'jacket'] },
};

// the scenes that are about New Year's, for rules that hold for all of them
export const NEW_YEAR_SCENES: SceneId[] = ['fireworks', 'ballDrop', 'banner', 'resolutions'];

/** Whether a scene can happen at all on this date, at this time of day. Asking for it by name doesn't change that. */
export function fits(id: SceneId, date: Date, time: Time) {
    const { time: times, occasion, event } = SCENES[id];
    return (!times || times.includes(time)) && (!occasion || occasion.includes(occasionOf(date))) && (!event || event.includes(eventOf(date)));
}

/* ---- drawing a visit ---- */

export type Visit = { scene: SceneId; facts: Facts; body: ItemId; hat: ItemId | null; things: ItemId[] };

export type Wanted = {
    scene?: SceneId;
    weather?: Weather;
    // true or false settles whether a thing turns up by chance. The rules still have to allow it
    with?: Partial<Record<ItemId, boolean>>;
};

type Circumstances = {
    date: Date;
    time: Time;
    last?: string | null; // the scene before this one
    still?: boolean; // reduced motion
    want?: Wanted;
};

const matches = (needs: Needs, facts: Facts) =>
    (Object.keys(needs) as (keyof Needs)[]).every((fact) => (needs[fact] as string[]).includes(facts[fact]));

export function allowed(id: ItemId, facts: Facts, scene: SceneId) {
    const { always = [], never = [] } = SCENES[scene];
    return !never.includes(id) && (always.includes(id) || matches(ITEMS[id].needs, facts));
}

function oneByShare<T>(choices: T[], share: (choice: T) => number, random: () => number): T | undefined {
    let draw = random() * choices.reduce((sum, choice) => sum + share(choice), 0);
    return choices.find((choice) => (draw -= share(choice)) < 0);
}

/* ---- how often an occasion's scenes come up ---- */

// How likely it is that a visit is one of an occasion's scenes rather than an ordinary one, on a given date, as a
// fraction from 0 to 1. Whatever is left over goes to the everyday scenes (a plain visit, the northern lights).
// These are the numbers to turn to make an occasion more or less of a presence. If two occasions together come
// to more than 1 they are scaled down to fit. An occasion with no scene that fits the date and the time of
// day gets nothing, whatever it says here
export const OCCASION_CHANCE: Record<Exclude<Group, 'everyday'>, (date: Date) => number> = {
    // from about half of visits, to nearly nine in ten by Christmas Day, then half until New Year's takes over
    christmas: (date) => {
        const run = runUp(date);
        if (run) return 0.5 + 0.35 * ((run - 1) / 3);
        if (eventOf(date) === 'newyear') return occasionOf(date) === 'none' ? 0 : date.getMonth() === 11 ? 0.12 : 0.25;
        return 0.5;
    },
    // a run-up from half of visits on the 28th to 85% on the Eve, 80% on the Day, then fading over the week to 15%
    newyear: (date) => {
        const day = date.getDate();
        if (eventOf(date) === 'none') return 0;
        if (date.getMonth() === 11) return [0.5, 0.6, 0.7, 0.85][day - NEW_YEAR_FROM] ?? 0;
        if (day === 1) return 0.8;
        return 0.55 - (0.4 * (day - 2)) / (NEW_YEAR_UNTIL - 2);
    },
};

function pickScene(date: Date, time: Time, last: string | null | undefined, random: () => number): SceneId {
    const fitting = (Object.keys(SCENES) as SceneId[]).filter((id) => fits(id, date, time) && SCENES[id].share(date) > 0);
    const occasions = (Object.keys(OCCASION_CHANCE) as Exclude<Group, 'everyday'>[])
        .map((group) => ({ group, chance: OCCASION_CHANCE[group](date), scenes: fitting.filter((id) => SCENES[id].group === group) }))
        .filter(({ chance, scenes }) => chance > 0 && scenes.length);
    const total = occasions.reduce((sum, { chance }) => sum + chance, 0);

    // one draw: which occasion, or none of them
    let draw = random();
    let pool = fitting.filter((id) => SCENES[id].group === 'everyday');
    for (const { chance, scenes } of occasions) {
        const share = chance / Math.max(1, total);
        if (draw < share) {
            pool = scenes;
            break;
        }
        draw -= share;
    }
    if (!pool.length) pool = fitting;
    // not the same show twice running
    if (pool.length > 1) pool = pool.filter((id) => id === 'visit' || id !== last);
    return oneByShare(pool, (id) => SCENES[id].share(date), random) || 'visit';
}

export function drawVisit({ date, time, last, still = false, want = {} }: Circumstances, random: () => number = Math.random): Visit {
    const scene = want.scene && fits(want.scene, date, time) ? want.scene : pickScene(date, time, last, random);
    const { place, ground, weather: usual } = SCENES[scene];
    const occasion = occasionOf(date);
    const weather: Weather = !snows(place) ? 'clear' : want.weather || usual || (random() < SNOW[place](date) ? 'snow' : 'clear');
    const facts: Facts = { place, weather, climate: climateOf(place, weather, occasion), ground: ground || groundOf(place, weather), time, occasion, event: eventOf(date), group: scene === 'visit' ? seasonOf(date) : SCENES[scene].group };

    const ids = Object.keys(ITEMS) as ItemId[];
    const things: ItemId[] = [];
    let body: ItemId = 'jacket';
    let hat: ItemId | null = null;

    const goes = (id: ItemId) => allowed(id, facts, scene) && !ITEMS[id].not?.some((other) => things.includes(other));
    const addThing = (id: ItemId) => {
        const forced = SCENES[scene].always?.includes(id);
        const wanted = want.with?.[id];
        // there is nothing to see of him without motion
        if (id === 'santaFlight' && still) return;
        if (goes(id) && (forced || (wanted ?? random() < (ITEMS[id].chance?.(date) ?? 1)))) things.push(id);
    };

    // Santa first, since a costume depends on him; then what's worn; then everything else
    addThing('santaFlight');
    body = oneByShare(ids.filter((id) => ITEMS[id].slot === 'body' && goes(id)), (id) => ITEMS[id].share!, random) || body;
    hat = ITEMS[body].hat || oneByShare(ids.filter((id) => ITEMS[id].slot === 'hat' && goes(id)), (id) => ITEMS[id].share!, random) || null;
    ids.filter((id) => ITEMS[id].slot === 'thing' && id !== 'santaFlight').forEach(addThing);

    return { scene, facts, body, hat, things };
}
