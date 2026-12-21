import type { Metadata } from 'next';
import { cookies } from 'next/headers';

import ContactPanels from '@/app/contactBeta/ContactPanels';
import ClassicContact from './ClassicContact';
import VersionSwitch from './VersionSwitch';
import { NEW_VERSION, VERSION_COOKIE } from './version';

export default function Page() {
    if (cookies().get(VERSION_COOKIE)?.value === NEW_VERSION) {
        return <ContactPanels switcher={<VersionSwitch to="classic" />} />;
    }
    return <ClassicContact />;
}

export const metadata: Metadata = {
    title: 'Contact',
    description: 'How to reach Deuvarney: email, LinkedIn and GitHub.',
    alternates: { canonical: '/contact' },
}
