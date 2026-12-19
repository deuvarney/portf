"use client";
import * as React from 'react';

import { Themes } from '@/constants/themes';
import { LightThemeContext } from '@/hooks/ThemeContext';
import { prefersReducedMotion } from '@/utils/browserUtils';
import styles from './aurora.module.scss';

// how strongly the lights show in each time of day: none by day, a first hint at twilight
const strength: Record<string, number> = { [Themes.LIGHT]: 0, [Themes.TWILIGHT]: 0.6, [Themes.DARK]: 1 };

const DETAIL = 3; // screen pixels to one drawn pixel. Stretching it back up is what makes it soft
const FRAME_MS = 33;
const FADE_MS = 3500;
const STILL = 12; // the moment shown when motion is reduced

// height and where the lower edge hangs are shares of the sky; a ray is brightest near its foot
const curtains = [
    { base: 0.52, height: 0.48, sway: 0.09, speed: 0.22, alpha: 0.75, seed: 0, colors: ['120, 255, 170', '40, 220, 190', '110, 90, 255'] },
    { base: 0.38, height: 0.36, sway: 0.07, speed: -0.16, alpha: 0.55, seed: 2.4, colors: ['80, 230, 255', '80, 140, 255', '150, 80, 230'] },
    { base: 0.60, height: 0.24, sway: 0.05, speed: 0.3, alpha: 0.35, seed: 4.7, colors: ['190, 255, 200', '255, 110, 200', '140, 70, 220'] },
];

// one ray, to be stretched to any height
function ray([foot, middle, top]: string[]) {
    const sprite = document.createElement('canvas');
    sprite.width = 1;
    sprite.height = 128;
    const pen = sprite.getContext('2d')!;
    const fill = pen.createLinearGradient(0, 128, 0, 0);
    fill.addColorStop(0, `rgba(${foot}, 0)`);
    fill.addColorStop(0.11, `rgba(${foot}, 0.95)`);
    fill.addColorStop(0.34, `rgba(${middle}, 0.45)`);
    fill.addColorStop(0.65, `rgba(${top}, 0.18)`);
    fill.addColorStop(1, `rgba(${top}, 0)`);
    pen.fillStyle = fill;
    pen.fillRect(0, 0, 1, 128);
    return sprite;
}

// Curtains of light over the hills. They brighten and reach higher where the pointer is
export default function Aurora({ active }: { active: boolean }) {
    const { theme } = React.useContext(LightThemeContext);
    const ref = React.useRef<HTMLCanvasElement>(null);
    const target = React.useRef(0);
    const wake = React.useRef(() => {});
    target.current = active ? strength[theme] ?? 0 : 0;

    React.useEffect(() => {
        const canvas = ref.current!;
        const pen = canvas.getContext('2d')!;
        const sprites = curtains.map((curtain) => ray(curtain.colors));
        const still = prefersReducedMotion();
        const pointer = { x: 0, over: false, glow: 0 };
        let level = 0;
        let frame = 0;
        let last = 0;
        let seen = true;

        const draw = (seconds: number) => {
            const { width, height } = canvas;
            const sky = Math.min(height, 720 / DETAIL); // stays up high where the section is tall
            pen.clearRect(0, 0, width, height);
            pen.globalCompositeOperation = 'lighter';
            curtains.forEach((curtain, i) => {
                const time = seconds * curtain.speed + curtain.seed;
                for (let x = 0; x < width; x++) {
                    const u = (x * DETAIL) / 100; // hundreds of pixels across the screen
                    const near = pointer.glow * Math.exp(-(((x - pointer.x) / (110 / DETAIL)) ** 2));
                    const foot = sky * (curtain.base
                        + curtain.sway * Math.sin(u * 0.55 + time)
                        + curtain.sway * 0.5 * Math.sin(u * 1.7 - time * 1.6));
                    // folds where the curtain is thick or thin, then single rays, broad ones and fine
                    const fold = 0.55 + 0.3 * Math.sin(u * 0.9 - time * 1.3) + 0.25 * Math.sin(u * 2.3 + time * 0.7);
                    const stripe = 0.62 + 0.3 * Math.sin(u * 9 + 2.5 * Math.sin(u * 2.1 + time * 2))
                        + 0.2 * Math.sin(u * 23 - time * 5 + 2 * Math.sin(u * 5));
                    // a strong ray also stands taller, which leaves the tops ragged
                    const reach = sky * curtain.height
                        * (0.45 + 0.6 * stripe + 0.2 * Math.sin(u * 1.2 + time * 2.1) + 0.5 * near);
                    pen.globalAlpha = Math.max(0, Math.min(1, level * curtain.alpha * fold * stripe * (1 + near)));
                    pen.drawImage(sprites[i], x, foot - reach, 1, reach);
                }
            });
        };

        const step = (now: number) => {
            frame = 0;
            const passed = now - last;
            if (passed >= FRAME_MS) {
                last = now;
                const change = Math.min(passed, 100) / FADE_MS;
                level = level < target.current ? Math.min(target.current, level + change) : Math.max(target.current, level - change);
                pointer.glow += ((pointer.over ? 1 : 0) - pointer.glow) * 0.08;
                draw(now / 1000);
            }
            // rests once it has faded away, or is scrolled out of sight
            if (seen && (level > 0 || target.current > 0)) frame = requestAnimationFrame(step);
        };

        wake.current = () => {
            if (still) {
                level = target.current;
                draw(STILL);
            } else {
                frame = frame || requestAnimationFrame(step);
            }
        };

        const resize = new ResizeObserver(() => {
            canvas.width = Math.ceil(canvas.clientWidth / DETAIL);
            canvas.height = Math.ceil(canvas.clientHeight / DETAIL);
            if (still) wake.current();
            else draw(performance.now() / 1000);
        });
        resize.observe(canvas);

        const inView = new IntersectionObserver(([entry]) => {
            seen = entry.isIntersecting;
            if (seen) wake.current();
        });
        inView.observe(canvas);

        // the canvas is behind the text and takes no clicks, so it listens on the section around it
        const section = canvas.closest('section');
        const move = (event: PointerEvent) => {
            pointer.x = (event.clientX - canvas.getBoundingClientRect().left) / DETAIL;
            pointer.over = true;
        };
        const leave = () => { pointer.over = false; };
        if (!still) {
            section?.addEventListener('pointermove', move);
            section?.addEventListener('pointerleave', leave);
            section?.addEventListener('pointercancel', leave);
        }

        return () => {
            cancelAnimationFrame(frame);
            frame = 0;
            resize.disconnect();
            inView.disconnect();
            section?.removeEventListener('pointermove', move);
            section?.removeEventListener('pointerleave', leave);
            section?.removeEventListener('pointercancel', leave);
        };
    }, []);

    React.useEffect(() => wake.current(), [active, theme]);

    return <canvas ref={ref} className={styles.aurora} aria-hidden="true" />;
}
