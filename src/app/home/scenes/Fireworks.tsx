"use client";
import * as React from 'react';

import type { Show } from './useMidnight';
import styles from './newYear.module.scss';

// Fireworks over the hills, drawn on a canvas as rockets that climb and burst into sparks. How busy
// the sky is comes from `show`. With `still`, a few bursts are caught in mid-air and nothing moves.
// Colors are artwork.

const COLORS = ['#ffd34d', '#ff7a59', '#7cc7ff', '#ff8fd0', '#9bf0b0', '#ffffff', '#c9a6ff'];
const GOLD = ['#ffd34d', '#ffb347', '#fff1b8'];

// seconds between launches: [soonest, latest]
const GAP: Record<Show, [number, number]> = { eve: [2.2, 4.5], new: [1.6, 3.4], near: [0.9, 1.8], finale: [0.12, 0.35] };
const MAX_SPARKS = 700;
const FADE = 6; // how quickly a trail dies away

type Kind = 'peony' | 'ring' | 'willow';
type Spark = { x: number; y: number; px: number; py: number; vx: number; vy: number; age: number; life: number; size: number; color: string; drag: number; gravity: number };
type Rocket = { x: number; y: number; top: number; color: string; kind: Kind; size: number };

const between = (low: number, high: number) => low + Math.random() * (high - low);
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

function burst(x: number, y: number, kind: Kind, color: string, size: number): Spark[] {
    const count = kind === 'ring' ? 46 : kind === 'willow' ? 56 : 70;
    const twist = Math.random() * Math.PI;
    return Array.from({ length: count }, (_, i) => {
        const angle = kind === 'ring' ? (i / count) * Math.PI * 2 + twist : Math.random() * Math.PI * 2;
        const drag = kind === 'willow' ? 1.7 : 2.4;
        // how far it will travel is its speed over the drag
        const reach = size * (kind === 'ring' ? 1 : between(kind === 'willow' ? 0.5 : 0.3, 1));
        return {
            x, y, px: x, py: y,
            vx: Math.cos(angle) * reach * drag,
            vy: Math.sin(angle) * reach * drag,
            age: 0,
            life: kind === 'willow' ? between(2, 3) : between(1.1, 1.9),
            size: kind === 'willow' ? 1.4 : between(1.3, 2.1),
            color: kind === 'willow' ? pick(GOLD) : Math.random() < 0.18 ? '#ffffff' : color,
            drag,
            gravity: kind === 'willow' ? 110 : 55,
        };
    });
}

