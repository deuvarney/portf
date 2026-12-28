"use client";
import * as React from 'react';
import dynamic from 'next/dynamic';
import { createPortal } from 'react-dom';

import { Themes } from '@/constants/themes';
import { LightThemeContext } from '@/hooks/ThemeContext';
import { prefersReducedMotion } from '@/utils/browserUtils';
import Character, { defaults, Phase, Settings, tellCharacter } from '../sky/Character';
import type { Hat, Outfit } from '../sky/Figure';
import { auroraLines } from '../sky/auroraLines';
import { auroraSights } from '../sky/auroraSights';
import type { Sight } from '../sky/useGestures';
import { ballLines, bannerLines, greeting, newYearLines, northPoleLines, palmLines, pickResolutions, Resolution, resolutionLines, santaLines, treeLines, visitLines } from './lines';
import { afterMidnight, daysToGo, drawVisit, ItemId, newYearOf, SceneId, Time, Visit, Wanted } from './rules';
import useCarol from './useCarol';
import { BALL_SPOT } from './ballSpot';
import useBallDrop from './useBallDrop';
import useCarollers from './useCarollers';
import useMidnight from './useMidnight';
import carolStyles from './carols.module.scss';
import newYearStyles from './newYear.module.scss';
import styles from './scenes.module.scss';

// each downloads only if this visit needs it
const Aurora = dynamic(() => import('../sky/Aurora'), { ssr: false });
const Snow = dynamic(() => import('./Snow'), { ssr: false });
const SnowGround = dynamic(() => import('./SnowGround'), { ssr: false });
const Village = dynamic(() => import('./Village'), { ssr: false });
const SantaFlight = dynamic(() => import('./SantaFlight'), { ssr: false });
const Tropical = dynamic(() => import('./Tropical'), { ssr: false });
const PalmTree = dynamic(() => import('./PalmTree'), { ssr: false });
const NorthPole = dynamic(() => import('./NorthPole'), { ssr: false });
const Flurry = dynamic(() => import('./Flurry'), { ssr: false });
const Carols = dynamic(() => import('./Carols'), { ssr: false });
const Fireworks = dynamic(() => import('./Fireworks'), { ssr: false });
const BallDrop = dynamic(() => import('./BallDrop'), { ssr: false });
const YearBanner = dynamic(() => import('./YearBanner'), { ssr: false });
const ResolutionBoard = dynamic(() => import('./ResolutionBoard'), { ssr: false });

const EVENT = 'scene:set';
const DRAWN = 'scene:drawn';
const LAST = 'scene:last';

/** Anything left out is drawn by the rules. `outfit` and `hat` are for trying on, and ignore them. */
type Request = Wanted & { date?: Date; outfit?: Outfit; hat?: Hat };
type Plan = Visit & { date: Date; outfit: Outfit; hat: ItemId | null; worn: Hat; run: number; forced: boolean; picked: Resolution[] };

/** Plays a chosen scene now, or draws one as on `date`, for trying them out. */
export const playScene = (request: Request) => window.dispatchEvent(new CustomEvent(EVENT, { detail: request }));

/** Calls back with what has been drawn, each time. */
export function onDrawn(listener: (visit: Visit) => void) {
    const hear = (event: Event) => listener((event as CustomEvent<Visit>).detail);
    window.addEventListener(DRAWN, hear);
    return () => window.removeEventListener(DRAWN, hear);
}

/** Each theme is a time of day. */
export const TIMES: Record<Themes, Time> = { [Themes.LIGHT]: 'day', [Themes.TWILIGHT]: 'dusk', [Themes.DARK]: 'night' };
const OUTFITS: Partial<Record<ItemId, Outfit>> = { jacket: 'jacket', winterCoat: 'winter', santaSuit: 'santa', elfSuit: 'elf', beachShirt: 'beach', partySuit: 'party' };
const HATS: Partial<Record<ItemId, Hat>> = { santaHat: 'santa', elfHat: 'elf', partyHat: 'party' };

const noSights: Sight[] = [];
const treeSights: Sight[] = [{
    id: 'tree',
    label: 'The tree',
    at: () => {
        const box = document.querySelector('[data-bigtree]')?.getBoundingClientRect();
        return box ? { x: box.x + box.width / 2, y: box.y + box.height * 0.35 } : null;
    },
}];
const santaSights: Sight[] = [{
    id: 'santa',
    label: 'Santa',
    urgent: true,
    at: () => {
        const box = document.querySelector('[data-santa]')?.getBoundingClientRect();
        return box && box.right > 0 && box.left < window.innerWidth ? { x: box.x + box.width / 2, y: box.y + box.height / 2 } : null;
    },
}];

