import { sitemapResponse } from '@/lib/sitemap';
import { siteUrl } from '@/lib/site';
import { source } from '@/lib/source';

export const dynamic = 'force-static';

export function GET() {
  const paths = ['/', ...source.getPages().map((page) => page.url).sort()];
  const urls = paths.map((path) => `  <url><loc>${siteUrl(path).href}</loc></url>`);

  return sitemapResponse(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`);
}
