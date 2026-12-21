/** @type {import('next').NextConfig} */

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

// Pictures in public/ keep their names when they change, so they can't be cached for good.
// A day, then a week of serving the old one while the new one is fetched, saves most visits.
// _next/ has its own caching.
const imageCache = [
    { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' },
];

const nextConfig = {
    poweredByHeader: false,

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
            { source: '/((?!_next/).*)\\.(png|jpg|jpeg|webp|gif|svg|ico|avif)', headers: imageCache },
        ];
    },
}

module.exports = nextConfig
