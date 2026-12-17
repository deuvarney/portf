'use client';

import { useEffect, useRef, useState } from 'react';

import { prefersReducedMotion } from '@/utils/browserUtils';
import styles from './styles.module.scss';

// The animated artwork behind the open panel, with a tall version for phones.
// It is an <object> rather than an <img> so its animation can be paused for
// people who ask for reduced motion.
export default function PanelArt({ wide, tall }: { wide: string, tall: string }) {
    const [src, setSrc] = useState<string>();
    const [ready, setReady] = useState(false);
    const ref = useRef<HTMLObjectElement>(null);

    // chosen after hydration, so the load event can't be missed
    useEffect(() => {
        const phone = window.matchMedia('(max-width: 700px)');
        const choose = () => setSrc(phone.matches ? tall : wide);
        choose();
        phone.addEventListener('change', choose);
        return () => phone.removeEventListener('change', choose);
    }, [wide, tall]);

    const onLoad = () => {
        const svg = ref.current?.contentDocument?.documentElement as unknown as SVGSVGElement | undefined;
        if (!svg) return;
        // fill the panel, cropping what doesn't fit. Tall art keeps its top, so
        // shapes don't ride up under the title on short screens
        svg.setAttribute('preserveAspectRatio', src === tall ? 'xMidYMin slice' : 'xMidYMid slice');
        if (prefersReducedMotion()) {
            svg.setCurrentTime(2);
            svg.pauseAnimations();
        }
        setReady(true);
    };

    return (
        <div className={styles.art} data-photo aria-hidden="true">
            {src && (
                <object
                    ref={ref}
                    type="image/svg+xml"
                    data={src}
                    tabIndex={-1}
                    className={ready ? styles.artReady : ''}
                    onLoad={onLoad}
                />
            )}
        </div>
    );
}
