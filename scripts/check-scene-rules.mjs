// Draws thousands of visits and fails if any of them puts together things that don't go.
// Run with: yarn check:scenes
import { drawVisit, fits, NEW_YEAR_SCENES, OCCASION_CHANCE, SCENES } from '../src/app/home/scenes/rules.ts';

const never = {
    'northern lights at Christmas, or anywhere but their own scene': ({ scene, facts, things }) => things.includes('aurora') && (scene !== 'aurora' || facts.occasion !== 'none'),
    'owl trees away from the hills, or by the Christmas tree': ({ scene, facts, things }) => things.includes('owlTrees') !== (facts.place === 'hills' && scene !== 'carols'),
    'beach ball away from the beach': ({ facts, things }) => things.includes('beachBall') && facts.place !== 'beach',
    'birds flying in the snow': ({ facts, things }) => things.includes('birds') && facts.weather !== 'clear',
    'snow on the beach': ({ facts }) => facts.place === 'beach' && facts.weather === 'snow',
    'North Pole things without snow on the ground': ({ facts, things }) => facts.ground !== 'snow' && ['snowman', 'flurry', 'cabin', 'sign', 'canes'].some((id) => things.includes(id)),
    'beach clothes in the cold': ({ facts, body }) => body === 'beachShirt' && facts.place !== 'beach',
    'winter clothes on the beach': ({ facts, body }) => facts.place === 'beach' && body !== 'beachShirt',
    'holiday things outside the holidays': ({ facts, hat, things }) => facts.occasion === 'none' && ((hat && hat !== 'partyHat') || things.includes('cabin') || things.includes('canes')),
    'Santa by day': ({ facts, things }) => things.includes('santaFlight') && facts.time === 'day',
    'Santa after Christmas Day': ({ facts, things }) => things.includes('santaFlight') && facts.occasion !== 'christmas',
    'Santa, or his or the elf\'s clothes, outside a Christmas visit': ({ facts, body, hat, things }) => (things.includes('santaFlight') || ['santaSuit', 'elfSuit'].includes(body) || ['santaHat', 'elfHat'].includes(hat)) && facts.group !== 'christmas',
    'the New Year\'s things outside a New Year\'s visit': ({ facts, body, hat, things }) => (things.includes('yearGlasses') || things.includes('countdown') || things.includes('fireworks') || body === 'partySuit' || hat === 'partyHat') && facts.group !== 'newyear',
    'dressed as Santa while he flies by': ({ body, things }) => body === 'santaSuit' && things.includes('santaFlight'),
    'the North Pole anywhere else': ({ facts, things }) => facts.place !== 'northpole' && (things.includes('workshop') || things.includes('reindeer')),
    'Flurry in the warm or out of season': ({ facts, things }) => things.includes('flurry') && (facts.climate !== 'cold' || facts.occasion === 'none'),
    'two snowmen at once': ({ things }) => things.includes('flurry') && things.includes('snowman'),
    'a palm off the beach': ({ facts, things }) => things.includes('palm') !== (facts.place === 'beach'),
    'the big tree or carollers outside their scene': ({ scene, things }) => ['bigTree', 'carollers'].some((id) => things.includes(id) !== (scene === 'carols')),
    'carols without snow on the ground or presents': ({ scene, facts, things }) => scene === 'carols' && (facts.ground !== 'snow' || !things.includes('presents')),
    'sun glare over Christmas': ({ facts, things }) => things.includes('sunGlare') !== (facts.occasion === 'none'),
    'birds at the Christmas tree': ({ scene, things }) => scene === 'carols' && things.includes('birds'),
    'fireworks outside their scene, by day or off New Year\'s days': ({ scene, facts, things }) => things.includes('fireworks') !== (scene === 'fireworks') || (things.includes('fireworks') && (facts.time === 'day' || facts.event !== 'newyear')),
    'a New Year\'s visit with a hat that isn\'t a party hat, or party clothes on the wrong ground': ({ facts, body, hat }) => facts.group === 'newyear' && (hat !== 'partyHat' || (body === 'partySuit' && !['hills', 'city'].includes(facts.place))),
    'the fireworks or the ball drop with birds': ({ scene, things }) => ['fireworks', 'ballDrop'].includes(scene) && things.includes('birds'),
    'a New Year\'s scene without party clothes': ({ scene, body }) => NEW_YEAR_SCENES.includes(scene) && body !== 'partySuit',
    'a New Year\'s centrepiece outside its own scene': ({ scene, things }) => [['ballTower', 'ballDrop'], ['yearBanner', 'banner'], ['resolutionBoard', 'resolutions']].some(([id, own]) => things.includes(id) !== (scene === own)),
    'the city anywhere but the ball drop, or the ball drop by day': ({ scene, facts }) => (facts.place === 'city') !== (scene === 'ballDrop') || (scene === 'ballDrop' && facts.time === 'day'),
    'the ball drop on the hills or with snow': ({ scene, facts }) => scene === 'ballDrop' && (facts.weather !== 'clear' || facts.ground !== 'bare'),
    'a countdown missing from the fireworks and the ball drop': ({ scene, things }) => ['fireworks', 'ballDrop'].includes(scene) && !things.includes('countdown'),
    'something standing where the big tree is': ({ things }) => things.includes('bigTree') && ['cabin', 'sign', 'canes'].some((id) => things.includes(id)),
};

