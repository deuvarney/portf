'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { deleteCookie, setCookie } from 'cookies-next';
import { ArrowForward, Undo } from '@mui/icons-material';

import ui from '@/styles/ui.module.scss';
import styles from './styles.module.scss';
import { NEW_VERSION, VERSION_COOKIE } from './version';

const oneYear = 60 * 60 * 24 * 365;

export default function VersionSwitch({ to }: { to: 'new' | 'classic' }) {
    const router = useRouter();
    const [pending, startTransition] = useTransition();

    const onClick = () => {
        if (to === 'new') setCookie(VERSION_COOKIE, NEW_VERSION, { maxAge: oneYear, sameSite: 'lax' });
        else deleteCookie(VERSION_COOKIE);
        window.scrollTo({ top: 0, behavior: 'instant' });
        // the server reads the cookie again and sends the other version
        startTransition(() => router.refresh());
    };

    return (
        <button type="button" className={to === 'new' ? `${ui.buttonPrimary} ${styles.tryIt}` : `${ui.button} ${styles.switchBack}`} onClick={onClick} disabled={pending}>
            {to === 'new' ? <>Try it <ArrowForward /></> : <><Undo /> Switch back to classic</>}
        </button>
    );
}