const visitSettings: Settings = { ...defaults, lines: 2, arrive: 8, arm: 'point' };
// a visit with Santa passing over is about him
const santaVisit: Settings = { ...visitSettings, lines: 4, stay: 3.5, gap: 1.2, arrive: 4, shuffle: false, eyes: 'sights', watch: ['santa'] };
const sceneSettings: Record<SceneId, Settings> = {
    visit: visitSettings,
    aurora: { ...defaults, lines: 3, arrive: 6 },
    palm: { ...visitSettings, lines: 1, stay: 3, arrive: 4, arm: 'none' },
    northpole: { ...visitSettings, lines: 3, arrive: 4 },
    // comes out to look, goes, and is back again before long
    carols: { ...visitSettings, lines: 2, stay: 4, gap: 2, arrive: 4, back: 20, eyes: 'sights', watch: ['tree'] },
    fireworks: { ...visitSettings, lines: 3, arrive: 5 },
    ballDrop: { ...visitSettings, lines: 3, arrive: 5, arm: 'none' },
    banner: { ...visitSettings, lines: 3, arrive: 4 },
    // says them in order, each as the board gets to it
    resolutions: { ...visitSettings, lines: 4, stay: 4.8, gap: 1.2, arrive: 3, shuffle: false },
};

function draw(date: Date, theme: Themes, want: Wanted): Visit {
    let last: string | null = null;
    try { last = localStorage.getItem(LAST); } catch { /* storage can be blocked */ }
    const visit = drawVisit({ date, time: TIMES[theme], last, still: prefersReducedMotion(), want });
    try { localStorage.setItem(LAST, visit.scene); } catch { /* nothing to do */ }
    return visit;
}

