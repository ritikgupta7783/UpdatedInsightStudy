import { env } from 'node:process';
import fs from 'node:fs/promises';

export default async function handler(_req, res) {
  try {
    const base = env.BACKEND_API_URL?.replace(/\/$/, '');
    const first = await fetch(`${base}/api/v1/blog?page=1`);
    if (!first.ok) throw new Error('Blog API unavailable');
    const data = await first.json();
    const posts = [...(data.posts || [])];
    for (let page = 2; page <= Math.min(data.pages || 1, 1000); page += 1) {
      const response = await fetch(`${base}/api/v1/blog?page=${page}`);
      if (!response.ok) break;
      posts.push(...((await response.json()).posts || []));
    }
    const staticXml = await fs.readFile(new URL('../dist/sitemap-static.xml', import.meta.url), 'utf8');
    const urls = new Set(staticXml.match(/<url>[\s\S]*?<\/url>/g) || []);
    urls.add('<url><loc>https://www.insightstudy.in/blog</loc></url>');
    posts.forEach(post => urls.add(`<url><loc>https://www.insightstudy.in/blog/${encodeURIComponent(post.slug)}</loc><lastmod>${new Date(post.updatedAt || post.publishedAt).toISOString()}</lastmod><changefreq>monthly</changefreq></url>`));
    const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...urls].join('')}</urlset>`;
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=300');
    return res.status(200).send(xml);
  } catch { return res.status(502).send('Sitemap unavailable'); }
}
