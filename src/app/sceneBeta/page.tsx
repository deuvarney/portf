import type { Metadata } from 'next';

import Home from '../home/page';
import Playground from './Playground';

// the homepage with controls to play any scene, to try them out
export default function Page() {
    return (
        <>
            <Home />
            <Playground />
        </>
    );
}

export const metadata: Metadata = {
    title: 'Scene preview',
    robots: { index: false },
}
