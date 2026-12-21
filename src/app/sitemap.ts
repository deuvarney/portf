import type { MetadataRoute } from 'next';

import { pagePaths, siteUrl } from '@/utils/site';

// Built from the work history, so a new company or role is listed without touching this file.
// There are no modified dates: the content has no reliable ones, and a wrong date is worse than none.
export default function sitemap(): MetadataRoute.Sitemap {
    return pagePaths.map((path) => ({ url: `${siteUrl}${path}` }));
}
