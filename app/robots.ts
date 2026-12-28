import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/shared';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Raw markdown mirror of every doc page (one URL per page, linked from
      // each page's "copy as markdown" UI) — duplicate content with no SEO
      // value of its own; crawling it only wastes budget that should go to
      // the real HTML pages.
      disallow: '/llms.mdx/',
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
