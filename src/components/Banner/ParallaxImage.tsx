'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

type ParallaxImageProps = {
    className: string;
    src: string;
    positionX: string;
    // the first big picture on a page: fetched early and ahead of everything else
    priority?: boolean;
};

// images already shown this visit don't need to fade in again
const loaded = new Set<string>();

// The banner image fades in once downloaded, and scrolls more slowly than the page.
// It is a real image, so Next sends a size that fits the screen, and the browser can
// find it in the page instead of waiting for a script to ask for it.
export default function ParallaxImage({ className, src, positionX, priority = false }: ParallaxImageProps) {
    const reduceMotion = useReducedMotion();
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 120]);
    const [loadedSrc, setLoadedSrc] = useState(() => (loaded.has(src) ? src : undefined));
    const image = useRef<HTMLImageElement>(null);

    const ready = () => {
        loaded.add(src);
        setLoadedSrc(src);
    };

    // a picture that arrives before the page is interactive has already fired its load event
    useEffect(() => {
        if (image.current?.complete) {
            loaded.add(src);
            setLoadedSrc(src);
        }
    }, [src]);

    return (
        <motion.div
            aria-hidden
            className={className}
            data-loaded={loadedSrc === src}
            style={{ y: reduceMotion ? 0 : y }}
        >
            <Image
                ref={image}
                src={src}
                alt=""
                fill
                sizes="100vw"
                priority={priority}
                onLoad={ready}
                onError={ready}
                style={{ objectFit: 'cover', objectPosition: `${positionX}% center` }}
            />
        </motion.div>
    );
}
