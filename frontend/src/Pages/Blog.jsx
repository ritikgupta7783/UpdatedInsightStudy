import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from "lucide-react";

const SITE = "https://www.insightstudy.in";
const ARTICLE_PATH = "/blog/science-backed-study-focus-techniques";
const ARTICLE_TITLE = "How to Study with Deep Focus: 7 Practical Techniques";
const ARTICLE_DESCRIPTION = "Learn how to focus while studying with seven practical techniques, active recall, spaced revision, distraction control and a simple 90-minute study routine.";
const PUBLISHED_AT = "2026-12-30";

function setMeta(selector, attribute, value) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    const match = selector.match(/\[(name|property)=["']([^"']+)["']\]/);
    if (match) element.setAttribute(match[1], match[2]);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

function BlogSEO({ article }) {
  useEffect(() => {
    const title = article ? ARTICLE_TITLE : "Insight Study Blog | Study Skills, Coding & Exam Preparation";
    const description = article ? ARTICLE_DESCRIPTION : "Read practical articles from Insight Study on focused studying, coding interview preparation, learning strategies and exam success.";
    const path = article ? ARTICLE_PATH : "/blog";
    const url = SITE + path;

    document.title = title + " | Insight Study";
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[name="robots"]', "content", "index, follow, max-image-preview:large");
    setMeta('meta[property="og:type"]', "content", article ? "article" : "website");
    setMeta('meta[property="og:site_name"]', "content", "Insight Study");
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="twitter:card"]', "content", "summary");
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    document.getElementById("blog-page-structured-data")?.remove();
    const structuredData = document.createElement("script");
    structuredData.id = "blog-page-structured-data";
    structuredData.type = "application/ld+json";
    structuredData.textContent = JSON.stringify(article ? {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: ARTICLE_TITLE,
      description: ARTICLE_DESCRIPTION,
      datePublished: PUBLISHED_AT,
      dateModified: PUBLISHED_AT,
      author: { "@type": "Organization", name: "Insight Study", url: SITE },
      publisher: { "@type": "Organization", name: "Insight Study", url: SITE },
      mainEntityOfPage: url,
      articleSection: "Study Skills",
      inLanguage: "en"
    } : {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: "Insight Study Blog",
      description,
      url,
      publisher: { "@type": "Organization", name: "Insight Study", url: SITE }
    });
    document.head.appendChild(structuredData);
    return () => structuredData.remove();
  }, [article]);

  return null;
}

function BlogIndex() {
  return (
    <div className="ui-page">
      <BlogSEO article={false} />
      <header className="mb-8 max-w-3xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[.16em] text-primary">Ideas that move you forward</p>
        <h1>Insight Study Blog</h1>
        <p className="mt-3 text-muted">Practical guides on learning, coding, technology and building better study habits.</p>
      </header>
      <article className="ui-card max-w-3xl">
        <div className="mb-5 flex min-h-40 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-indigo-100 via-sky-100 to-cyan-100 p-8 text-center dark:from-slate-800 dark:via-indigo-950 dark:to-slate-900">
          <span className="text-5xl" aria-hidden="true">🧠</span>
          <p className="mt-3 text-sm font-semibold tracking-[.18em] text-slate-700 dark:text-slate-200">BUILD YOUR FOCUS</p>
        </div>
        <span className="ui-badge">Study Skills</span>
        <h2 className="mt-3 text-2xl"><Link to={ARTICLE_PATH} className="text-text no-underline hover:text-primary">{ARTICLE_TITLE}</Link></h2>
        <p className="mt-3 text-muted">{ARTICLE_DESCRIPTION}</p>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-muted">
          <span>Insight Study Editorial</span><span>December 30, 2026</span><span>8 min read</span>
        </div>
        <Link to={ARTICLE_PATH} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">Read article <ArrowRight size={16} /></Link>
      </article>
    </div>
  );
}

