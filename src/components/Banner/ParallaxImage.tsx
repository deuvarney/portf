'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

// The banner image scrolls more slowly than the page
export default function ParallaxImage({ className, style }: { className: string, style: React.CSSProperties }) {
    const reduceMotion = useReducedMotion();
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 120]);

    return <motion.div aria-hidden className={className} style={{ ...style, y: reduceMotion ? 0 : y }} />;
}
