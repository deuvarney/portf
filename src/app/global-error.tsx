'use client';

// Last resort, for when the layout itself breaks. It replaces the whole page, so it can't use
// the site's styles or theme: plain markup, readable in any setting.
export default function GlobalError({ reset }: { error: Error & { digest?: string }, reset: () => void }) {
    return (
        <html lang="en">
            <body style={{ margin: 0, minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#12131f', color: '#f3f2f8', fontFamily: 'system-ui, sans-serif', textAlign: 'center', padding: 20 }}>
                <main>
                    <h1 style={{ fontSize: '2rem' }}>That one&apos;s on me</h1>
                    <p style={{ margin: '12px 0 24px', color: '#b0b2c8' }}>The site hit a problem. Trying again usually fixes it.</p>
                    <button type="button" onClick={reset} style={{ font: 'inherit', fontWeight: 600, padding: '10px 20px', borderRadius: 999, border: 0, background: '#6cc8ff', color: '#04131f', cursor: 'pointer' }}>Try again</button>
                </main>
            </body>
        </html>
    );
}