const dates = ['2026-06-15', '2026-11-30', '2026-12-01', '2026-12-19', '2026-12-24', '2026-12-25', '2026-12-26', '2026-12-27', '2026-12-28', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02', '2027-01-06', '2027-01-07', '2027-01-08'];
const scenes = [undefined, 'visit', 'aurora', 'palm', 'northpole', 'carols', 'fireworks', 'ballDrop', 'banner', 'resolutions'];
let draws = 0;
const broken = new Map();
const seen = new Set(); // what turned up on New Year's, with nothing asked for

for (const date of dates) {
    for (const time of ['day', 'dusk', 'night']) {
        for (const scene of scenes) {
            for (const weather of [undefined, 'clear', 'snow']) {
                for (let i = 0; i < 200; i++) {
                    const visit = drawVisit({ date: new Date(`${date}T12:00`), time, want: { scene, weather } });
                    draws++;
                    if (!fits(visit.scene, new Date(`${date}T12:00`), time) && !broken.has('a scene outside its date or time')) {
                        broken.set('a scene outside its date or time', { date, time, scene, weather, visit });
                    }
                    if (!weather && NEW_YEAR_SCENES.includes(visit.scene) && visit.facts.weather !== 'clear') broken.set('snow falling on a New Year\'s scene', { date, time, visit });
                    if (!scene && !weather && visit.facts.event === 'newyear' && time !== 'day') {
                        seen.add(visit.scene);
                        if (visit.things.includes('countdown') && ['banner', 'resolutions'].includes(visit.scene)) seen.add('countdownElsewhere');
                        if (visit.things.includes('yearGlasses')) seen.add('yearGlasses');
                        else seen.add('noGlasses');
                    }
                    if (!weather && visit.scene === 'carols' && visit.facts.weather !== 'snow') broken.set('no snow falling on the carols', { date, time, visit });
                    for (const [name, happens] of Object.entries(never)) {
                        if (happens(visit) && !broken.has(name)) broken.set(name, { date, time, scene, weather, visit });
                    }
                }
            }
        }
    }
}

// the show has to be able to start: each New Year's scene, and the glasses on and off, turn up by chance
for (const wanted of [...NEW_YEAR_SCENES, 'yearGlasses', 'noGlasses', 'countdownElsewhere']) {
    if (!seen.has(wanted)) broken.set(`${wanted} never turns up on New Year's by chance`, {});
}

// how often each occasion's scenes come up must follow what OCCASION_CHANCE says, which is what the owner tunes
const asked = (date, time) => {
    let hits = { christmas: 0, newyear: 0, everyday: 0 };
    const draws = 4000;
    for (let i = 0; i < draws; i++) hits[SCENES[drawVisit({ date: new Date(`${date}T12:00`), time }).scene].group]++;
    return Object.fromEntries(Object.entries(hits).map(([group, count]) => [group, count / draws]));
};
for (const [date, time] of [['2026-12-30', 'night'], ['2026-12-31', 'dusk'], ['2027-01-01', 'night'], ['2027-01-04', 'night'], ['2027-01-07', 'night'], ['2026-06-15', 'night']]) {
    const got = asked(date, time);
    const day = new Date(`${date}T12:00`);
    // out of season there is nothing to ask for
    if (date === '2026-06-15') {
        if (got.christmas || got.newyear) broken.set(`occasion scenes in June come up (${JSON.stringify(got)})`, got);
        continue;
    }
    const want = { christmas: OCCASION_CHANCE.christmas(day), newyear: OCCASION_CHANCE.newyear(day) };
    const total = want.christmas + want.newyear;
    for (const group of ['christmas', 'newyear']) {
        const expect = want[group] / Math.max(1, total);
        if (Math.abs(got[group] - expect) > 0.04) broken.set(`${group} scenes on ${date} come up ${Math.round(got[group] * 100)}% of the time, not the ${Math.round(expect * 100)}% asked for`, got);
    }
}

for (const [name, example] of broken) console.error(`✗ ${name}:`, JSON.stringify(example));
console.log(`${draws} visits drawn, ${broken.size} rules broken`);
process.exit(broken.size ? 1 : 0);
