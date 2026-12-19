import { RefObject, useEffect, useLayoutEffect, useState } from 'react';

import { prefersReducedMotion } from '@/utils/browserUtils';
import styles from './sky.module.scss';

// how long the sun and moon take between themes, and to come in as the page loads, which is slower
// so they settle gently. The sunset's light waits until they get there
export const TRAVEL = 1500;
const ARRIVAL = 2500;

// Runs once the browser has nothing more urgent to do. Safari has no requestIdleCallback,
// so there it waits for the first frame and then a moment longer
export function whenIdle(run: () => void) {
    if (window.requestIdleCallback) {
        const idle = window.requestIdleCallback(run, { timeout: 2000 });
        return () => window.cancelIdleCallback(idle);
    }
    let timer = 0;
    const frame = requestAnimationFrame(() => { timer = window.setTimeout(run, 200); });
    return () => {
        cancelAnimationFrame(frame);
        clearTimeout(timer);
    };
}

// how long the sky will wait for a scene before coming in without it
const SCENE_WAIT = 4000;

// A scene, where one is coming, brings its own horizon and decides what the sky may show, so the sun and
// moon wait for it to be drawn (SceneLoader marks the wait). Returns how to stop waiting
function whenSceneDrawn(sky: HTMLElement, run: () => void) {
    const section = sky.parentElement!;
    const pending = () => section.querySelector('[data-scene-pending]');
    if (!pending()) {
        run();
        return () => {};
    }
    const watcher = new MutationObserver(() => { if (!pending()) done(); });
    const timer = window.setTimeout(() => done(), SCENE_WAIT);
    const stop = () => {
        watcher.disconnect();
        clearTimeout(timer);
    };
    function done() {
        stop();
        run();
    }
    watcher.observe(section, { childList: true });
    return stop;
}

// Plays once, as the sky appears. Returns how to stop it
function arrive(sky: HTMLElement) {
    // holds the sunset's light back until the sun is there to cast it, whatever the theme does meanwhile.
    // Set first, so it is in place before any of the new elements is styled
    sky.dataset.arriving = '';
    const landed = window.setTimeout(() => { delete sky.dataset.arriving; }, ARRIVAL);

    const all = (name: string) => Array.from(sky.querySelectorAll<HTMLElement>(`.${name}`));
    const twilight = document.body.classList.contains('app-theme-twilight');
    const afterwards = { duration: 900, delay: ARRIVAL, fill: 'backwards' as const };

    // Both come in from the right: the setting sun on its way down, otherwise the sun or moon rising.
    // The journey is an offset from the theme's own position, so switching theme on the way only bends
    // it. Across and up or down run separately, each with its own easing, which makes one smooth curve
    const fromTop = twilight ? 180 : 320;
    const across = twilight ? 'cubic-bezier(0.45, 0.15, 0.35, 1)' : 'cubic-bezier(0.3, 0.3, 0.3, 1)';
    const upOrDown = twilight ? 'cubic-bezier(0.35, 0.35, 0.4, 1)' : 'cubic-bezier(0.2, 0.6, 0.35, 1)';
    // only the one in this theme's sky: the other stays below the horizon
    const dark = document.body.classList.contains('app-theme-dark');
    all(dark ? styles.moon : styles.sun).forEach((body) => {
        const { left, top } = getComputedStyle(body);
        // starting just out of sight past the right edge
        const x = sky.clientWidth + 110 - parseFloat(left);
        const y = fromTop - parseFloat(top);
        body.animate([{ translate: `${x}px 0px` }, { translate: '0px 0px' }], { duration: ARRIVAL, easing: across });
        body.animate([{ translate: `0px ${y}px` }, { translate: '0px 0px' }], { duration: ARRIVAL, easing: upOrDown, composite: 'add' });
    });
    // the sunset's halo starts swelling on arrival too
    if (twilight) sky.style.setProperty('--halo-wait', `${ARRIVAL}ms`);

    const scenery = [styles.stars, styles.comets, styles.clouds, styles.duskClouds, styles.birds, styles.migration, styles.trees];
    scenery.flatMap(all).forEach((layer) => layer.animate([{ opacity: 0 }, {}], { duration: 900 }));
    all(styles.trees).flatMap((layer) => Array.from(layer.children))
        .forEach((tree) => tree.animate([{ translate: '0 100%' }, {}], { duration: 900, easing: 'ease-out' }));

    if (twilight) {
        all(styles.sun).forEach((sun) => sun.animate([{ filter: 'drop-shadow(0 0 8px rgba(255, 180, 60, 0.6))' }, {}], afterwards));
    }

    return () => clearTimeout(landed);
}

// Holds the sky back until the browser is idle and any scene is drawn, then brings it in. Returns whether
// to draw it yet
export default function useArrival(sky: RefObject<HTMLElement>) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        let stop = () => {};
        const cancel = whenIdle(() => { stop = whenSceneDrawn(sky.current!, () => setMounted(true)); });
        return () => {
            cancel();
            stop();
        };
    }, [sky]);

    // before the first paint of the new elements, so nothing flashes up in its final place
    useLayoutEffect(() => {
        if (mounted && sky.current && !prefersReducedMotion()) return arrive(sky.current);
    }, [mounted, sky]);

    return mounted;
}
