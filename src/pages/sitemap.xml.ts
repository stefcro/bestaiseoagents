import { indexableRoutes } from '../lib/routes';
import { site } from '../data/site';
export const GET = () => new Response(
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexableRoutes().map((r) => `  <url><loc>${site.url}${r.path}</loc><lastmod>${r.lastmod}</lastmod></url>`).join('\n')}\n</urlset>\n`,
  { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
