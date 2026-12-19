import type { Metadata } from 'next';

import Home from '../home/page';
import Playground from './Playground';

// the homepage with the rocket added, to try it before it goes live
export default function Page() {
    return (
        <>
            <Home />
            <Playground />
        </>
    );
}

export const metadata: Metadata = {
    title: 'Rocket prototype',
    robots: { index: false },
}