// Draws what this visit gets and puts it on the homepage: what stands on the ground goes into the sky,
// behind the trees; anything to press goes over the top. What may appear is decided in rules.ts
export default function SceneStage({ onReady }: { onReady: () => void }) {
    const { theme } = React.useContext(LightThemeContext);
    const themeRef = React.useRef(theme as Themes);
    themeRef.current = theme as Themes;

    const anchor = React.useRef<HTMLSpanElement>(null);
    const [slot, setSlot] = React.useState<Element | null>(null);
    const [plan, setPlan] = React.useState<Plan | null>(null);
    const [flying, setFlying] = React.useState(false);
    const [speaking, setSpeaking] = React.useState(false); // the character, so others can wait their turn
    const carol = useCarol();
    const { start: sing, stop: hush } = carol;
    const carollers = useCarollers();
    const { stop: quieten } = carollers;
    const [greeted, setGreeted] = React.useState(-1); // the run whose greeting has been said
    // the clock for every scene that has the scoreboard, except the ball drop, which keeps its own
    const counting = !!plan && plan.things.includes('countdown') && plan.scene !== 'ballDrop';
    const midnight = useMidnight(counting ? plan?.date : undefined, plan?.run);
    const drop = useBallDrop(plan?.scene === 'ballDrop' ? { date: plan.date, run: plan.run } : undefined);
    // the scoreboard and the cheering follow whichever of the two is on
    const clock = plan?.scene === 'ballDrop' ? drop.midnight : midnight;
    // before the 31st it counts days instead
    const days = plan && plan.things.includes('countdown') ? daysToGo(plan.date) : 0;
    const [tried, setTried] = React.useState(-1); // the run whose ball button has been pressed, so it stops hinting
    const [spoken, setSpoken] = React.useState(0); // lines the character has got to, greeting and all

    React.useEffect(() => {
        setSlot(anchor.current!.closest('section')!.querySelector('[data-scene-slot]'));
        let run = 0;
        const show = ({ date = new Date(), outfit, hat, ...want }: Request, forced: boolean) => {
            const visit = draw(date, themeRef.current, want);
            setFlying(false);
            hush();
            quieten();
            setGreeted(-1);
            setSpoken(0);
            setPlan({
                ...visit,
                date,
                outfit: outfit || OUTFITS[visit.body]!,
                worn: hat || (visit.hat && HATS[visit.hat]) || 'none',
                run: run++,
                forced,
                picked: visit.scene === 'resolutions' ? pickResolutions(date) : [],
            });
            window.dispatchEvent(new CustomEvent(DRAWN, { detail: visit }));
        };
        show({}, false);

        const play = (event: Event) => show((event as CustomEvent<Request>).detail, true);
        window.addEventListener(EVENT, play);
        return () => window.removeEventListener(EVENT, play);
    }, [hush, quieten]);

    // the sky can stop holding things back once what this visit allows is on the page
    React.useEffect(() => { if (plan && slot) onReady(); }, [plan, slot, onReady]);

    // Santa keeps to dusk and night, whatever the theme is changed to
    const santaDue = !!plan?.things.includes('santaFlight') && theme !== Themes.LIGHT;
    React.useEffect(() => { if (!santaDue) setFlying(false); }, [santaDue]);

    // by the tree he goes by whenever he likes: soon after the scene starts, then every so often
    const passed = React.useRef(-1);
    const circling = plan?.scene === 'carols' && santaDue ? plan.run : -1;
    React.useEffect(() => {
        if (circling < 0 || flying) return;
        const seconds = passed.current === circling ? 20 + Math.random() * 30 : 4 + Math.random() * 10;
        const timer = setTimeout(() => {
            passed.current = circling;
            setFlying(true);
        }, seconds * 1000);
        return () => clearTimeout(timer);
    }, [circling, flying]);

    // the scene starts once the character is there to see it
    const started = React.useRef(-1);
    const waiting = React.useRef<ReturnType<typeof setTimeout>>();
    const onPhase = React.useCallback((phase: Phase) => {
        setSpeaking(phase === 'talk' || phase === 'bye');
        if (phase === 'talk') setSpoken((count) => count + 1);
        if (!plan) return;
        if (phase === 'walkOut' || phase === 'away') {
            clearTimeout(waiting.current);
            if (phase === 'walkOut') {
                hush();
                // coming back to the tree, there's no need to say it again
                if (plan.scene === 'carols') setGreeted(plan.run);
            }
        }
        if (phase !== 'talk' || started.current === plan.run) return;
        started.current = plan.run;
        if (santaDue && plan.scene !== 'carols') setFlying(true);
        if (plan.scene === 'palm') {
            // after the Christmas line, if there is one, and the line that sets the tune up
            const { stay, gap } = sceneSettings.palm;
            const wait = greeting(plan.date) ? (stay + gap) * 1000 + 2500 : 2500;
            waiting.current = setTimeout(() => sing(false, () => tellCharacter('leave')), wait);
        }
    }, [plan, santaDue, sing, hush]);
    React.useEffect(() => () => clearTimeout(waiting.current), []);

    const scene = plan?.scene;
    const picked = plan?.picked;
    const date = plan?.date;
    const year = date ? String(newYearOf(date)) : '';
    const place = plan?.facts.place;
    const snowing = plan?.facts.weather === 'snow';
    const festive = !!plan && plan.facts.occasion !== 'none';
    const santaStory = scene === 'visit' && santaDue;
    // somewhere other than the hills, which the character stands further along
    const away = !!place && place !== 'hills';
    // a snowman on the hill takes the spot by the tree, so the character stands further along
    const company = !!plan?.things.some((thing) => thing === 'snowman' || thing === 'flurry');

    const lines = React.useMemo(() => {
        if (scene === 'aurora') return auroraLines;
        if (scene === 'palm') return palmLines;
        if (scene === 'northpole') return northPoleLines;
        if (scene === 'carols') return treeLines;
        if (scene === 'fireworks') return newYearLines;
        if (scene === 'ballDrop') return ballLines;
        if (scene === 'banner') return bannerLines;
        if (scene === 'resolutions' && picked && date) return resolutionLines(date, picked);
        if (santaStory) return santaLines;
        return visitLines(theme as Themes, festive, snowing);
    }, [scene, theme, festive, snowing, santaStory, picked, date]);

    let settings = santaStory ? santaVisit : scene ? sceneSettings[scene] : visitSettings;
    if (plan?.forced) settings = { ...settings, arrive: 1 };
    // while he's overhead, nothing else gets looked at
    if (flying) settings = { ...settings, eyes: 'sights', watch: ['santa'] };

    return (
        <>
            <span ref={anchor} hidden />
            {plan && slot && createPortal(
                <React.Fragment key={plan.run}>
                    {/* the sky's styles look for these */}
                    {!plan.things.includes('owlTrees') && <i hidden data-no-trees />}
                    {!plan.things.includes('birds') && <i hidden data-no-birds />}
                    {!plan.things.includes('sunGlare') && <i hidden data-no-glare />}
                    {plan.things.includes('aurora') && <Aurora active={theme === Themes.DARK} />}
                    {place === 'beach' && <Tropical things={plan.things} />}
                    {place === 'northpole' && <NorthPole things={plan.things} />}
                    {place === 'hills' && plan.facts.ground === 'snow' && <SnowGround hills />}
                    {snowing && <Snow />}
                    {flying && <SantaFlight onDone={() => setFlying(false)} />}
                    {place === 'hills' && <Village things={plan.things} snowmanAt={scene === 'carols' ? '9%' : undefined} />}
                    {scene === 'carols' && <Carols things={plan.things} note={carollers.note} />}
                    {/* nothing to see by day. Reduced motion gets a still picture of it */}
                    {plan.things.includes('fireworks') && theme !== Themes.LIGHT && <Fireworks show={midnight.show} year={year} still={prefersReducedMotion()} />}
                    {scene === 'ballDrop' && theme !== Themes.LIGHT && !prefersReducedMotion() && <Fireworks show={drop.midnight.show} year={year} around={BALL_SPOT} />}
                    {scene === 'ballDrop' && <BallDrop year={year} progress={drop.progress} ms={drop.ms} lit={drop.progress >= 1} confetti={drop.midnight.show === 'finale'} />}
                    {scene === 'banner' && <YearBanner year={year} />}
                    {scene === 'resolutions' && <ResolutionBoard year={year} items={plan.picked} shown={Math.max(0, spoken - 1)} after={afterMidnight(plan.date)} />}
                    {plan.things.includes('flurry') && <Flurry left={away || scene === 'carols' ? '9%' : '22%'} quiet={speaking || !!carol.line} />}
                    {plan.things.includes('palm') && <PalmTree lit={carol.lit} />}
                    <Character
                        on={scene !== 'aurora' || theme !== Themes.LIGHT}
                        lines={lines}
                        sights={flying || santaStory ? santaSights : scene === 'aurora' ? auroraSights : scene === 'carols' ? treeSights : noSights}
                        settings={settings}
                        outfit={plan.outfit}
                        hat={plan.worn}
                        year={plan.things.includes('yearGlasses') ? year : undefined}
                        spot={scene === 'carols' ? 'calc(50% - 150px)' : away ? 'calc(50% - 90px)' : company ? '34%' : '25%'}
                        side={away || scene === 'carols' ? 'left' : 'right'}
                        walkMs={away || scene === 'carols' ? 4500 : 3200}
                        say={carol.line || (clock.cheer ? 'Happy New Year!' : '')}
                        greeting={greeted === plan.run ? '' : greeting(plan.date)}
                        onPhase={onPhase}
                    />
                </React.Fragment>,
                slot,
            )}
            {plan && plan.things.includes('countdown') && !clock.label && days > 0 && (
                <div className={newYearStyles.countdown} role="timer" aria-label="Days until the New Year">
                    <span>{days} {days === 1 ? 'day' : 'days'}</span>
                    <small>to the New Year</small>
                </div>
            )}
            {plan && plan.things.includes('countdown') && clock.label && (
                // a scoreboard that counts down by the visitor's clock: not a button, and read out once, not every second
                <div className={`${newYearStyles.countdown} ${clock.label.big ? newYearStyles.big : ''}`} role="timer" aria-label="Time until the New Year">
                    <span key={clock.label.text}>{clock.label.text}</span>
                    {!clock.label.big && <small>to the New Year</small>}
                </div>
            )}
            {plan && scene === 'ballDrop' && (
                // the tune, and the ball dropping along with it. Browsers only make sound when asked
                <button
                    type="button"
                    className={`${styles.listen} ${tried === plan.run ? '' : styles.invite}`}
                    onClick={() => {
                        setTried(plan.run);
                        drop.toggle();
                    }}
                    aria-label={drop.playing ? 'Stop the music' : undefined}
                >
                    ♪ {drop.playing ? drop.words || '…' : 'Bring in the New Year'}
                </button>
            )}
            {plan && scene === 'palm' && (
                // browsers only make sound when asked, and so should we
                <button type="button" className={styles.listen} onClick={() => {
                    // asked for now, so it isn't started over when the character arrives
                    started.current = plan.run;
                    clearTimeout(waiting.current);
                    sing(true, () => tellCharacter('leave'));
                }}>
                    ♪ Hear the tune
                </button>
            )}
            {plan && scene === 'carols' && plan.things.includes('carollers') && (
                // while they sing, it reads what they're singing
                <button type="button" className={carolStyles.listen} onClick={carollers.singing ? carollers.stop : carollers.start} aria-label={carollers.singing ? 'Stop the carollers' : undefined}>
                    ♪ {carollers.singing ? carollers.words || '…' : carollers.sung ? 'Listen to another' : 'Listen'}
                </button>
            )}
        </>
    );
}