function BlogArticle() {
  const techniques = [
    ["Start with one specific outcome", "Before opening a book or editor, decide exactly what you want to finish. A clear target such as “solve three two-pointer problems” gives your attention a direction. A vague target such as “study programming” makes it easier to drift between unrelated tasks.", "Write one result for the next study block. Keep it small enough to complete."],
    ["Use focused study blocks", "Work for a defined period, then take a short break. Start with 25 minutes of focused work and 5 minutes away from the desk. If that feels comfortable, try 40–50 minutes followed by a 10-minute break. The best interval is the one you can repeat without exhausting yourself.", "Set one timer and do not switch tasks until the block ends."],
    ["Put your phone out of reach", "Notifications and quick checks create interruptions. Turn on Do Not Disturb, silence non-essential alerts and place your phone in a bag or another room. Keep only the browser tabs, books and tools needed for the current task open.", "Try one 30-minute phone-free session and check messages during the planned break."],
    ["Use active recall instead of only rereading", "After learning a concept, close the notes and retrieve the main ideas from memory. Explain the topic aloud, write a short summary on a blank page or answer questions without looking at the solution. Then check your notes and correct what you missed.", "Write five questions about the topic and answer them without notes."],
    ["Space your revision across days", "Revisit important material more than once, with time between sessions. For example, review a topic the next day, a few days later and again the following week. Adjust the schedule based on how difficult the material is and how much you can recall.", "Keep a revision checklist so you know what to revisit today."],
    ["Practise one task at a time", "Switching between lectures, chats, coding problems and social media makes it harder to stay engaged. Choose one task for the current block. If another thought appears, write it on a small “later” list and return to the work in front of you.", "Keep a distraction note beside your desk instead of opening another tab."],
    ["Protect recovery and sleep", "A focused routine also needs recovery. Keep a reasonably consistent sleep schedule, take breaks and avoid turning every study session into a marathon. At the end of the day, choose the first task for tomorrow so you can begin without spending time deciding what to do.", "Before closing your books, write tomorrow’s first task on a sticky note."]
  ];

  return (
    <div className="ui-page">
      <BlogSEO article />
      <article className="mx-auto max-w-3xl">
        <Link to="/blog" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold"><ArrowLeft size={16} /> All articles</Link>
        <span className="ui-badge">Study Skills</span>
        <h1 className="mt-4">{ARTICLE_TITLE}</h1>
        <p className="mt-4 text-lg text-muted">{ARTICLE_DESCRIPTION}</p>
        <div className="my-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
          <span>Insight Study Editorial</span>
          <span className="inline-flex items-center gap-1"><CalendarDays size={15} /> December 30, 2026</span>
          <span className="inline-flex items-center gap-1"><Clock3 size={15} /> 8 min read</span>
        </div>
        <div className="mb-8 flex min-h-48 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-100 via-sky-100 to-cyan-100 p-8 text-center dark:from-slate-800 dark:via-indigo-950 dark:to-slate-900">
          <span className="text-5xl" aria-hidden="true">🧠</span>
          <p className="mt-3 text-sm font-semibold tracking-[.18em] text-slate-700 dark:text-slate-200">BUILD YOUR FOCUS</p>
        </div>
        <div className="ui-prose max-w-none">
          <p>Learning how to focus while studying is not about forcing yourself to sit at a desk for hours. It is about making the next useful action clear, reducing avoidable interruptions and choosing study methods that require you to work with the information.</p>
          <p>You do not need to change your entire routine today. Choose two techniques, use them for a week and adjust based on what helps you complete meaningful work.</p>
          <h2>7 practical ways to improve study focus</h2>
          {techniques.map(([heading, explanation, tip], index) => (
            <section key={heading}>
              <h2>{index + 1}. {heading}</h2>
              <p>{explanation}</p>
              <blockquote><strong>Try this:</strong> {tip}</blockquote>
            </section>
          ))}
          <h2>A simple 90-minute study routine</h2>
          <ol>
            <li><strong>5 minutes:</strong> Choose one outcome and prepare your desk.</li>
            <li><strong>35 minutes:</strong> Study one topic with your phone out of reach.</li>
            <li><strong>10 minutes:</strong> Take a proper break and move around.</li>
            <li><strong>30 minutes:</strong> Solve questions or practise active recall.</li>
            <li><strong>10 minutes:</strong> Review what you learned and plan the next session.</li>
          </ol>
          <h2>What if you still cannot focus?</h2>
          <p>Do not turn one distracted session into a judgement about yourself. Make the task smaller until it feels possible to start: read two pages, solve one question or revise one concept for ten minutes. If your attention keeps slipping, check whether you are tired, hungry, stressed or unsure what the task requires.</p>
          <h2>Keep learning with Insight Study</h2>
          <p>Build a consistent learning routine with our <Link to="/leetcode/top-interview-150">LeetCode Top Interview 150 practice</Link>, explore <Link to="/pyq-solutions">solved previous-year questions</Link> or review our <Link to="/notes/class10">Class 10 study notes</Link>.</p>
          <h2>Final takeaway</h2>
          <p>Effective studying is not about spending the maximum possible time at a desk. It is about giving one meaningful task your attention, testing what you know, revisiting it over time and recovering well. Start with one focused block today. A repeatable routine is more useful than a perfect timetable you never follow.</p>
        </div>
        <div className="my-8 border-y border-border py-5">
          <p className="font-semibold">Enjoyed this article?</p>
          <p className="mt-1 text-sm text-muted">Share these study techniques with a friend who is preparing for exams.</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <a className="ui-btn ui-btn-secondary" href={`https://wa.me/?text=${encodeURIComponent(ARTICLE_TITLE + " " + SITE + ARTICLE_PATH)}`} target="_blank" rel="noreferrer">Share on WhatsApp</a>
            <a className="ui-btn ui-btn-secondary" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(SITE + ARTICLE_PATH)}`} target="_blank" rel="noreferrer">Share on LinkedIn</a>
          </div>
        </div>
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold"><ArrowLeft size={16} /> Back to all articles</Link>
      </article>
    </div>
  );
}

export default function Blog() {
  const { slug } = useParams();
  return slug ? <BlogArticle /> : <BlogIndex />;
}
