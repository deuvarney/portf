import type { MetadataRoute } from 'next';

import { siteName } from '@/utils/site';

// Colors match the default (twilight) theme
export default function manifest(): MetadataRoute.Manifest {
    return {
        name: `${siteName}'s Portfolio`,
        short_name: siteName,
        description: 'Work history, education and personal projects.',
        start_url: '/home',
        display: 'standalone',
        background_color: '#12131f',
        theme_color: '#12131f',
        icons: [
            { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
            { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
        ],
    };
}
