import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Clock3, Copy, Search, Share2 } from 'lucide-react';
import axiosInstance from '../lib/axios.js';

const dateLabel = (value) => value ? new Date(value).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : '';
const categories = ['Tech', 'Coding & Interviews', 'Careers & Internships', 'Study & Exam Tips'];

function Meta({ post }) {
  useEffect(() => {
    if (!post) return;
    const title = post.seoTitle || post.title;
    const description = post.seoDescription || post.excerpt;
    const url = `https://www.insightstudy.in/blog/${post.slug}`;
    document.title = `${title} | Insight Study`;
    const set = (selector, attr, value) => document.head.querySelector(selector)?.setAttribute(attr, value);
    set('meta[name="description"]', 'content', description);
    set('meta[property="og:title"]', 'content', title);
    set('meta[property="og:description"]', 'content', description);
    set('meta[property="og:image"]', 'content', post.coverImage || '');
    set('meta[property="og:url"]', 'content', url);
    set('link[rel="canonical"]', 'href', url);
    document.getElementById('blog-post-ld')?.remove();
    const script = document.createElement('script');
    script.id = 'blog-post-ld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'BlogPosting',
      headline: title, description, image: post.coverImage || undefined,
      datePublished: post.publishedAt, dateModified: post.updatedAt,
      author: { '@type': 'Person', name: post.author },
      mainEntityOfPage: url, publisher: { '@type': 'Organization', name: 'Insight Study', url: 'https://www.insightstudy.in' },
    });
    document.head.appendChild(script);
    return () => script.remove();
  }, [post]);
  return null;
}

