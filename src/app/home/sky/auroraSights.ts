import type { Sight } from './useGestures';

// What there is to watch in the northern lights scene. The moon, owls and shooting stars are the
// sky's own, out only at night. Found by their class names, which is enough for a prototype
const night = () => document.body.classList.contains('app-theme-dark');

function middle(element: Element | undefined | null) {
    if (!element) return null;
    const box = element.getBoundingClientRect();
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}

export const auroraSights: Sight[] = [
    {
        id: 'lights',
        label: 'The lights',
        at: (now) => {
            const hero = document.querySelector('main > section')?.getBoundingClientRect();
            // a slow look along the curtains
            return hero ? { x: hero.left + hero.width * (0.45 + 0.4 * Math.sin(now / 2500)), y: hero.top + 140 } : null;
        },
    },
    {
        id: 'moon',
        label: 'Moon',
        at: () => (night() ? middle(document.querySelector('[class*="sky_moon__"]')) : null),
    },
    {
        id: 'owls',
        label: 'Owls',
        at: (now) => {
            const owls = document.querySelectorAll('[class*="sky_owlHead__"]');
            return night() ? middle(owls[Math.floor(now / 8000) % owls.length]) : null;
        },
    },
    {
        id: 'stars',
        label: 'Shooting stars',
        urgent: true, // gone in a moment
        at: () => {
            if (!night()) return null;
            const streaks = Array.from(document.querySelectorAll('[class*="sky_comets__"] i'));
            const flying = streaks.find((streak) => Number(getComputedStyle(streak).opacity) > 0.2);
            if (!flying) return null;
            const box = flying.getBoundingClientRect();
            return { x: box.right, y: box.bottom }; // its head
        },
    },
];
