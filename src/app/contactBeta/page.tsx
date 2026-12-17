import type { Metadata } from 'next';

import ContactPanels from './ContactPanels';

// the new contact page on its own; /contact offers it as an opt-in
export default function Page() {
    return <ContactPanels />;
}

export const metadata: Metadata = {
    title: 'Contact Me',
    description: 'Contact information for Deuvarney',
    // the same content as /contact, so keep it out of search results
    robots: { index: false },
}