export default function Fireworks({ show, still = false }: { show: Show; still?: boolean }) {
    const canvas = React.useRef<HTMLCanvasElement>(null);
    const showRef = React.useRef(show);
    showRef.current = show;

    React.useEffect(() => {
        const element = canvas.current!;
        const context = element.getContext('2d')!;
        let width = 0;
        let height = 0;
        let sparks: Spark[] = [];
        const rockets: Rocket[] = [];

        const resize = () => {
            const box = element.getBoundingClientRect();
            const ratio = Math.min(window.devicePixelRatio || 1, 2);
            width = box.width;
            height = box.height;
            element.width = Math.round(width * ratio);
            element.height = Math.round(height * ratio);
            context.setTransform(ratio, 0, 0, ratio, 0, 0);
        };

        const reach = () => Math.max(70, Math.min(190, Math.min(width, height) * 0.26));
        const aim = (): Rocket => ({
            x: between(width * 0.08, width * 0.92),
            y: height * 0.82,
            top: between(height * 0.1, height * 0.5),
            color: pick(COLORS),
            kind: pick<Kind>(['peony', 'peony', 'peony', 'ring', 'willow']),
            size: reach() * between(0.7, 1.15) * (showRef.current === 'finale' ? 1.1 : 1),
        });
        const light = (rocket: Rocket) => {
            if (sparks.length < MAX_SPARKS) sparks.push(...burst(rocket.x, rocket.y, rocket.kind, rocket.color, rocket.size));
        };

        const move = (dt: number) => {
            for (const rocket of rockets) {
                // it climbs and slows, and goes off at the top
                rocket.y -= (180 + (rocket.y - rocket.top) * 1.4) * dt;
            }
            for (let i = rockets.length - 1; i >= 0; i--) {
                if (rockets[i].y <= rockets[i].top) {
                    light(rockets[i]);
                    rockets.splice(i, 1);
                }
            }
            for (const spark of sparks) {
                spark.age += dt;
                spark.px = spark.x;
                spark.py = spark.y;
                const slow = Math.exp(-spark.drag * dt);
                spark.vx *= slow;
                spark.vy = spark.vy * slow + spark.gravity * dt;
                spark.x += spark.vx * dt;
                spark.y += spark.vy * dt;
            }
            sparks = sparks.filter((spark) => spark.age < spark.life);
        };

        const paint = () => {
            context.globalCompositeOperation = 'lighter';
            context.lineCap = 'round';
            // a rocket is a short bright streak, tail down
            for (const rocket of rockets) {
                context.globalAlpha = 0.85;
                context.strokeStyle = '#ffe9a8';
                context.lineWidth = 2;
                context.beginPath();
                context.moveTo(rocket.x, rocket.y + 14);
                context.lineTo(rocket.x, rocket.y);
                context.stroke();
            }
            for (const spark of sparks) {
                const left = 1 - spark.age / spark.life;
                context.globalAlpha = Math.max(0, left) ** 0.7 * 0.8;
                context.strokeStyle = spark.color;
                // a short line from where it was, so a fast spark is a streak, not a row of dots
                context.lineWidth = spark.size * (0.5 + left * 0.5);
                context.beginPath();
                context.moveTo(spark.px, spark.py);
                context.lineTo(spark.x + 0.01, spark.y);
                context.stroke();
            }
            context.globalAlpha = 1;
        };

        resize();
        const watcher = new ResizeObserver(() => {
            resize();
            if (still) drawStill();
        });
        watcher.observe(element);

        // a few bursts, caught partway
        function drawStill() {
            sparks = [];
            context.clearRect(0, 0, width, height);
            [[0.16, 0.3], [0.38, 0.18], [0.62, 0.34], [0.84, 0.2], [0.5, 0.46]].forEach(([x, y], i) => {
                const kind: Kind = i === 4 ? 'willow' : i % 2 ? 'ring' : 'peony';
                sparks.push(...burst(width * x, height * y, kind, COLORS[i % COLORS.length], reach() * 0.9));
            });
            for (let t = 0; t < 0.6; t += 0.05) move(0.05);
            // dots, not the streaks of the last step
            sparks.forEach((spark) => { spark.px = spark.x; spark.py = spark.y; });
            paint();
        }
        if (still) {
            drawStill();
            return () => watcher.disconnect();
        }

        let frame = 0;
        let last = 0;
        let wait = 0.4;
        let visible = true;
        const tick = (now: number) => {
            frame = requestAnimationFrame(tick);
            const dt = Math.min((now - last) / 1000 || 0, 0.05);
            last = now;
            // trails: fade what is there, rather than clearing it
            context.globalCompositeOperation = 'destination-out';
            context.fillStyle = `rgba(0, 0, 0, ${1 - Math.exp(-dt * FADE)})`;
            context.fillRect(0, 0, width, height);
            wait -= dt;
            if (wait <= 0 && sparks.length < MAX_SPARKS * 0.8) {
                rockets.push(aim());
                const [soon, late] = GAP[showRef.current];
                wait = between(soon, late);
            }
            move(dt);
            paint();
        };
        const start = () => {
            if (frame || !visible || document.hidden) return;
            last = performance.now();
            frame = requestAnimationFrame(tick);
        };
        const stop = () => {
            cancelAnimationFrame(frame);
            frame = 0;
        };
        // nothing is drawn while the sky is off the screen, or the tab is in the background
        const sight = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible) start();
            else stop();
        });
        sight.observe(element);
        const hide = () => (document.hidden ? stop() : start());
        document.addEventListener('visibilitychange', hide);
        start();

        return () => {
            stop();
            watcher.disconnect();
            sight.disconnect();
            document.removeEventListener('visibilitychange', hide);
        };
    }, [still]);

    return <canvas ref={canvas} className={styles.fireworks} aria-hidden="true" />;
}
