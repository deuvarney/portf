"use client";
import * as React from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';

import { whenIdle } from '../sky/useArrival';

// nothing of the scenes is downloaded until this renders, so phones never fetch them
const SceneStage = dynamic(() => import('./SceneStage'), { ssr: false });

const PAGES = ['/home', '/sceneBeta']; // the prototype pages bring their own

export default function SceneLoader() {
    const pathname = usePathname();
    const [wide, setWide] = React.useState(false);
    const [idle, setIdle] = React.useState(false);
    const [drawn, setDrawn] = React.useState(false);
    const ready = React.useCallback(() => setDrawn(true), []);
    const coming = wide && PAGES.includes(pathname);
    React.useEffect(() => { if (!coming) setDrawn(false); }, [coming]);

    // the page comes first: wait for it to load, then for the browser to have nothing more urgent
    React.useEffect(() => {
        let cancel = () => {};
        const wait = () => { cancel = whenIdle(() => setIdle(true)); };
        if (document.readyState === 'complete') wait();
        else window.addEventListener('load', wait, { once: true });
        return () => {
            window.removeEventListener('load', wait);
            cancel();
        };
    }, []);

    React.useEffect(() => {
        const query = window.matchMedia('(min-width: 801px)');
        const update = () => setWide(query.matches);
        update();
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    }, []);

    if (!coming) return null;
    return (
        <>
            {/* until the scene is drawn, the sky holds back what it might take away (see sky.module.scss) */}
            {!drawn && <i hidden data-scene-pending />}
            {idle && <SceneStage onReady={ready} />}
        </>
    );
}
