'use client';

import { CSSProperties, useContext, useEffect, useRef } from 'react';

import { Themes } from '@/constants/themes';
import { LightThemeContext } from '@/hooks/ThemeContext';
import { prefersReducedMotion } from '@/utils/browserUtils';
import Bird from './Bird';
import Cloud, { CloudShading } from './Cloud';
import DuskClouds from './DuskClouds';
import Moon from './Moon';
import { OwlTree } from './Owls';
import Sun from './Sun';
import useArrival, { TRAVEL } from './useArrival';
import styles from './sky.module.scss';

// x and y are percentages of the sky. Each cloud and bird starts at x, which is also where it
// stays when motion is reduced
const clouds = [
    { x: 6, y: 6, size: 170, time: 110 },
    { x: 38, y: 68, size: 120, time: 150 },
    { x: 66, y: 3, size: 230, time: 95 },
    { x: 86, y: 46, size: 150, time: 130 },
];

const looseBirds = [
    { x: 34, y: 13, size: 52, time: 34 },
    { x: 29, y: 18, size: 38, time: 34 },
    { x: 72, y: 23, size: 44, time: 46 },
];

// places in the V, leader first
const flock = [
    [180, 46], [152, 32], [150, 61], [123, 19], [120, 75], [94, 7], [89, 88],
];

// spreads the stars evenly without random numbers, which would differ between server and browser
const stars = Array.from({ length: 70 }, (_, i) => ({
    x: ((i + 1) * 61.8034) % 100,
    y: ((i + 1) * 38.7137) % 78,
    size: 1.5 + (i % 7 === 0 ? 2 : i % 3 === 0 ? 1 : 0),
    delay: (i % 11) * 0.45,
}));

const comets = [
    { x: 4, y: 8, time: 9, delay: 0.8 },
    { x: 46, y: 2, time: 13, delay: 5 },
    { x: 68, y: 30, time: 17, delay: 10 },
];

const farCrest = 'M0 62 C120 34 250 40 380 66 C500 90 620 70 750 68 C880 66 930 82 1060 60 C1200 36 1320 46 1440 70';

// lens reflections: how far across the sky each one gets, its size and its shape
const reflections = [
    { far: 0.12, size: 34, shape: styles.glint },
    { far: 0.22, size: 18, shape: styles.hexagon },
    { far: 0.36, size: 74, shape: styles.ring },
    { far: 0.5, size: 24, shape: styles.glint },
    { far: 0.68, size: 50, shape: styles.hexagon },
    { far: 0.94, size: 108, shape: styles.ring },
];

const vars = (values: Record<string, string | number>) => values as CSSProperties;

// The homepage sky. Each theme is a time of day, and everything here follows the theme class on body
export default function Sky() {
    const { theme } = useContext(LightThemeContext);
    const sky = useRef<HTMLDivElement>(null);
    const mounted = useArrival(sky);

    // the farther away something is, the more it lags behind the scroll
    useEffect(() => {
        if (prefersReducedMotion()) return;
        let frame = 0;
        const update = () => {
            frame = 0;
            sky.current?.style.setProperty('--scroll', `${Math.min(window.scrollY, 900)}px`);
        };
        const onScroll = () => { frame = frame || requestAnimationFrame(update); };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <div ref={sky} className={styles.sky} style={vars({ '--travel': `${TRAVEL}ms` })} aria-hidden="true">
            {mounted && <>
                <div className={styles.stars}>
                    {stars.map((star, i) => (
                        <i key={i} style={{ left: `${star.x}%`, top: `${star.y}%`, width: star.size, height: star.size, animationDelay: `${-star.delay}s` }} />
                    ))}
                </div>

                <div className={styles.comets}>
                    {comets.map((comet, i) => (
                        <span key={i} style={{ left: `${comet.x}%`, top: `${comet.y}%` }}>
                            <i style={{ animationDuration: `${comet.time}s`, animationDelay: `${comet.delay}s` }} />
                        </span>
                    ))}
                </div>

                {/* the light of the sunset: along the horizon, a pulsing glow and beams fanning from the sun */}
                <div className={styles.dusk} />
                <div className={styles.blaze}><i /></div>
                <div className={styles.sunbeams}><i /></div>

                <div className={styles.heavens}>
                    <div className={styles.sun}>
                        <i className={styles.longBeams} />
                        <i className={styles.shortBeams} />
                        <Sun />
                    </div>
                    <div className={styles.moon}>
                        <Moon active={theme === Themes.DARK} />
                    </div>
                </div>

                <div className={styles.clouds}>
                    <CloudShading />
                    {clouds.map((cloud, i) => (
                        <Cloud
                            key={i}
                            style={vars({ '--x': cloud.x, '--y': cloud.y, '--w': `${cloud.size}px`, '--time': `${cloud.time}s`, '--delay': `${-cloud.x / 100 * cloud.time}s` })}
                        />
                    ))}
                </div>

                <DuskClouds />

                <div className={styles.flare}>
                {reflections.map((ghost) => (
                    <i key={ghost.far} className={ghost.shape} style={vars({ '--far': ghost.far, '--size': `${ghost.size}px` })} />
                ))}
            </div>

            <div className={styles.birds}>
                    {looseBirds.map((bird, i) => (
                        <span
                            key={i}
                            className={styles.flier}
                            style={{ ...vars({ '--x': bird.x }), top: `${bird.y}%`, width: bird.size, animationDuration: `${bird.time}s`, animationDelay: `${-bird.x / 100 * bird.time}s` }}
                        >
                            <Bird delay={i * 0.3} />
                        </span>
                    ))}
                </div>

                <div className={styles.migration}>
                    <div className={styles.flock} style={{ ...vars({ '--x': 22 }), animationDelay: '-9s' }}>
                        {flock.map(([x, y], i) => (
                            <span key={i} style={{ left: x, top: y }}>
                                <Bird delay={(i % 4) * 0.22} />
                            </span>
                        ))}
                    </div>
                </div>
            </>}

            <svg className={styles.farHills} viewBox="0 0 1440 140" preserveAspectRatio="none">
                {/* the sunset catching the crest */}
                <linearGradient id="sky-rim" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0.3" stopColor="#ff5a4e" stopOpacity="0" />
                    <stop offset="0.6" stopColor="#ff5a4e" stopOpacity="0.55" />
                    <stop offset="0.78" stopColor="#ff8a5c" />
                    <stop offset="1" stopColor="#ff5a4e" stopOpacity="0.45" />
                </linearGradient>
                <path d={`${farCrest} L1440 140 L0 140 Z`} />
                {mounted && <path className={styles.rim} d={farCrest} />}
            </svg>
            <svg className={styles.nearHills} viewBox="0 0 1440 140" preserveAspectRatio="none">
                <path d="M0 104 C160 84 300 118 470 108 C620 98 690 96 800 104 C960 116 1100 86 1240 100 C1330 109 1390 104 1440 98 L1440 140 L0 140 Z" />
            </svg>

            {/* where scenes put what stands on the hill, so it goes behind the trees */}
            <div className={styles.scene} data-scene-slot />

            {mounted && (
                <div className={styles.trees}>
                    <OwlTree className={styles.leftTree} />
                    <OwlTree className={styles.rightTree} second />
                </div>
            )}
        </div>
    );
}
