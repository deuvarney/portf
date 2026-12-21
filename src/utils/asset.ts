// The address of a picture in public/, with this build's random key on the end.
// The key changes on every build (next.config.js), so a replaced picture is fetched again
// after a deployment instead of coming from a cache, and the picture can be cached for a year.
// Use it wherever a picture is drawn; don't use it for addresses given to other sites.
const key = process.env.NEXT_PUBLIC_BUILD_KEY;

export function asset(path: string) {
    if (!key || !path.startsWith('/')) return path;
    return `${path}${path.includes('?') ? '&' : '?'}v=${key}`;
}
