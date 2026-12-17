'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';

import { prefersReducedMotion } from '@/utils/browserUtils';
import { morphKey } from '@/utils/morph';

// Animates page changes with the View Transitions API, for links and for the
// browser's back and forward buttons. Elements sharing a `data-morph` value on
// both pages glide from one to the other.
// Browsers without the API, and reduced motion, navigate without animation.

type TransitionDocument = Document & {
    startViewTransition?: (update: () => Promise<void>) => { finished: Promise<void> };
};

const morphs = (root: ParentNode) => Array.from(root.querySelectorAll<HTMLElement>('[data-morph]'));
const isLogo = (element: HTMLElement) => element.dataset.morph!.startsWith(morphKey.logo(''));
const isBanner = (element: HTMLElement) => element.dataset.morph!.startsWith(morphKey.banner(''));
const companyOf = (path: string) => path.match(/^\/history\/([^/]+)/)?.[1];

// a company's logo travels with you even from a couple of screens away
const reach = (element: HTMLElement) => (isLogo(element) ? 2 : 0);

// on screen, or within `margin` screen heights of it
const inView = (element: Element, margin = 0) => {
    const { top, bottom } = element.getBoundingClientRect();
    return bottom > -margin * window.innerHeight && top < (1 + margin) * window.innerHeight;
};

function name(element: HTMLElement) {
    element.style.setProperty('view-transition-name', element.dataset.morph!);
    // classes let the CSS layer small gliding items above banners
    const classes = isBanner(element) ? '' : isLogo(element) ? 'glide logo' : 'glide';
    element.style.setProperty('view-transition-class', classes);
}

function unname(element: HTMLElement) {
    element.style.removeProperty('view-transition-name');
    element.style.removeProperty('view-transition-class');
}

// a gliding element must be visible on arrival, so drop its entrance animation
function skipEntrance(target: HTMLElement) {
    for (let element: HTMLElement | null = target; element; element = element.parentElement) {
        element.removeAttribute('data-enter');
        if (element.dataset.reveal !== undefined) element.dataset.reveal = '';
    }
    target.querySelectorAll('[data-enter]').forEach((element) => element.removeAttribute('data-enter'));
}

// give images a moment to be ready, without holding up the page
function imagesReady(elements: HTMLElement[]) {
    const images = elements.flatMap((element) => [element, ...Array.from(element.querySelectorAll('img'))])
        .filter((element): element is HTMLImageElement => element instanceof HTMLImageElement);
    const decoded = images.map((image) => {
        image.loading = 'eager';
        return image.decode().catch(() => undefined);
    });
    return Promise.race([Promise.all(decoded), new Promise((resolve) => setTimeout(resolve, 400))]);
}

export default function PageTransitions() {
    const router = useRouter();
    const pathname = usePathname();
    const shown = useRef(pathname); // the page currently on screen
    const arrived = useRef<() => void>();

    useEffect(() => {
        shown.current = pathname;
        arrived.current?.();
    }, [pathname]);

    useEffect(() => {
        const doc = document as TransitionDocument;
        if (!doc.startViewTransition) return;

        const positions = new Map<string, number>(); // where each page was left
        let replaying = false;

        // Runs `navigate` inside a view transition. `onArrive` runs once the new page is up.
        function animate(to: string, link: Element | null, navigate: () => void, onArrive?: () => void) {
            const from = shown.current;
            const all = morphs(document);
            const onScreen = all.filter((element) => inView(element));
            const goingUp = from.startsWith(`${to}/`);
            // glide what was clicked; going up or back and forward, whatever is on screen.
            // Banners are always offered, so a company's photo stays put between its pages
            const chosen = !link || goingUp ? onScreen : [...morphs(link), ...onScreen.filter(isBanner)];
            const company = companyOf(to) ?? companyOf(from);
            const logo = company && all.find((element) => element.dataset.morph === morphKey.logo(company) && inView(element, reach(element)));

            const sources = Array.from(new Set(logo ? [...chosen, logo] : chosen));
            sources.forEach(name);
            const keys = new Set(sources.map((element) => element.dataset.morph));
            let targets: HTMLElement[] = [];

            const transition = doc.startViewTransition!(() => new Promise<void>((resolve) => {
                const done = async () => {
                    clearTimeout(timeout);
                    // a newer navigation may have taken over in the meantime
                    if (arrived.current === done) arrived.current = undefined;
                    sources.forEach(unname);
                    if (shown.current !== from) {
                        onArrive?.();
                        targets = morphs(document).filter((element) => keys.has(element.dataset.morph) && inView(element, reach(element)));
                        targets.forEach((element) => {
                            name(element);
                            skipEntrance(element);
                        });
                        await imagesReady(targets);
                    } else if (onArrive) {
                        // timed out: still finish up when the page does arrive
                        arrived.current = () => { arrived.current = undefined; onArrive(); };
                    }
                    resolve();
                };
                // don't freeze the screen forever on a slow connection
                const timeout = setTimeout(done, 1500);
                arrived.current = done;
                navigate();
            }));

            transition.finished.finally(() => targets.forEach(unname));
        }

        function onClick(event: MouseEvent) {
            if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

            const link = (event.target as Element).closest('a');
            if (!link || link.target || link.hasAttribute('download')) return;
            const url = new URL(link.href);
            if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;

            positions.set(shown.current, window.scrollY);
            if (prefersReducedMotion()) return;

            // next/link leaves the click alone once it is prevented
            event.preventDefault();
            animate(url.pathname, link, () => router.push(url.pathname + url.search + url.hash));
        }

        function onPopState(event: PopStateEvent) {
            if (replaying) return;
            const from = shown.current;
            const to = window.location.pathname;
            positions.set(from, window.scrollY);
            // only pages the app router knows about
            if (to === from || !event.state?.__NA) return;

            const restoreScroll = () => window.scrollTo({ top: positions.get(to) ?? 0, behavior: 'instant' });

            // Safari's swipe gesture already animates
            if (prefersReducedMotion() || (event as PopStateEvent & { hasUAVisualTransition?: boolean }).hasUAVisualTransition) {
                arrived.current = () => { arrived.current = undefined; restoreScroll(); };
                return;
            }

            // Next would update the page straight away, before the old one is captured,
            // so hold the event back and replay it inside the transition
            event.stopImmediatePropagation();
            animate(to, null, () => {
                replaying = true;
                window.dispatchEvent(new PopStateEvent('popstate', { state: window.history.state }));
                replaying = false;
            }, restoreScroll);
        }

        // scroll is restored above, once the right page is showing;
        // leave reloads and other sites to the browser
        const manual = () => { window.history.scrollRestoration = 'manual'; };
        const auto = () => { window.history.scrollRestoration = 'auto'; };
        manual();

        // capture on window, ahead of React's and Next's own handling
        window.addEventListener('click', onClick, true);
        window.addEventListener('popstate', onPopState, true);
        window.addEventListener('pageshow', manual);
        window.addEventListener('pagehide', auto);
        return () => {
            auto();
            window.removeEventListener('click', onClick, true);
            window.removeEventListener('popstate', onPopState, true);
            window.removeEventListener('pageshow', manual);
            window.removeEventListener('pagehide', auto);
        };
    }, [router]);

    return null;
}
