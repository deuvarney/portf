'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

type ParallaxImageProps = {
    className: string;
    src: string;
    positionX: string;
};

// images already shown this visit don't need to fade in again
const loaded = new Set<string>();

// The banner image fades in once downloaded, and scrolls more slowly than the page
export default function ParallaxImage({ className, src, positionX }: ParallaxImageProps) {
    const reduceMotion = useReducedMotion();
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 120]);
    const [loadedSrc, setLoadedSrc] = useState(() => (loaded.has(src) ? src : undefined));

    // background images have no load event, so fetch a copy to know when it is ready
    useEffect(() => {
        const image = new window.Image();
        image.onload = image.onerror = () => {
            loaded.add(src);
            setLoadedSrc(src);
        };
        image.src = src;
        return () => { image.onload = image.onerror = null; };
    }, [src]);

    return (
        <motion.div
            aria-hidden
            className={className}
            data-loaded={loadedSrc === src}
            style={{ backgroundImage: `url(${src})`, backgroundPositionX: `${positionX}%`, y: reduceMotion ? 0 : y }}
        />
    );
}
