import type { Metadata } from 'next';

import Home from '../home/page';
import Playground from './Playground';

// the homepage with the northern lights added, to try them before they go live
export default function Page() {
    return (
        <>
            <Home />
            <Playground />
        </>
    );
}

export const metadata: Metadata = {
    title: 'Northern lights prototype',
    robots: { index: false },
}
