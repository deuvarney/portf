import { workHistoryData } from '@/utils/workHistory';

export const siteName = 'Deuvarney';

// The address search engines and link previews should use. Vercel provides the production
// domain at build time, so previews and local builds still point at the real site.
const fallbackUrl = 'https://deuvarneyportfolio.vercel.app';
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : fallbackUrl;

// The current job, from the work history, so the title and the previews never go stale
const current = workHistoryData[0];
export const currentRole = current.roles[0].name;
export const currentCompany = current.name;
export const headline = `${currentRole} at ${currentCompany}`;

// A page description of at most `max` characters, cut at a sentence or word
export function describe(text: string, max = 160) {
    const clean = text.replace(/\s+/g, ' ').trim();
    if (clean.length <= max) return clean;
    const cut = clean.slice(0, max - 1);
    const sentence = cut.lastIndexOf('. ');
    if (sentence > max * 0.6) return cut.slice(0, sentence + 1);
    return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

// Every indexable page, as paths. Used by the sitemap.
export const pagePaths = [
    '/home',
    '/history',
    ...workHistoryData.flatMap((company) => [
        `/history/${company.urlPath}`,
        ...company.roles.map((role) => `/history/${company.urlPath}/role/${role.urlPath}`),
    ]),
    '/education',
    '/projects',
    '/contact',
];
