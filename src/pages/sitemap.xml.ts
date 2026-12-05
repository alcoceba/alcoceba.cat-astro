import type { APIRoute } from 'astro';
import { LOCALES, getPagePath } from '../data/i18n';

const SITE = 'https://www.alcoceba.cat';
const PAGES: Array<'gallery' | 'biography'> = ['gallery', 'biography'];

export const GET: APIRoute = () => {
  const today = new Date().toISOString().split('T')[0];

  const urls = LOCALES.flatMap((locale) =>
    PAGES.map((page) => {
      const locUrl = `${SITE}${getPagePath(locale, page)}`;
      const alternates = LOCALES.map(
        (altLoc) =>
          `    <xhtml:link rel="alternate" hreflang="${altLoc}" href="${SITE}${getPagePath(altLoc, page)}" />`
      ).join('\n');
      const xDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${getPagePath('ca', page)}" />`;

      return `  <url>
    <loc>${locUrl}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${page === 'gallery' ? (locale === 'ca' ? '1.0' : '0.9') : '0.8'}</priority>
${alternates}
${xDefault}
  </url>`;
    })
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
