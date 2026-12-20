// Draws thousands of visits and fails if any of them puts together things that don't go.
// Run with: yarn check:scenes
import { drawVisit, fits } from '../src/app/home/scenes/rules.ts';

const never = {
    'northern lights at Christmas, or anywhere but their own scene': ({ scene, facts, things }) => things.includes('aurora') && (scene !== 'aurora' || facts.occasion !== 'none'),
    'owl trees away from the hills, or by the Christmas tree': ({ scene, facts, things }) => things.includes('owlTrees') !== (facts.place === 'hills' && scene !== 'carols'),
    'beach ball away from the beach': ({ facts, things }) => things.includes('beachBall') && facts.place !== 'beach',
    'birds flying in the snow': ({ facts, things }) => things.includes('birds') && facts.weather !== 'clear',
    'snow on the beach': ({ facts }) => facts.place === 'beach' && facts.weather === 'snow',
    'North Pole things without snow on the ground': ({ facts, things }) => facts.ground !== 'snow' && ['snowman', 'flurry', 'cabin', 'sign', 'canes'].some((id) => things.includes(id)),
    'beach clothes in the cold': ({ facts, body }) => body === 'beachShirt' && facts.place !== 'beach',
    'winter clothes on the beach': ({ facts, body }) => facts.place === 'beach' && body !== 'beachShirt',
    'holiday things outside the holidays': ({ facts, hat, things }) => facts.occasion === 'none' && (hat || things.includes('cabin') || things.includes('canes')),
    'Santa by day': ({ facts, things }) => things.includes('santaFlight') && facts.time === 'day',
    'Santa after Christmas Day': ({ facts, things }) => things.includes('santaFlight') && facts.occasion !== 'christmas',
    'dressed as Santa while he flies by': ({ body, things }) => body === 'santaSuit' && things.includes('santaFlight'),
    'the North Pole anywhere else': ({ facts, things }) => facts.place !== 'northpole' && (things.includes('workshop') || things.includes('reindeer')),
    'Flurry in the warm or out of season': ({ facts, things }) => things.includes('flurry') && (facts.climate !== 'cold' || facts.occasion === 'none'),
    'two snowmen at once': ({ things }) => things.includes('flurry') && things.includes('snowman'),
    'a palm off the beach': ({ facts, things }) => things.includes('palm') !== (facts.place === 'beach'),
    'the big tree or carollers outside their scene': ({ scene, things }) => ['bigTree', 'carollers'].some((id) => things.includes(id) !== (scene === 'carols')),
    'carols without snow on the ground or presents': ({ scene, facts, things }) => scene === 'carols' && (facts.ground !== 'snow' || !things.includes('presents')),
    'sun glare over Christmas': ({ facts, things }) => things.includes('sunGlare') !== (facts.occasion === 'none'),
    'birds at the Christmas tree': ({ scene, things }) => scene === 'carols' && things.includes('birds'),
    'something standing where the big tree is': ({ things }) => things.includes('bigTree') && ['cabin', 'sign', 'canes'].some((id) => things.includes(id)),
};

const dates = ['2026-06-15', '2026-11-30', '2026-12-01', '2026-12-19', '2026-12-24', '2026-12-25', '2026-12-26', '2027-01-06', '2027-01-07'];
const scenes = [undefined, 'visit', 'aurora', 'palm', 'northpole', 'carols'];
let draws = 0;
const broken = new Map();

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
                    if (!weather && visit.scene === 'carols' && visit.facts.weather !== 'snow') broken.set('no snow falling on the carols', { date, time, visit });
                    for (const [name, happens] of Object.entries(never)) {
                        if (happens(visit) && !broken.has(name)) broken.set(name, { date, time, scene, weather, visit });
                    }
                }
            }
        }
    }
}

for (const [name, example] of broken) console.error(`✗ ${name}:`, JSON.stringify(example));
console.log(`${draws} visits drawn, ${broken.size} rules broken`);
process.exit(broken.size ? 1 : 0);
