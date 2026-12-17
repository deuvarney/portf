'use client';

import { useEffect } from 'react';

import { prefersReducedMotion } from '@/utils/browserUtils';

// Fades and slides in any element marked `data-reveal` as it scrolls into view.
// The animation itself is in globals.css.
export default function ScrollReveal() {
    useEffect(() => {
        if (prefersReducedMotion()) return;

        const observer = new IntersectionObserver((entries) => {
            let order = 0;
            for (const { target, isIntersecting, boundingClientRect } of entries) {
                const element = target as HTMLElement;
                const state = element.dataset.reveal;

                if (!element.isConnected) {
                    observer.unobserve(element);
                } else if (!isIntersecting) {
                    // hide while off screen, remembering which side it will come in from
                    element.dataset.reveal = boundingClientRect.top < 0 ? 'above' : 'below';
                } else if (state === 'above' || state === 'below') {
                    // items arriving together follow one another
                    element.style.animationDelay = `${Math.min(order++, 4) * 90}ms`;
                    element.dataset.reveal = `from-${state}`;
                }
            }
        });

        const seen = new WeakSet<Element>();
        const observeNew = () => {
            document.querySelectorAll('[data-reveal]').forEach((element) => {
                if (!seen.has(element)) {
                    seen.add(element);
                    observer.observe(element);
                }
            });
        };
        observeNew();

        // pages added by client-side navigation
        const mutations = new MutationObserver(observeNew);
        mutations.observe(document.body, { childList: true, subtree: true });

        return () => {
            observer.disconnect();
            mutations.disconnect();
            // show anything still waiting; leave the rest so running animations finish
            document.querySelectorAll('[data-reveal="above"], [data-reveal="below"]')
                .forEach((element) => element.setAttribute('data-reveal', 'true'));
        };
    }, []);

    return null;
}
