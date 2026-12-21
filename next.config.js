/** @type {import('next').NextConfig} */

const { randomBytes } = require('crypto');

// A new random value for every build. Pictures are requested as `/name.png?v=<key>` (see
// utils/asset.ts), so a deployment that changes a picture is never answered from a cache.
// Next loads this file several times in one build (server and browser code are compiled
// separately), so the first load keeps the key in the environment for the others.
// Setting BUILD_KEY yourself gives a build a fixed key.
process.env.BUILD_KEY ||= randomBytes(4).toString('hex');
const buildKey = process.env.BUILD_KEY;

// Sent with every page. The content policy has no script rules on purpose: Next's own
// inline scripts and Vercel's analytics would need a nonce for those, so this part only
// stops other sites framing this one and limits what <base>, forms and <object> can load.
// Framing by itself is allowed: the contact page shows its artwork in <object>, which counts as one.
const securityHeaders = [
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
    { key: 'Content-Security-Policy', value: "base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'self'" },
];

// Pictures in public/ keep their names when they change, so a plain request can't be cached
// for good: a day, then a week of serving the old one while the new one is fetched.
// A request with the build key (`?v=`) changes name with every build, so it can be.
// _next/ and the generated icons have their own caching.
const imageCache = [
    { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' },
];
const versionedImageCache = [
    { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
];

const nextConfig = {
    poweredByHeader: false,
    env: { NEXT_PUBLIC_BUILD_KEY: buildKey },

    images: {
        // Next advises this policy whenever SVGs are allowed, so one can't run scripts
        dangerouslyAllowSVG: true,
        contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
        // resized pictures are kept for a day instead of a minute
        minimumCacheTTL: 86400,
    },

    async headers() {
        return [
            { source: '/:path*', headers: securityHeaders },
            { source: '/((?!_next/|icon\\.png|apple-icon\\.png|favicon\\.ico).*)\\.(png|jpg|jpeg|webp|gif|svg|ico|avif)', headers: imageCache },
            // listed after the rule above, so it wins for requests that carry the build key
            { source: '/((?!_next/|icon\\.png|apple-icon\\.png|favicon\\.ico).*)\\.(png|jpg|jpeg|webp|gif|svg|ico|avif)', has: [{ type: 'query', key: 'v' }], headers: versionedImageCache },
        ];
    },
}

module.exports = nextConfig
