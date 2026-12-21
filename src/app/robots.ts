import type { MetadataRoute } from 'next';

import { siteUrl } from '@/utils/site';

// Everything is open to crawlers. /contactBeta keeps itself out of results with a noindex tag,
// which only works while crawlers are allowed to read the page, so it is not listed here.
export default function robots(): MetadataRoute.Robots {
    return {
        rules: { userAgent: '*', allow: '/' },
        sitemap: `${siteUrl}/sitemap.xml`,
    };
}
