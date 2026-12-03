import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const site = 'https://commonenglisherrors.com';

const staticPaths = [
  '/',
  '/english-grammar-quiz/',
  '/privacy-policy-2/',
  '/contact-us/',
  '/please-find-the-attached-file/',
  '/category/grammar/',
  '/category/trending/',
  '/category/vocabulary/',
  '/author/susanta/',
];

export const GET: APIRoute = async () => {
  const posts = await getCollection('articles');
  const paths = [...staticPaths, ...posts.map(p => `/${p.data.slug || p.id}/`)];
  const unique = [...new Set(paths)];

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${unique.map(path => `<url><loc>${site}${path}</loc></url>`).join('')}</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
