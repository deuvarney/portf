import { MouseEvent } from 'react';
import Link from 'next/link';

import { prefersReducedMotion } from '@/utils/browserUtils';
import styles from './styles.module.scss';

const name = 'Deuvarney';

const leap = 360; // back to the first letter
const hop = 100; // from one letter to the next
const roll = 240; // the quick trip back into its place

// past the end of the name it bounces like a dropped basketball, each bounce
// shorter, lower and quicker. `to` and `height` are in font sizes
const bounces = [
    { to: .8, height: 1.15, time: 300, scale: 1.6 },
    { to: 1.5, height: .75, time: 250, scale: 1.5 },
    { to: 2, height: .42, time: 190, scale: 1.35 },
    { to: 2.35, height: .2, time: 140, scale: 1.25 },
    { to: 2.55, height: .08, time: 100, scale: 1.15 },
];

// Clicking the name sends its dot leaping back to the start, hopping along the
// letters, which dip as it lands on them, and bouncing off the far end
function play(link: HTMLElement) {
    const dot = link.querySelector<HTMLElement>('[data-dot]')!;
    const letters = Array.from(link.querySelectorAll<HTMLElement>('[data-letter]'));
    [dot, ...letters].forEach((element) => element.getAnimations().forEach((animation) => animation.cancel()));

    const size = parseFloat(getComputedStyle(link).fontSize);
    const centre = (element: HTMLElement) => element.offsetLeft + element.offsetWidth / 2;
    // where the dot stands on each letter; the capital is taller
    const spots = letters.map((letter, i) => ({ x: centre(letter) - centre(dot), y: -size * (i ? .55 : .75) }));

    const lettersDone = leap + hop * (spots.length - 1);
    const total = lettersDone + bounces.reduce((sum, bounce) => sum + bounce.time, 0) + roll;
    // `easing` shapes the way from this point to the next
    const at = (time: number, x: number, y: number, scale: number | string, easing = 'linear') => ({ offset: time / total, translate: `${x}px ${y}px`, scale: String(scale), easing });

    const path = [at(0, 0, 0, 1), at(leap / 2, spots[0].x / 2, -size * 1.3, 2), at(leap, spots[0].x, spots[0].y, 1.7)];
    spots.slice(1).forEach((spot, i) => {
        const from = spots[i];
        const start = leap + hop * i;
        path.push(at(start + hop / 2, (from.x + spot.x) / 2, spot.y - size * .45, 1.7), at(start + hop, spot.x, spot.y, 1.7));
    });
    let from = spots[spots.length - 1];
    let start = lettersDone;
    // off the last letter and away: up slowing down, down speeding up, squashed on the floor
    path[path.length - 1].easing = 'ease-out';
    bounces.forEach(({ to, height, time, scale }) => {
        const landing = { x: size * to, y: 0 };
        path.push(
            at(start + time / 2, (from.x + landing.x) / 2, -size * height, scale, 'ease-in'),
            at(start + time * .92, landing.x, 0, scale, 'linear'),
            at(start + time, landing.x, 0, `${scale * 1.3} ${scale * .7}`, 'ease-out'),
        );
        from = landing;
        start += time;
    });
    path[path.length - 1].easing = 'ease-in';
    path.push(at(total, 0, 0, 1));
    dot.animate(path, { duration: total });

    letters.forEach((letter, i) => {
        letter.animate([
            { translate: '0 0' },
            { translate: '0 3px', color: 'var(--accent)', offset: .25 },
            { translate: '0 -4px', color: 'var(--accent)', offset: .6 },
            { translate: '0 0' },
        ], { duration: 300, delay: leap + hop * i, easing: 'ease-out' });
    });
}

export default function Wordmark() {
    const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
        if (!prefersReducedMotion()) play(event.currentTarget);
    };

    return (
        <Link href="/home" className={styles.wordmark} aria-label={name} onClick={onClick}>
            {name.split('').map((letter, i) => <span key={i} data-letter aria-hidden="true">{letter}</span>)}
            <span data-dot className={styles.dot} aria-hidden="true">.</span>
        </Link>
    );
}
