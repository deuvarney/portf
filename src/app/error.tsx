'use client';

import ui from '@/styles/ui.module.scss';

// Shown inside the page when something breaks while it is drawn
export default function Error({ reset }: { error: Error & { digest?: string }, reset: () => void }) {
    return (
        <main id="main" className={ui.page}>
            <p className={ui.eyebrow}>Something broke</p>
            <h1 className={ui.pageTitle}>That one&apos;s on me</h1>
            <p className={ui.lead}>The page hit a problem. Trying again usually fixes it.</p>
            <div className={ui.actions}>
                <button type="button" className={ui.buttonPrimary} onClick={reset}>Try again</button>
                <a href="/home" className={ui.button}>Back to home</a>
            </div>
        </main>
    );
}
