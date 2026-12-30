const xml = value => String(value || '').replace(/[<>&'"]/g, char => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[char]));
export default async function handler(_req, res) {
  try {
    const response = await fetch(`${globalThis.process.env.BACKEND_API_URL?.replace(/\/$/, '')}/api/v1/blog?page=1`);
    if (!response.ok) throw new Error('Blog API unavailable');
    const data = await response.json();
    const posts = [...(data.posts || [])];
    for (let page = 2; page <= Math.min(data.pages || 1, 5); page += 1) { const next = await fetch(`${globalThis.process.env.BACKEND_API_URL?.replace(/\/$/, '')}/api/v1/blog?page=${page}`); if (next.ok) posts.push(...((await next.json()).posts || [])); }
    const items = posts.map(post => `<item><title>${xml(post.title)}</title><link>https://www.insightstudy.in/blog/${xml(post.slug)}</link><guid>https://www.insightstudy.in/blog/${xml(post.slug)}</guid><description>${xml(post.excerpt)}</description><pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate><category>${xml(post.category)}</category></item>`).join('');
    res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=300');
    return res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Insight Study Blog</title><link>https://www.insightstudy.in/blog</link><description>Technology, coding, careers and study advice from Insight Study.</description>${items}</channel></rss>`);
  } catch { return res.status(502).send('RSS feed unavailable'); }
}
