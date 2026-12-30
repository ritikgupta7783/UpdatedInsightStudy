import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Clock3, Copy, Search, Share2 } from 'lucide-react';
import axiosInstance from '../lib/axios.js';

const dateLabel = (value) => value ? new Date(value).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : '';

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
  return <div className="ui-page">
    <header className="mb-8 max-w-3xl">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[.16em] text-primary">Ideas that move you forward</p>
      <h1>Insight Study Blog</h1>
      <p className="mt-3 text-muted">Practical ideas on learning, technology, coding and building better study habits.</p>
    </header>
    <article className="ui-card max-w-3xl">
      <div className="mb-5 flex min-h-40 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-indigo-100 via-sky-100 to-cyan-100 p-8 text-center dark:from-slate-800 dark:via-indigo-950 dark:to-slate-900">
        <span className="text-5xl" aria-hidden="true">🧠</span><p className="mt-3 text-sm font-semibold tracking-[.18em] text-slate-700 dark:text-slate-200">BUILD YOUR FOCUS</p>
      </div>
      <span className="ui-badge">Study Skills</span>
      <h2 className="mt-3 text-2xl"><Link to="/blog/science-backed-study-focus-techniques" className="text-text no-underline hover:text-primary">7 Science-Backed Techniques to Study with Deep Focus</Link></h2>
      <p className="mt-3 text-muted">Practical methods to protect your attention, remember more and make every study session count.</p>
      <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-muted"><span>Insight Study Editorial</span><span>December 30, 2026</span><span>8 min read</span></div>
      <Link to="/blog/science-backed-study-focus-techniques" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">Read article <ArrowRight size={16} /></Link>
    </article>
  </div>;
}

function BlogArticle() {
  const techniques = [
    ["Use focused study blocks", "Work in a clearly defined block, then take a short break. Start with 25 minutes of focused work and 5 minutes away from your desk. If you can concentrate for longer, try 40–50 minutes followed by a 10-minute break. Protect the work period from interruptions.", "Choose one measurable outcome before starting: “Solve five binary search problems” is better than “Study DSA.”"],
    ["Make your phone harder to reach", "Notifications and quick checks interrupt concentration. Turn on Do Not Disturb and leave your phone outside arm’s reach, preferably in another room or inside your bag. Keep only the tabs and materials needed for the current task open.", "Try a 30-minute phone-free session and check messages only during the planned break."],
    ["Practise active recall", "Instead of repeatedly rereading a chapter, close the book and retrieve the ideas from memory. Explain a concept aloud, write the main points on a blank page, or answer questions without looking at the solution. Retrieval exposes gaps in understanding.", "After studying a topic, write five questions and answer them without notes."],
    ["Space your revision", "Revisit important material over multiple days rather than cramming it into one sitting. A practical schedule is to review after one day, then three days, then a week. Adjust the intervals based on difficulty and how well you remember.", "Use a calendar or checklist to decide what to revise today."],
    ["Study one task at a time", "Switching between lectures, chats, coding problems and social media creates friction. Choose one task for the current block and define what finished means. Write unrelated thoughts on a distraction list and return to the task.", "Keep a small “later” note for tasks that pop into your head while studying."],
    ["Practise before you feel ready", "For problem-solving subjects, move from passive reading to attempting questions. Make a genuine attempt, identify exactly where you are stuck, then consult the explanation and solve the question again from scratch.", "For every 20 minutes of reading, include a short practice or self-testing period."],
    ["Protect sleep and plan tomorrow", "Attention and memory are affected by sleep, so an all-nighter is rarely a reliable long-term strategy. Keep a reasonably consistent sleep schedule. At the end of each study day, choose the first task for tomorrow.", "Before closing your books, write tomorrow’s first task on a sticky note."]
  ];
  return <div className="ui-page"><article className="mx-auto max-w-3xl">
    <Link to="/blog" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold"><ArrowLeft size={16}/> All articles</Link>
    <span className="ui-badge">Study Skills</span>
    <h1 className="mt-4">7 Science-Backed Techniques to Study with Deep Focus</h1>
    <p className="mt-4 text-lg text-muted">Practical methods to protect your attention, remember more and make every study session count.</p>
    <div className="my-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted"><span>Insight Study Editorial</span><span className="inline-flex items-center gap-1"><CalendarDays size={15}/> December 30, 2026</span><span className="inline-flex items-center gap-1"><Clock3 size={15}/> 8 min read</span></div>
    <div className="mb-8 flex min-h-48 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-100 via-sky-100 to-cyan-100 p-8 text-center dark:from-slate-800 dark:via-indigo-950 dark:to-slate-900"><span className="text-5xl" aria-hidden="true">🧠</span><p className="mt-3 text-sm font-semibold tracking-[.18em] text-slate-700 dark:text-slate-200">BUILD YOUR FOCUS</p></div>
    <div className="ui-prose max-w-none">
      <p>Deep focus is not a personality trait that some students are born with. It is a skill you can practise by shaping your environment, choosing clear tasks and using study methods that make your brain work with the material.</p>
      <p>You do not need to apply every technique at once. Pick two, use them consistently for a week, and notice what changes.</p>
      <h2>7 techniques to improve your study focus</h2>
      {techniques.map(([title, body, tip], index) => <section key={title}><h2>{index + 1}. {title}</h2><p>{body}</p><blockquote><strong>Try this:</strong> {tip}</blockquote></section>)}
      <h2>A simple 90-minute study routine</h2>
      <ol><li><strong>5 minutes:</strong> Choose one clear outcome and prepare your desk.</li><li><strong>35 minutes:</strong> Study one topic with your phone away.</li><li><strong>10 minutes:</strong> Take a real break and move around.</li><li><strong>30 minutes:</strong> Practise questions or use active recall.</li><li><strong>10 minutes:</strong> Check what you learned and plan the next session.</li></ol>
      <h2>What if you still cannot focus?</h2>
      <p>Do not turn one distracted session into a judgement about yourself. Reduce the task until it feels startable: read two pages, solve one question, or revise one concept for ten minutes. If your attention keeps slipping, check basic factors such as sleep, stress, hunger and whether the task is too vague.</p>
      <h2>Final takeaway</h2>
      <p>Effective studying is not about sitting at a desk for the longest possible time. It is about giving a meaningful task your attention, testing what you know, revisiting it over time and recovering well. Start with one focused block today. Consistency will do more for your progress than a perfect timetable you never follow.</p>
    </div>
    <div className="my-8 border-y border-border py-5"><p className="font-semibold">Enjoyed this article?</p><p className="mt-1 text-sm text-muted">Share these study techniques with a friend who is preparing for exams.</p><div className="mt-3 flex flex-wrap gap-3"><a className="ui-btn ui-btn-secondary" href={`https://wa.me/?text=${encodeURIComponent('7 Science-Backed Techniques to Study with Deep Focus https://www.insightstudy.in/blog/science-backed-study-focus-techniques')}`} target="_blank" rel="noreferrer">Share on WhatsApp</a><a className="ui-btn ui-btn-secondary" href="https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.insightstudy.in%2Fblog%2Fscience-backed-study-focus-techniques" target="_blank" rel="noreferrer">Share on LinkedIn</a></div></div>
    <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold"><ArrowLeft size={16}/> Back to all articles</Link>
  </article></div>;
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
