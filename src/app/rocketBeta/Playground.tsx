"use client";
import * as React from 'react';
import { createPortal } from 'react-dom';

import { LightThemeContext } from '@/hooks/ThemeContext';
import Rocket, { launchRocket } from '../home/sky/Rocket';
import styles from './styles.module.scss';

export default function Playground() {
    const { theme, toggleTheme } = React.useContext(LightThemeContext);
    const [hero, setHero] = React.useState<Element | null>(null);

    // put the rocket into the homepage's top section, beside the sky
    React.useEffect(() => setHero(document.querySelector('main > section')), []);

    return (
        <>
            {hero && createPortal(<Rocket />, hero)}
            <aside className={styles.panel} aria-label="Prototype controls">
                <button type="button" onClick={() => launchRocket('catch')}>Launch and catch</button>
                <button type="button" onClick={() => launchRocket('miss')}>Launch and miss</button>
                <button type="button" onClick={toggleTheme}>Theme: {theme}</button>
            </aside>
        </>
    );
}
