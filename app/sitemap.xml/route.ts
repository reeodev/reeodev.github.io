import { sitemapResponse } from '@/lib/sitemap';
import { siteUrl } from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  return sitemapResponse(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${siteUrl('/sitemap-0.xml').href}</loc></sitemap>
</sitemapindex>`);
}
