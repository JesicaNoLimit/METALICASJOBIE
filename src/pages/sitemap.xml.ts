import { normalizedSiteUrl } from '../lib/seo';
import { indexablePages, pageIds, pageRoutes } from '../i18n/routes';

export const prerender = true;

export function GET() {
  const origin = normalizedSiteUrl(import.meta.env.PUBLIC_SITE_URL);
  // Sitemap entries follow the same approved page list as the indexation policy.
  const indexablePaths = pageIds.flatMap((page) =>
    indexablePages.has(page)
      ? (['es', 'gl', 'en'] as const).map((locale) => pageRoutes[page][locale])
      : [],
  );
  const urls = origin
    ? indexablePaths
        .map((path) => `<url><loc>${new URL(path, origin).href}</loc></url>`)
        .join('')
    : '';
  const body = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
