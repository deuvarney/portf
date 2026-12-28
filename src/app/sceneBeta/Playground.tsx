"use client";
import * as React from 'react';

import { Themes } from '@/constants/themes';
import { LightThemeContext } from '@/hooks/ThemeContext';
import { onDrawn, playScene, TIMES } from '../home/scenes/SceneStage';
import { fits, Group, GROUPS, SCENES, SceneId, Visit, Weather } from '../home/scenes/rules';
import type { Hat, Outfit } from '../home/sky/Figure';
import styles from '../auroraBeta/styles.module.scss';

const OUTFITS: Record<Outfit, string> = { jacket: 'Jacket', winter: 'Coat and scarf', santa: 'Santa suit', elf: 'Elf suit', beach: 'Holiday shirt', party: 'Party suit' };
const HATS: Record<Hat, string> = { none: 'No hat', santa: 'Santa hat', elf: 'Elf hat', party: 'Party hat' };
const WEATHER: Record<Weather, string> = { clear: 'Clear', snow: 'Snow' };
// a date that suits each occasion, to start from when the one set suits none of its scenes
const START: Record<Group, string> = { everyday: '2026-06-15', christmas: '2026-12-20', newyear: '2026-12-31' };
const TURNS_UP = { yes: 'Yes', no: 'No' };
type TurnsUp = keyof typeof TURNS_UP;
const asked = (choice: TurnsUp | '') => (choice ? choice === 'yes' : undefined);

function Choice<T extends string>({ label, name, any, options, value, onChange }: {
    label: string; name: string; any: string; options: Record<T, string>; value: T | ''; onChange: (value: T | '') => void;
}) {
    return (
        <label className={styles.choice}>
            <span>{label}</span>
            <select name={name} value={value} onChange={(event) => onChange(event.target.value as T | '')}>
                <option value="">{any}</option>
                {(Object.keys(options) as T[]).map((key) => <option key={key} value={key}>{options[key]}</option>)}
            </select>
        </label>
    );
}

export default function Playground() {
    const { theme, toggleTheme } = React.useContext(LightThemeContext);
    const [open, setOpen] = React.useState(true);
    const [outfit, setOutfit] = React.useState<Outfit | ''>('');
    const [hat, setHat] = React.useState<Hat | ''>('');
    const [weather, setWeather] = React.useState<Weather | ''>('');
    const [date, setDate] = React.useState('');
    const [group, setGroup] = React.useState<Group | ''>('');
    const [time, setTime] = React.useState('');
    const [santa, setSanta] = React.useState<TurnsUp | ''>('');
    const [flurry, setFlurry] = React.useState<TurnsUp | ''>('');
    const [glasses, setGlasses] = React.useState<TurnsUp | ''>('');
    const [countdown, setCountdown] = React.useState<TurnsUp | ''>('');
    const [drawn, setDrawn] = React.useState<Visit | null>(null);

    React.useEffect(() => onDrawn(setDrawn), []);

    // a date alone is noon; with a time, the countdown to midnight can be tried from just before it
    const on = () => (date ? new Date(`${date}T${time || '12:00'}`) : new Date());
    const ids = (Object.keys(SCENES) as SceneId[]).filter((id) => !group || SCENES[id].group === group);
    const off = ids.filter((id) => !fits(id, on(), TIMES[theme as Themes]));

    // choosing an occasion also moves the date to one it happens on, unless the date already suits it
    const choose = (next: Group | '') => {
        setGroup(next);
        if (!next) return;
        const here = (Object.keys(SCENES) as SceneId[]).filter((id) => SCENES[id].group === next);
        if (!here.some((id) => fits(id, on(), TIMES[theme as Themes]))) setDate(START[next]);
    };

    const play = (scene?: SceneId) => playScene({
        scene,
        with: { santaFlight: asked(santa), flurry: asked(flurry), yearGlasses: asked(glasses), countdown: asked(countdown) },
        weather: weather || undefined,
        outfit: outfit || undefined,
        hat: hat || undefined,
        date: on(),
    });

    return (
        <aside className={styles.panel} aria-label="Scene preview controls">
            <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide controls' : 'Show controls'}</button>
            {open && <>
                <Choice label="Occasion" name="occasion" any="All of them" options={GROUPS} value={group} onChange={choose} />
                <div className={styles.row}>
                    {ids.map((scene) => (
                        <button key={scene} type="button" disabled={off.includes(scene)} onClick={() => play(scene)}>{SCENES[scene].label}</button>
                    ))}
                </div>
                {off.length > 0 && <p>Not on this date or theme: {off.map((id) => `${SCENES[id].label} (${SCENES[id].when})`).join('; ')}.</p>}
                <Choice label="Weather" name="weather" any="By the rules" options={WEATHER} value={weather} onChange={setWeather} />
                <Choice label="Clothes" name="outfit" any="By the rules" options={OUTFITS} value={outfit} onChange={setOutfit} />
                <Choice label="Hat" name="hat" any="By the rules" options={HATS} value={hat} onChange={setHat} />
                <label className={styles.choice}>
                    <span>Pretend it is</span>
                    <input type="date" name="date" value={date} onChange={(event) => setDate(event.target.value)} />
                </label>
                <label className={styles.choice}>
                    <span>At</span>
                    <input type="time" step="1" name="time" value={time} onChange={(event) => setTime(event.target.value)} />
                </label>
                <Choice label="Santa flies by" name="santa" any="By chance" options={TURNS_UP} value={santa} onChange={setSanta} />
                <Choice label="Flurry" name="flurry" any="By chance" options={TURNS_UP} value={flurry} onChange={setFlurry} />
                <Choice label="Countdown" name="countdown" any="By chance" options={TURNS_UP} value={countdown} onChange={setCountdown} />
                <Choice label="Year glasses" name="glasses" any="By chance" options={TURNS_UP} value={glasses} onChange={setGlasses} />
                <div className={styles.row}>
                    <button type="button" onClick={() => play()}>Surprise me</button>
                    <button type="button" onClick={toggleTheme}>Theme: {theme}</button>
                </div>
                {drawn && (
                    <p data-drawn>
                        {Object.values(drawn.facts).join(' · ')}
                        <br />
                        {[drawn.body, drawn.hat, ...drawn.things].filter(Boolean).join(', ')}
                    </p>
                )}
            </>}
        </aside>
    );
}
