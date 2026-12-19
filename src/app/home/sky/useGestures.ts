import * as React from 'react';

import { prefersReducedMotion } from '@/utils/browserUtils';

export type ArmMode = 'reach' | 'point' | 'none';
export type EyeMode = 'screen' | 'scene' | 'sights' | 'none';
type Point = { x: number; y: number };
type Side = '' | 'left' | 'right';

/** Something in a scene worth looking at, in screen coordinates. An `urgent` one wins while it's there. */
export type Sight = { id: string; label: string; urgent?: boolean; at: (now: number) => Point | null };

type Options = {
    present: boolean; // on stage at all
    standing: boolean; // free to use an arm
    arm: ArmMode;
    eyes: EyeMode;
    watch: string[]; // ids of the sights to look at
    sights: Sight[];
    onGesture: (gesturing: boolean) => void;
};

export type GestureParts = {
    stage: React.RefObject<HTMLDivElement>;
    figure: React.RefObject<HTMLDivElement>;
    sleeve: React.RefObject<SVGPathElement>;
    openHand: React.RefObject<SVGGElement>;
    pointingHand: React.RefObject<SVGGElement>;
};

const EASE = 0.16; // share of the way the hand covers each frame
const SIGHT_MS = 4000; // how long each sight holds the eyes
const GAZE = ['--look-x', '--look-y', '--eye-x', '--eye-y', '--tilt'];

function sightAt(now: number, chosen: Sight[]) {
    for (const sight of chosen.filter((item) => item.urgent)) {
        const point = sight.at(now);
        if (point) return point;
    }
    const calm = chosen.filter((item) => !item.urgent);
    return calm.length ? calm[Math.floor(now / SIGHT_MS) % calm.length].at(now) : null;
}

