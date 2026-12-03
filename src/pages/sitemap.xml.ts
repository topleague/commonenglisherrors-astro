import type { APIRoute } from 'astro';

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

export const GET: APIRoute = ({ site: astroSite }) => {
  const posts = Object.keys(import.meta.glob('./*/index.astro'))
    .filter((path) => !path.includes('[slug]'));

  const postPaths = posts
    .map((path) => path.replace('./', '/').replace('/index.astro', '/'));

  const unique = [...new Set([...staticPaths, ...postPaths])];

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${unique.map(path => `<url><loc>${site}${path}</loc></url>`).join('')}</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
