import type { APIRoute } from 'astro';
import { caseStudies } from '../data/site';
import { url } from '../lib/url';

// One entry per public page. Search engines read this to find every page on the site.
export const GET: APIRoute = ({ site }) => {
  const paths = ['/', ...caseStudies.map((c) => `/research/${c.slug}/`)];
  const lastmod = new Date().toISOString().slice(0, 10);
  const entries = paths
    .map((p) => `  <url>\n    <loc>${new URL(url(p), site).href}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
