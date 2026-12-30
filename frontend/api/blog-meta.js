import { env } from 'node:process';
import fs from 'node:fs/promises';

const esc = (value = '') => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

export default async function handler(req, res) {
  const slug = String(req.query.slug || '');
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return res.status(404).send('Not found');
  const base = env.BACKEND_API_URL;
  if (!base) return res.status(503).send('Article rendering is not configured');
  try {
    const response = await fetch(`${base.replace(/\/$/, '')}/api/v1/blog/${encodeURIComponent(slug)}`);
    const result = await response.json();
    if (result.redirect) return res.redirect(301, result.redirect);
    if (!response.ok || !result.post) return res.status(404).send('Article not found');
    const post = result.post;
    const title = esc(post.seoTitle || post.title);
    const description = esc(post.seoDescription || post.excerpt);
    const url = `https://www.insightstudy.in/blog/${encodeURIComponent(post.slug)}`;
    const image = esc(post.coverImage || '');
    const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.seoDescription || post.excerpt, image: post.coverImage || undefined, datePublished: post.publishedAt, dateModified: post.updatedAt, author: { '@type': 'Person', name: post.author }, mainEntityOfPage: url, publisher: { '@type': 'Organization', name: 'Insight Study', url: 'https://www.insightstudy.in' } }).replace(/</g, '\\u003c');
    const head = `<title>${title} | Insight Study</title><meta name="description" content="${description}"><link rel="canonical" href="${url}"><meta property="og:type" content="article"><meta property="og:site_name" content="Insight Study"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${url}"><meta property="og:image" content="${image}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${description}"><meta name="twitter:image" content="${image}"><script type="application/ld+json">${jsonLd}</script>`;
    const body = `<main><article><h1>${esc(post.title)}</h1><p>${description}</p><p>By ${esc(post.author)}</p>${post.coverImage ? `<img src="${image}" alt="${esc(post.coverImageAlt || '')}">` : ''}<div>${post.html || ''}</div></article></main>`;
    const template = await fs.readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
    const cleanTemplate = template
      .replace(/<title>[\s\S]*?<\/title>/i, '')
      .replace(/<meta\s+name="description"[^>]*>/i, '')
      .replace(/<link\s+rel="canonical"[^>]*>/i, '')
      .replace(/<meta\s+property="og:[^"]+"[^>]*>/gi, '')
      .replace(/<meta\s+name="twitter:[^"]+"[^>]*>/gi, '');
    const html = cleanTemplate.replace('</head>', `${head}</head>`).replace('<div id="root"></div>', `<div id="root">${body}</div>`);
    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    return res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8').send(html);
  } catch {
    return res.status(502).send('Unable to load article');
  }
}
