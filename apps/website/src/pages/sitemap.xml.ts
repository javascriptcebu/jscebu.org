import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const pages = ['/', '/projects/', '/articles/', '/about/', '/links/', '/brand/'];

export const GET: APIRoute = async ({ site }) => {
  const articles = (await getCollection('articles')).map((a) => `/articles/${a.id}/`);
  const urls = [...pages, ...articles].map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
