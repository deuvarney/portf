import Link from 'next/link';
import ui from '@/styles/ui.module.scss';

export default function NotFound() {
    return (
        <main id="main" className={ui.page} data-enter="1">
            <p className={ui.eyebrow}>404</p>
            <h1 className={ui.pageTitle}>That page isn&apos;t here</h1>
            <p className={ui.lead}>The link may be out of date, or the address has a typo.</p>
            <div className={ui.actions}>
                <Link href="/home" className={ui.buttonPrimary}>Back to home</Link>
                <Link href="/history" className={ui.button}>View my work</Link>
            </div>
        </main>
    );
}
