"use client";
import * as React from 'react';
import { createPortal } from 'react-dom';

import { Themes } from '@/constants/themes';
import { LightThemeContext } from '@/hooks/ThemeContext';
import Aurora from '../home/sky/Aurora';
import Character, { defaults, Settings, tellCharacter } from '../home/sky/Character';
import { auroraLines } from '../home/sky/auroraLines';
import { auroraSights } from '../home/sky/auroraSights';
import type { ArmMode, EyeMode } from '../home/sky/useGestures';
import styles from './styles.module.scss';

type Slider = { key: 'lines' | 'stay' | 'gap' | 'arrive' | 'back'; label: string; min: number; max: number; step: number; show: (value: number) => string };

const seconds = (value: number) => `${value}s`;

const sliders: Slider[] = [
    { key: 'lines', label: 'Lines per visit', min: 0, max: 15, step: 1, show: (value) => (value ? `${value}` : 'no end') },
    { key: 'stay', label: 'Each line stays', min: 1.5, max: 12, step: 0.5, show: seconds },
    { key: 'gap', label: 'Gap between lines', min: 0, max: 15, step: 0.5, show: seconds },
    { key: 'arrive', label: 'Walks in after', min: 0, max: 20, step: 1, show: seconds },
    { key: 'back', label: 'Comes back after', min: 0, max: 60, step: 5, show: (value) => (value ? `${value}s` : 'never') },
];

export default function Playground() {
    const { theme, toggleTheme } = React.useContext(LightThemeContext);
    const [hero, setHero] = React.useState<Element | null>(null);
    const [active, setActive] = React.useState(true);
    const [settings, setSettings] = React.useState<Settings>(defaults);
    const [open, setOpen] = React.useState(true);

    // put the lights into the homepage's top section, beside the sky
    React.useEffect(() => setHero(document.querySelector('main > section')), []);

    const change = (values: Partial<Settings>) => setSettings((now) => ({ ...now, ...values }));

    return (
        <>
            {hero && createPortal(<>
                <Aurora active={active} />
                <Character on={active && theme !== Themes.LIGHT} lines={auroraLines} sights={auroraSights} settings={settings} />
            </>, hero)}

            <aside className={styles.panel} aria-label="Prototype controls">
                <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide controls' : 'Show controls'}</button>
                {open && <>
                    <div className={styles.row}>
                        <button type="button" onClick={() => setActive(!active)}>{active ? 'Stop the lights' : 'Start the lights'}</button>
                        <button type="button" onClick={toggleTheme}>Theme: {theme}</button>
                    </div>
                    <div className={styles.row}>
                        <button type="button" onClick={() => tellCharacter('come')}>Walk in</button>
                        <button type="button" onClick={() => tellCharacter('say')}>Say something</button>
                        <button type="button" onClick={() => tellCharacter('leave')}>Walk off</button>
                    </div>

                    {sliders.map(({ key, label, min, max, step, show }) => (
                        <label key={key} className={styles.slider}>
                            <span>{label}</span>
                            <input type="range" name={key} min={min} max={max} step={step} value={settings[key]} onChange={(event) => change({ [key]: Number(event.target.value) })} />
                            <output>{show(settings[key])}</output>
                        </label>
                    ))}

                    <label className={styles.check}>
                        <input type="checkbox" checked={settings.shuffle} onChange={(event) => change({ shuffle: event.target.checked })} />
                        Random order ({auroraLines.chat.length} lines)
                    </label>
                    <label className={styles.choice}>
                        <span>Arm</span>
                        <select name="arm" value={settings.arm} onChange={(event) => change({ arm: event.target.value as ArmMode })}>
                            <option value="reach">Reaches for the pointer</option>
                            <option value="point">Points at the pointer</option>
                            <option value="none">Stays put</option>
                        </select>
                    </label>
                    <label className={styles.choice}>
                        <span>Eyes</span>
                        <select name="eyes" value={settings.eyes} onChange={(event) => change({ eyes: event.target.value as EyeMode })}>
                            <option value="screen">Cursor, anywhere</option>
                            <option value="scene">Cursor, in the scene</option>
                            <option value="sights">Things in the scene</option>
                            <option value="none">Follow nothing</option>
                        </select>
                    </label>
                    {settings.eyes === 'sights' && (
                        <div className={styles.sights}>
                            {auroraSights.map(({ id, label }) => (
                                <label key={id} className={styles.check}>
                                    <input type="checkbox" name={id} checked={settings.watch.includes(id)} onChange={(event) => change({ watch: event.target.checked ? [...settings.watch, id] : settings.watch.filter((item) => item !== id) })} />
                                    {label}
                                </label>
                            ))}
                        </div>
                    )}
                </>}
            </aside>
        </>
    );
}