// The character's eyes, and the arm that goes after the pointer. Drawn straight to the page each
// frame, so React isn't redrawing all the time
export default function useGestures(parts: GestureParts, options: Options) {
    const latest = React.useRef(options);
    latest.current = options;
    const pointer = React.useRef({ x: 0, y: 0, known: false, inScene: false });

    React.useEffect(() => {
        const section = parts.stage.current!.closest('section');
        const move = (event: PointerEvent) => {
            pointer.current = { x: event.clientX, y: event.clientY, known: true, inScene: !!section?.contains(event.target as Node) };
        };
        const gone = () => { pointer.current = { ...pointer.current, known: false, inScene: false }; };
        window.addEventListener('pointermove', move);
        window.addEventListener('pointercancel', gone);
        document.documentElement.addEventListener('pointerleave', gone);
        return () => {
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointercancel', gone);
            document.documentElement.removeEventListener('pointerleave', gone);
        };
    }, [parts.stage]);

    React.useEffect(() => {
        if (!options.present || prefersReducedMotion()) return;
        const stage = parts.stage.current!;
        const figure = parts.figure.current!;
        const sleeve = parts.sleeve.current!;
        const openHand = parts.openHand.current!;
        const pointingHand = parts.pointingHand.current!;
        const at = { x: 0, y: 0 };
        let side: Side = '';
        let frame = 0;

        const rest = () => {
            if (!side) return;
            side = '';
            delete figure.dataset.reach;
            sleeve.setAttribute('d', '');
            openHand.style.display = 'none';
            pointingHand.style.display = 'none';
            latest.current.onGesture(false);
        };

        const step = (now: number) => {
            frame = requestAnimationFrame(step);
            const { standing, arm, eyes, watch, sights, onGesture } = latest.current;
            const box = stage.getBoundingClientRect();
            if (!box.width) return; // hidden, as on phones

            const { known, inScene } = pointer.current;
            const x = pointer.current.x - box.left;
            const y = pointer.current.y - box.top;
            // screen pixels to one unit of the drawing
            const size = figure.offsetWidth / 60;
            const shoulderOf = (which: Side) => {
                const spot = figure.querySelector(`[data-shoulder="${which}"]`)!.getBoundingClientRect();
                return { x: spot.x + spot.width / 2 - box.left, y: spot.y + spot.height / 2 - box.top };
            };
            const left = shoulderOf('left');
            const right = shoulderOf('right');

            // eyes, glasses and a tilt of the head
            let target: Point | null = null;
            if (eyes === 'screen' && known) target = { x, y };
            if (eyes === 'scene' && inScene) target = { x, y };
            if (eyes === 'sights') {
                const seen = sightAt(now, sights.filter((item) => watch.includes(item.id)));
                if (seen) target = { x: seen.x - box.left, y: seen.y - box.top };
            }
            if (target) {
                const dx = target.x - (left.x + right.x) / 2;
                const dy = target.y - (left.y - 22 * size);
                // less of a turn for something right in front of the face
                const far = Math.max(Math.hypot(dx, dy), 60);
                [2.4, 2.4, 0.9, 0.9].forEach((reach, i) => figure.style.setProperty(GAZE[i], `${((i % 2 ? dy : dx) / far) * reach}px`));
                figure.style.setProperty('--tilt', `${(dx / far) * 8}deg`);
            } else {
                GAZE.forEach((name) => figure.style.removeProperty(name));
            }

            // the arm, for a pointer in the part of the sky where the curtains hang
            const wants = arm !== 'none' && standing && inScene && y < Math.min(box.height, 720) * 0.65;
            if (!standing) { rest(); return; }
            if (!wants && !side) return;

            // where the hand hangs, from the shoulder
            const hanging = () => ({ x: (side === 'left' ? -6 : 6) * size, y: 29 * size });
            if (!side) {
                side = x < left.x ? 'left' : 'right';
                const from = side === 'left' ? left : right;
                at.x = from.x + hanging().x;
                at.y = from.y + hanging().y;
                figure.dataset.reach = side;
                onGesture(true);
            } else if (wants && (side === 'right' ? x < left.x - 10 : x > right.x + 10)) {
                // the other hand takes over rather than cross behind the body
                const old = side === 'left' ? left : right;
                const dx = at.x - old.x;
                const dy = at.y - old.y;
                side = side === 'left' ? 'right' : 'left';
                const from = side === 'left' ? left : right;
                at.x = from.x - dx;
                at.y = from.y + dy;
                figure.dataset.reach = side;
            }

            const from = side === 'left' ? left : right;
            // after the pointer, or back down
            let to = { x: from.x + hanging().x, y: from.y + hanging().y };
            if (wants && arm === 'reach') to = { x, y };
            if (wants && arm === 'point') {
                const far = Math.hypot(x - from.x, y - from.y) || 1;
                // held out to the side, or it would be hidden behind the head
                const out = side === 'right' ? 1 : -1;
                const ux = out * Math.max((out * (x - from.x)) / far, 0.5);
                const uy = (y - from.y) / far;
                const length = (30 * size) / Math.hypot(ux, uy);
                to = { x: from.x + ux * length, y: from.y + uy * length };
            }
            at.x += (to.x - at.x) * EASE;
            at.y += (to.y - at.y) * EASE;
            if (!wants && Math.hypot(to.x - at.x, to.y - at.y) < 2) { rest(); return; }

            const dx = at.x - from.x;
            const dy = at.y - from.y;
            const far = Math.hypot(dx, dy) || 1;
            // a stretched arm sags, more the longer it gets
            const sag = arm === 'point' ? 3 * size : Math.min(far * 0.14, 46);
            const bend = dx < 0 ? -1 : 1;
            const cx = from.x + dx / 2 - (dy / far) * sag * bend;
            const cy = from.y + dy / 2 + (dx / far) * sag * bend;
            sleeve.setAttribute('d', `M${from.x} ${from.y} Q${cx} ${cy} ${at.x} ${at.y}`);
            sleeve.setAttribute('stroke-width', `${7 * size}`);
            const hand = arm === 'point' ? pointingHand : openHand;
            (arm === 'point' ? openHand : pointingHand).style.display = 'none';
            hand.style.display = '';
            hand.setAttribute('transform', `translate(${at.x} ${at.y}) rotate(${Math.atan2(at.y - cy, at.x - cx) * 180 / Math.PI}) scale(${size})`);
        };
        frame = requestAnimationFrame(step);

        return () => {
            cancelAnimationFrame(frame);
            rest();
            GAZE.forEach((name) => figure.style.removeProperty(name));
        };
    }, [options.present, parts.stage, parts.figure, parts.sleeve, parts.openHand, parts.pointingHand]);
}
