import { ImageResponse } from 'next/og';

import { currentRole, siteName } from '@/utils/site';

export const socialImageSize = { width: 1200, height: 630 };

// The preview card for links shared on social sites and in chats: the twilight sky,
// a half-set sun, hills, and the name. Drawn here so it follows the current role.
export function renderSocialImage() {
    return new ImageResponse(
        (
            <div style={{
                width: '100%', height: '100%', display: 'flex', position: 'relative', overflow: 'hidden',
                background: 'linear-gradient(180deg, #14235a 0%, #273c8a 50%, #35589a 80%)',
            }}>
                {/* the sun, and the glow around it */}
                <div style={{
                    position: 'absolute', right: 70, bottom: 40, width: 520, height: 520, borderRadius: 260,
                    background: 'radial-gradient(circle, rgba(255,140,60,0.55) 0%, rgba(255,90,50,0) 70%)',
                }} />
                <div style={{
                    position: 'absolute', right: 160, bottom: 60, width: 240, height: 240, borderRadius: 120,
                    background: 'linear-gradient(180deg, #ffd27a 0%, #ff7a3d 100%)',
                }} />
                {/* hills */}
                <div style={{ position: 'absolute', left: -200, bottom: -330, width: 1000, height: 480, borderRadius: 500, background: '#1b1d2e' }} />
                <div style={{ position: 'absolute', right: -260, bottom: -360, width: 1100, height: 480, borderRadius: 550, background: '#12131f' }} />
                <div style={{ position: 'absolute', left: 80, top: 120, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontSize: 30, letterSpacing: 6, color: '#6cc8ff', textTransform: 'uppercase' }}>Portfolio</div>
                    <div style={{ fontSize: 132, fontWeight: 800, color: '#f3f2f8', letterSpacing: -4, lineHeight: 1.05, marginTop: 14 }}>{siteName}</div>
                    <div style={{ fontSize: 46, color: '#d9e6ff', marginTop: 10 }}>{currentRole}</div>
                </div>
            </div>
        ),
        socialImageSize,
    );
}