function PostCard({ post }) {
  return <article className="ui-card flex min-w-0 flex-col overflow-hidden p-0">
    {post.coverImage && <Link to={`/blog/${post.slug}`} className="block aspect-[16/9] overflow-hidden bg-surface-soft"><img src={post.coverImage} alt={post.coverImageAlt || ''} loading="lazy" className="h-full w-full object-cover" /></Link>}
    <div className="flex flex-1 flex-col gap-3 p-5">
      <Link className="ui-badge w-fit" to={`/blog/category/${encodeURIComponent(post.category)}`}>{post.category}</Link>
      <h2 className="text-xl leading-snug"><Link to={`/blog/${post.slug}`} className="text-text no-underline hover:text-primary">{post.title}</Link></h2>
      <p className="text-sm text-muted">{post.excerpt}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted"><span>{post.author}</span><span>{dateLabel(post.publishedAt)}</span><span>{post.readingTime} min read</span></div>
      <Link to={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold">Read article <ArrowRight size={16} /></Link>
    </div>
  </article>;
}

function BlogIndex() {
  const { category: routeCategory } = useParams();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get('search') || '');
  const [page, setPage] = useState(Number(params.get('page')) || 1);
  const [data, setData] = useState({ posts: [], pages: 0, total: 0 });
  const [categoryList, setCategoryList] = useState([]);
  const [status, setStatus] = useState('loading');
  const navigate = useNavigate();
  const category = routeCategory ? decodeURIComponent(routeCategory) : '';
  useEffect(() => { axiosInstance.get('/blog/categories').then(({ data: result }) => setCategoryList(result.categories || [])).catch(() => setCategoryList([])); }, []);
  useEffect(() => {
    let active = true;
    setStatus('loading');
    axiosInstance.get('/blog', { params: { page, category: category || undefined, search: search.trim() || undefined } })
      .then(({ data: result }) => { if (active) { setData(result); setStatus('ready'); } })
      .catch(() => { if (active) setStatus('error'); });
    return () => { active = false; };
  }, [page, category, search]);
  useEffect(() => {
    const next = {};
    if (search.trim()) next.search = search.trim();
    if (page > 1) next.page = String(page);
    setParams(next, { replace: true });
  }, [page, search, setParams]);
  const title = category || 'Insight Study Blog';
  useEffect(() => { document.title = `${title} | Insight Study`; const description = category ? `Articles in ${category} on Insight Study.` : 'Technology, coding, careers and study advice from Insight Study.'; document.querySelector('meta[name="description"]')?.setAttribute('content', description); document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://www.insightstudy.in${category ? `/blog/category/${encodeURIComponent(category)}` : '/blog'}`); }, [title, category]);
  return <div className="ui-page">
    <header className="mb-8 max-w-3xl">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[.16em] text-primary">Ideas that move you forward</p>
      <h1>{title}</h1>
      <p className="mt-3 text-muted">Practical explainers on technology, coding, careers and smarter learning.</p>
    </header>
    <div className="mb-6 flex flex-col gap-3">
      <label className="relative block w-full max-w-xl"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" /><input className="ui-input pl-10" value={search} onChange={event => { setSearch(event.target.value); setPage(1); }} placeholder="Search articles..." aria-label="Search articles" /></label>
      <div className="flex flex-wrap gap-2">
        <button className={`ui-btn ${!category ? 'ui-btn-primary' : 'ui-btn-secondary'}`} onClick={() => navigate('/blog')}>All topics</button>
        {categoryList.map(item => <button key={item.name} className={`ui-btn ${category === item.name ? 'ui-btn-primary' : 'ui-btn-secondary'}`} onClick={() => { navigate(item.name ? `/blog/category/${encodeURIComponent(item.name)}` : '/blog'); setPage(1); }}>{item.name}</button>)}
      </div>
    </div>
    {status === 'loading' && <div className="ui-card py-12 text-center text-muted" role="status">Loading articles…</div>}
    {status === 'error' && <div className="ui-card py-12 text-center"><p>We couldn't load the articles. Please try again.</p><button className="ui-btn ui-btn-secondary mt-3" onClick={() => setPage(page)}>Retry</button></div>}
    {status === 'ready' && !data.posts.length && <div className="ui-card py-12 text-center"><h2>No articles found</h2><p className="mt-2 text-muted">Try another search or category.</p></div>}
    {status === 'ready' && data.posts.length > 0 && <>
      <p className="mb-4 text-sm text-muted">{data.total} {data.total === 1 ? 'article' : 'articles'}</p>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{data.posts.map(post => <PostCard key={post._id} post={post} />)}</div>
      <nav className="mt-8 flex items-center justify-center gap-4" aria-label="Blog pagination">
        <button className="ui-btn ui-btn-secondary" disabled={page <= 1} onClick={() => setPage(value => value - 1)}><ArrowLeft size={16} /> Previous</button>
        <span className="text-sm text-muted">Page {page} of {data.pages}</span>
        <button className="ui-btn ui-btn-secondary" disabled={page >= data.pages} onClick={() => setPage(value => value + 1)}>Next <ArrowRight size={16} /></button>
      </nav>
    </>}
  </div>;
}

function BlogArticle() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [related, setRelated] = useState([]);
  const [status, setStatus] = useState('loading');
  const articleRef = useRef(null);
  const headings = useMemo(() => (post?.markdown || '').split('\n').filter(line => /^#{1,3}\s/.test(line)).map(line => line.replace(/^#+\s/, '').trim()), [post]);
  useEffect(() => {
    let active = true;
    setStatus('loading');
    axiosInstance.get(`/blog/${encodeURIComponent(slug)}`).then(async ({ data }) => {
      if (data.redirect) { window.location.replace(data.redirect); return; }
      if (!active) return;
      setPost(data.post);
      setStatus('ready');
      try {
        const response = await axiosInstance.get('/blog', { params: { category: data.post.category, page: 1 } });
        if (active) setRelated((response.data.posts || []).filter(item => item.slug !== data.post.slug).slice(0, 3));
      } catch { /* Related posts are optional. */ }
    }).catch(error => { if (active) setStatus(error.response?.status === 404 ? 'not-found' : 'error'); });
    return () => { active = false; };
  }, [slug]);
  useEffect(() => {
    if (!post || !articleRef.current) return;
    articleRef.current.querySelectorAll('pre').forEach(pre => {
      if (pre.querySelector('button')) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'ui-btn ui-btn-secondary absolute right-2 top-2';
      button.textContent = 'Copy';
      button.addEventListener('click', async () => {
        await navigator.clipboard.writeText(pre.querySelector('code')?.textContent || '');
        button.textContent = 'Copied';
        setTimeout(() => { button.textContent = 'Copy'; }, 1500);
      });
      pre.classList.add('relative');
      pre.appendChild(button);
    });
  }, [post]);
  if (status === 'loading') return <div className="ui-page"><div className="ui-card py-12 text-center" role="status">Loading article…</div></div>;
  if (status === 'error') return <div className="ui-page"><div className="ui-card py-12 text-center">Unable to load this article. Please try again later.</div></div>;
  if (status === 'not-found' || !post) return <div className="ui-page"><div className="ui-card py-12 text-center"><h1>Article not found</h1><Link className="ui-btn ui-btn-primary mt-4" to="/blog">Back to blog</Link></div></div>;
  const shareUrl = `https://www.insightstudy.in/blog/${post.slug}`;
  return <div className="ui-page">
    <Meta post={post} />
    <article className="mx-auto max-w-4xl">
      <Link to="/blog" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold"><ArrowLeft size={16} /> All articles</Link>
      <div className="mb-4"><Link className="ui-badge" to={`/blog/category/${encodeURIComponent(post.category)}`}>{post.category}</Link></div>
      <h1 className="max-w-3xl">{post.title}</h1>
      <p className="mt-4 max-w-3xl text-lg text-muted">{post.excerpt}</p>
      <div className="my-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted"><span>{post.author}</span><span className="inline-flex items-center gap-1"><CalendarDays size={15} /> Published {dateLabel(post.publishedAt)}</span><span>Updated {dateLabel(post.updatedAt)}</span><span className="inline-flex items-center gap-1"><Clock3 size={15} /> {post.readingTime} min read</span></div>
      {post.coverImage && <img src={post.coverImage} alt={post.coverImageAlt || ''} className="mb-8 max-h-[480px] w-full rounded-xl object-cover" />}
      {headings.length > 0 && <aside className="ui-card mb-8"><h2 className="mb-3 text-lg">In this article</h2><ol className="list-inside list-decimal space-y-2 text-sm">{headings.map((heading, index) => <li key={index}><a href={`#${heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`}>{heading}</a></li>)}</ol></aside>}
      <div ref={articleRef} className="ui-prose max-w-none" dangerouslySetInnerHTML={{ __html: post.html }} />
      <div className="my-8 flex flex-wrap gap-3 border-y border-border py-5">
        <span className="inline-flex items-center gap-2 font-semibold"><Share2 size={17} /> Share</span>
        <a className="ui-btn ui-btn-secondary" href={`https://wa.me/?text=${encodeURIComponent(post.title + ' ' + shareUrl)}`} target="_blank" rel="noreferrer">WhatsApp</a>
        <a className="ui-btn ui-btn-secondary" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noreferrer">LinkedIn</a>
        <button className="ui-btn ui-btn-secondary" onClick={() => navigator.clipboard.writeText(shareUrl)}><Copy size={15} /> Copy link</button>
      </div>
    </article>
    {related.length > 0 && <section className="mt-12"><h2 className="mb-5">Related articles</h2><div className="grid grid-cols-1 gap-4 md:grid-cols-3">{related.slice(0, 3).map(item => <PostCard key={item._id} post={item} />)}</div></section>}
  </div>;
}

export default function Blog() {
  const { slug } = useParams();
  return slug ? <BlogArticle /> : <BlogIndex />;
}

export function LatestBlogPosts() {
  const [posts, setPosts] = useState([]);
  useEffect(() => { axiosInstance.get('/blog', { params: { page: 1 } }).then(({ data }) => setPosts((data.posts || []).slice(0, 3))).catch(() => setPosts([])); }, []);
  if (!posts.length) return null;
  return <section className="ui-page pt-0"><div className="mb-5 flex items-end justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-widest text-primary">From the blog</p><h2 className="mt-1">Latest articles</h2></div><Link className="text-sm font-semibold" to="/blog">Explore all <ArrowRight size={15} className="inline" /></Link></div><div className="grid grid-cols-1 gap-4 md:grid-cols-3">{posts.map(post => <PostCard key={post._id} post={post} />)}</div></section>;
}
