// What a visit to the homepage can show, and what goes with what.
//
// A visit is a few facts (where, weather, climate, time of day, occasion). Every item says which facts
// it needs, so nothing turns up where it makes no sense. A scene says where it takes place, and can
// override the items' rules: `never` beats `always`, and `always` beats what an item needs.
//
// Keep this file free of imports: `scripts/check-scene-rules.mjs` runs it on its own.

export type Place = 'hills' | 'beach' | 'northpole';
export type Weather = 'clear' | 'snow'; // rain can join them
export type Climate = 'warm' | 'mild' | 'cold';
export type Ground = 'bare' | 'snow' | 'sand'; // what is underfoot
export type Time = 'day' | 'dusk' | 'night'; // the theme
export type Occasion = 'christmas' | 'holidays' | 'none'; // December 1 to 25, then on to January 6

export type Event = 'newyear' | 'none'; // December 31 and January 1, within the holidays

export type Facts = { place: Place; weather: Weather; climate: Climate; ground: Ground; time: Time; occasion: Occasion; event: Event };

// every fact listed has to match
type Needs = { place?: Place[]; weather?: Weather[]; climate?: Climate[]; ground?: Ground[]; time?: Time[]; occasion?: Occasion[]; event?: Event[] };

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

// New Year's Eve and New Year's Day: the clothes change and the fireworks start
export function eventOf(date: Date): Event {
    return (date.getMonth() === 11 && date.getDate() === 31) || (date.getMonth() === 0 && date.getDate() === 1) ? 'newyear' : 'none';
}

/* ---- weather ---- */

// how often it snows in each place
export const SNOW: Record<Place, (date: Date) => number> = {
    hills: (date) => (occasionOf(date) === 'none' ? 0 : theDay(date) ? 0.8 : 0.4),
    northpole: () => 0.7,
    beach: () => 0,
};

// can it snow there at all? Somewhere it never snows can't be made to, even when previewing
const snows = (place: Place) => place !== 'beach';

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
    | 'snowman' | 'cabin' | 'sign' | 'canes' | 'workshop' | 'reindeer' | 'bigTree' | 'carollers' | 'sunGlare';

// drawn in this order, so `not` can look back at what is already there
export const ITEMS: Record<ItemId, Item> = {
    // the sky's own trees and owls belong to the hills, and its flocks stay down while anything is falling
    owlTrees: { slot: 'thing', needs: { place: ['hills'] } },
    birds: { slot: 'thing', needs: { weather: ['clear'] } },
    // the daytime sun's lens flare: not over Christmas
    sunGlare: { slot: 'thing', needs: { occasion: ['none'] } },

    // passing overhead: at dusk and by night before Christmas, likelier each day
    santaFlight: { slot: 'thing', needs: { time: ['dusk', 'night'], occasion: ['christmas'] }, chance: (date) => runUp(date) / 5 },

    jacket: { slot: 'body', needs: { climate: ['mild'] }, share: 1 },
    winterCoat: { slot: 'body', needs: { climate: ['cold'] }, share: 0.7 },
    // can't be amazed to see Santa while dressed as him. By New Year's Eve the costumes are put away
    santaSuit: { slot: 'body', needs: { climate: ['cold'], occasion: HOLIDAYS, event: ['none'] }, share: 0.15, hat: 'santaHat', not: ['santaFlight'] },
    elfSuit: { slot: 'body', needs: { climate: ['cold'], occasion: HOLIDAYS, event: ['none'] }, share: 0.15, hat: 'elfHat' },
    beachShirt: { slot: 'body', needs: { climate: ['warm'] }, share: 1 },
    // dressed up for the night, on the hills. It brings its own hat
    partySuit: { slot: 'body', needs: { place: ['hills'], event: ['newyear'] }, share: 4, hat: 'partyHat' },

    santaHat: { slot: 'hat', needs: { occasion: HOLIDAYS, event: ['none'] }, share: 0.85 },
    elfHat: { slot: 'hat', needs: { occasion: HOLIDAYS, event: ['none'] }, share: 0.15 },
    partyHat: { slot: 'hat', needs: { event: ['newyear'] }, share: 1 },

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
    // like the northern lights, only their own scene has them
    fireworks: { slot: 'thing', needs: { place: [] } },
    // like the northern lights, only their own scene has these
    bigTree: { slot: 'thing', needs: { place: [] } },
    carollers: { slot: 'thing', needs: { place: [] } },
};

/* ---- scenes ---- */

export type SceneId = 'visit' | 'aurora' | 'palm' | 'northpole' | 'carols' | 'fireworks';

type Scene = {
    label: string;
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
    visit: { label: 'Just a visit', when: 'any time', place: 'hills', share: () => 2 },
    aurora: { label: 'Northern lights', when: 'at night, outside the holidays', place: 'hills', time: ['night'], occasion: ['none'], share: () => 1.5, always: ['aurora'] },
    palm: { label: 'Tropical Christmas', when: 'December 1 to 25, at dusk or night', place: 'beach', time: ['dusk', 'night'], occasion: ['christmas'], share: (date) => runUp(date) * 1.2, always: ['palm'] },
    northpole: { label: 'North Pole', when: 'December to January 6', place: 'northpole', occasion: HOLIDAYS, share: (date) => runUp(date) || 1 },
    // the big tree stands where the cabin, sign and canes would. The owls and birds aren't part of
    // Christmas, and it snows
    carols: { label: 'Carols by the tree', when: 'December to January 6', place: 'hills', occasion: HOLIDAYS, weather: 'snow', ground: 'snow', share: (date) => runUp(date) || 1, always: ['bigTree', 'carollers', 'presents'], never: ['cabin', 'sign', 'canes', 'owlTrees', 'birds'] },
    // clear skies, so the fireworks can be seen. The birds have gone, the owls stay, and the party clothes are on. Likeliest on the night itself
    fireworks: { label: 'New Year’s fireworks', when: 'December 31 and January 1, at dusk or night', place: 'hills', time: ['dusk', 'night'], event: ['newyear'], weather: 'clear', share: (date) => (date.getDate() === 31 ? 4 : 2), always: ['fireworks'], never: ['birds', 'winterCoat'] },
};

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

function pickScene(date: Date, time: Time, last: string | null | undefined, random: () => number): SceneId {
    let choices = (Object.keys(SCENES) as SceneId[]).filter((id) => fits(id, date, time) && SCENES[id].share(date) > 0);
    // not the same show twice running
    if (choices.length > 1) choices = choices.filter((id) => id === 'visit' || id !== last);
    return oneByShare(choices, (id) => SCENES[id].share(date), random) || 'visit';
}

export function drawVisit({ date, time, last, still = false, want = {} }: Circumstances, random: () => number = Math.random): Visit {
    const scene = want.scene && fits(want.scene, date, time) ? want.scene : pickScene(date, time, last, random);
    const { place, ground, weather: usual } = SCENES[scene];
    const occasion = occasionOf(date);
    const weather: Weather = !snows(place) ? 'clear' : want.weather || usual || (random() < SNOW[place](date) ? 'snow' : 'clear');
    const facts: Facts = { place, weather, climate: climateOf(place, weather, occasion), ground: ground || groundOf(place, weather), time, occasion, event: eventOf(date) };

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
