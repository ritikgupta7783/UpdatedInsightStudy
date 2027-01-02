import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, Copy, ExternalLink, Moon, Sun } from "lucide-react";
import FrameAnimator from "./FrameAnimator.jsx";
import PageSEO from "./PageSEO.jsx";
import { allProblems } from "../../data/leetcode/topInterview150.js";

const languages = { cpp: "C++", python: "Python", java: "Java", javascript: "JavaScript" };
const tokenPattern = /(\/\/[^\n]*|#[^\n]*|"[^"\n]*"|'[^'\n]*'|\b[A-Za-z_]\w*\b|\b\d+\b)/g;
const keywords = new Set("class public private void int if else elif while for return new def self None True False List var let const function true false null static boolean bool vector string String of in and or not break continue auto".split(" "));
const tokenClass = token => token.startsWith("//") || token.startsWith("#") ? "text-slate-400 italic" : /^["']/.test(token) ? "text-emerald-300" : keywords.has(token) ? "text-sky-300" : /^\d+$/.test(token) ? "text-amber-300" : undefined;

const read = (key, fallback) => { try { return localStorage.getItem(key) || fallback; } catch { return fallback; } };
const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* storage may be unavailable */ } };

const anchor = title => title.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "");
const jumps = ["Examples", "Try it yourself", "How to think", "Brute force", "Optimized approach", "Common mistakes", "Revision card"];
const Section = ({ title, children }) => <section id={anchor(title)} className="scroll-mt-24 border-b border-[var(--lc-border)] py-8"><h2 className="mb-4 text-2xl font-bold">{title}</h2>{children}</section>;
const List = ({ items, ordered }) => {
  const Tag = ordered ? "ol" : "ul";
  return <Tag className={`${ordered ? "list-decimal" : "list-disc"} space-y-2 pl-6`}>{items.map(item => <li key={item}>{item}</li>)}</Tag>;
};

// A simple table. It scrolls sideways on narrow screens.
const Table = ({ head, rows }) => (
  <div className="overflow-x-auto"><table className="w-full text-left text-sm">
    <thead><tr>{head.map(cell => <th key={cell} className="p-2">{cell}</th>)}</tr></thead>
    <tbody>{rows.map((cells, index) => <tr key={index} className="border-t border-[var(--lc-border)] align-top">{cells.map((cell, i) => <td key={i} className="whitespace-pre-wrap p-2">{cell}</td>)}</tr>)}</tbody>
  </table></div>
);

function Code({ code, language, setLanguage, label }) {
  const [copied, setCopied] = useState(false);
  const text = code[language].trim();
  async function copy() {
    try { await navigator.clipboard.writeText(text); setCopied(true); window.setTimeout(() => setCopied(false), 1500); } catch { setCopied(false); }
  }
  return (
    <div className="mt-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label={`Language for ${label}`}>
        {Object.entries(languages).map(([key, name]) => <button key={key} type="button" aria-pressed={language === key} onClick={() => setLanguage(key)} className={`ui-btn ${language === key ? "ui-btn-primary" : "ui-btn-secondary"}`}>{name}</button>)}
      </div>
      <div className="mt-3 overflow-hidden rounded-xl bg-code-bg text-code-text">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-sm">
          <span>{languages[language]} · {label}</span>
          <button type="button" onClick={copy} className="flex min-h-11 items-center gap-2 px-2">{copied ? <Check size={15} /> : <Copy size={15} />} {copied ? "Copied" : "Copy"}</button>
        </div>
        <pre className="overflow-x-auto p-4 text-sm leading-6"><code>{text.split(tokenPattern).map((token, index) => <span key={index} className={tokenClass(token)}>{token}</span>)}</code></pre>
      </div>
    </div>
  );
}

function Approach({ approach, args, language, setLanguage, label }) {
  const frames = useMemo(() => approach.trace(...structuredClone(args)).frames, [approach, args]);
  return (
    <>
      <p>{approach.idea}</p>
      {approach.structures && <p className="mt-2"><b>Data structures:</b> {approach.structures}</p>}
      <div className="mt-4"><List items={approach.steps} ordered /></div>
      <FrameAnimator frames={frames} title={`${label} animation`} />
      <details className="rounded-xl border border-[var(--lc-border)] p-3">
        <summary className="cursor-pointer font-bold">Full dry run with reasons</summary>
        <div className="ui-table-wrap"><table className="mt-3 w-full text-left text-sm">
          <thead><tr><th className="p-2">Step</th><th className="p-2">Action</th><th className="p-2">Why</th></tr></thead>
          <tbody>{frames.map((frame, index) => <tr key={index} className="border-t border-[var(--lc-border)] align-top"><td className="p-2">{index + 1}</td><td className="p-2 font-semibold">{frame.action}</td><td className="p-2">{frame.note}</td></tr>)}</tbody>
        </table></div>
      </details>
      <Code code={approach.code} language={language} setLanguage={setLanguage} label={label} />
      <h3 className="mt-5 text-lg font-bold">How this code works</h3>
      <p className="mt-1">{approach.works}</p>
    </>
  );
}

export default function RichLesson({ lesson, slug }) {
  const [language, setLanguageState] = useState(() => { const saved = read("insightstudy-lc-language", "cpp"); return languages[saved] ? saved : "cpp"; });
  const [theme, setTheme] = useState(() => read("insightstudy-lc-theme", "system"));
  const [systemDark, setSystemDark] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  const [hints, setHints] = useState(0);
  const [clear, setClear] = useState(() => read(`insightstudy-feedback-${lesson.id}`, ""));
  const setLanguage = value => { setLanguageState(value); save("insightstudy-lc-language", value); };
  const chooseTheme = value => { setTheme(value); save("insightstudy-lc-theme", value); };
  const chooseClear = value => { setClear(value); save(`insightstudy-feedback-${lesson.id}`, value); };

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSystemDark(media.matches);
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  const published = allProblems.filter(problem => problem.available);
  const position = published.findIndex(problem => problem.id === lesson.id);
  const meta = published[position];
  const previous = published[position - 1];
  const next = published[position + 1];
  const related = published.filter(problem => lesson.related.includes(problem.id));
  const path = `/leetcode/top-interview-150/${slug}`;
  const resolved = theme === "system" ? (systemDark ? "dark" : "light") : theme;
  const [first] = lesson.examples;
  // Where spaces matter, show each one as a dot so students can count them.
  const output = value => (lesson.showSpaces ? JSON.stringify(value).replaceAll(" ", "·") : JSON.stringify(value));

  return (
    <main data-theme={resolved} className="lc-page min-h-screen px-4 py-6 text-[17px] leading-7" style={{ "--lc-panel": "var(--color-surface)", "--lc-muted": "var(--color-muted)", "--lc-accent": "var(--color-primary)", "--lc-border": "var(--color-border)", "--lc-soft": "var(--color-surface-soft)" }}>
      <PageSEO title={`LeetCode ${lesson.id} ${meta.title}: Animated Solution | Insight Study`} description={`${meta.title} explained for beginners with hints, animations, dry run, complexity and C++, Python, Java and JavaScript code.`} path={path} keywords={[`LeetCode ${lesson.id} solution`, meta.title, lesson.pattern]} />
      <article className="mx-auto max-w-[760px]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
            <Link to="/">Home</Link><span aria-hidden="true">/</span>
            <Link to="/leetcode">LeetCode</Link><span aria-hidden="true">/</span>
            <Link to="/leetcode/top-interview-150" className="inline-flex min-h-11 items-center gap-1 font-semibold"><ArrowLeft size={14} /> Top Interview 150</Link>
          </nav>
          <div role="group" aria-label="Color theme" className="flex gap-1">
            {[["system", "Auto"], ["light", <Sun key="s" size={16} aria-label="Light" />], ["dark", <Moon key="m" size={16} aria-label="Dark" />]].map(([key, content]) => <button key={key} type="button" aria-pressed={theme === key} onClick={() => chooseTheme(key)} className={`ui-btn ${theme === key ? "ui-btn-primary" : "ui-btn-secondary"}`}>{content}</button>)}
          </div>
        </div>
        <header className="border-b border-[var(--lc-border)] py-6">
          <p className="text-sm font-semibold text-[var(--lc-muted)]">#{lesson.id} · {meta.difficulty} · {meta.topic} · Pattern: {lesson.pattern}</p>
          <h1 className="mt-2">{meta.title}</h1>
          <a href={`https://leetcode.com/problems/${slug}/`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold">Original problem on LeetCode <ExternalLink size={15} /></a>
        </header>
        <nav aria-label="On this page" className="flex flex-wrap gap-2 border-b border-[var(--lc-border)] py-3">
          {jumps.map(title => <a key={title} href={`#${anchor(title)}`} className="ui-btn ui-btn-secondary">{title}</a>)}
        </nav>
        {lesson.intro && (
          <Section title="What you will learn">
            <p>{lesson.intro.learn}</p>
            <p className="mt-2"><b>Before you start:</b> {lesson.intro.prerequisites}</p>
            <p><b>Estimated solving time:</b> {lesson.intro.time}</p>
          </Section>
        )}
        <Section title="The problem in simple words">
          <p>{lesson.problem}</p>
          {lesson.understand && <dl className="mt-3 space-y-2">{lesson.understand.map(([term, text]) => <div key={term}><dt className="font-bold">{term}</dt><dd>{text}</dd></div>)}</dl>}
        </Section>
        <Section title="Examples">
          {lesson.examples.map((example, index) => (
            <div key={index} className="mb-3 rounded-xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4">
              <p className="break-words"><b>Input:</b> <code>{lesson.params.map(([name], i) => `${name} = ${JSON.stringify(example.args[i])}`).join(", ")}</code></p>
              <p className="whitespace-pre-wrap break-words"><b>Output:</b> <code>{output(example.expected)}</code></p>
              {lesson.showSpaces && <p className="text-sm text-[var(--lc-muted)]">Each · is one space.</p>}
              <p className="mt-1 text-[var(--lc-muted)]">{example.note}</p>
            </div>
          ))}
        </Section>
        <Section title="Constraints and what they tell us"><List items={lesson.constraints} /></Section>
        <Section title="Try it yourself">
          <ol className="space-y-2">{lesson.hints.slice(0, hints).map((hint, index) => <li key={hint} className="rounded-xl bg-[var(--lc-soft)] p-3"><b>Hint {index + 1}:</b> {hint}</li>)}</ol>
          {hints < lesson.hints.length && <button type="button" className="ui-btn ui-btn-secondary mt-3" onClick={() => setHints(hints + 1)}>Show hint {hints + 1}</button>}
        </Section>
        <Section title="How to think">
          <p><b>Question:</b> {lesson.question}</p>
          <p className="mt-2"><b>Observation:</b> {lesson.observation}</p>
          {lesson.engineer && <><h3 className="mt-5 text-lg font-bold">Think like an engineer</h3><div className="mt-2"><List items={lesson.engineer} /></div></>}
        </Section>
        <Section title="Brute force"><Approach approach={lesson.brute} args={first.args} language={language} setLanguage={setLanguage} label="Brute force" /><p className="mt-4"><b>Why improve it:</b> {lesson.brute.improve}</p></Section>
        {lesson.optimize && <Section title="Finding the improvement"><List items={lesson.optimize} /></Section>}
        <Section title="Optimized approach"><Approach approach={lesson.optimized} args={first.args} language={language} setLanguage={setLanguage} label="Optimized" /><h3 className="mt-5 text-lg font-bold">Why it is correct</h3><p className="mt-1">{lesson.optimized.correct}</p></Section>
        {lesson.dryTable && <Section title="Worked dry run"><p className="mb-3">{lesson.dryTable.caption}</p><Table head={lesson.dryTable.head} rows={lesson.dryTable.rows} /></Section>}
        {lesson.alternative && <Section title="Another way to solve it"><p>{lesson.alternative}</p></Section>}
        <Section title="Time and space">
          <div className="ui-table-wrap"><table className="w-full text-left">
            <thead><tr><th className="p-2">Approach</th><th className="p-2">Time</th><th className="p-2">Extra space</th></tr></thead>
            <tbody>{[["Brute force", lesson.brute], ["Optimized", lesson.optimized]].map(([name, approach]) => <tr key={name} className="border-t border-[var(--lc-border)]"><td className="p-2">{name}</td><td className="p-2">{approach.time}</td><td className="p-2">{approach.space}</td></tr>)}</tbody>
          </table></div>
          {lesson.complexity && <div className="mt-4"><List items={lesson.complexity} /></div>}
        </Section>
        <Section title="Edge cases">{lesson.tests ? <Table head={["Case", "Input", "Expected"]} rows={lesson.tests.map(([name, args, expected]) => [name, args.map(value => JSON.stringify(value)).join(", "), output(expected)])} /> : <List items={lesson.edges} />}</Section>
        <Section title="Common mistakes"><List items={lesson.mistakes} /></Section>
        {lesson.patternGuide && (
          <Section title="Recognise the pattern">
            <h3 className="text-lg font-bold">Clues</h3><div className="mt-2"><List items={lesson.patternGuide.clues} /></div>
            <p className="mt-3"><b>Use it when:</b> {lesson.patternGuide.when}</p>
            <p className="mt-2"><b>Do not use it when:</b> {lesson.patternGuide.whenNot}</p>
          </Section>
        )}
        <Section title="Revision card">
          {lesson.revision
            ? <dl className="space-y-2 rounded-xl bg-[var(--lc-soft)] p-4">{lesson.revision.map(([term, text]) => <div key={term}><dt className="inline font-bold">{term}: </dt><dd className="inline">{text}</dd></div>)}</dl>
            : <p className="rounded-xl bg-[var(--lc-soft)] p-4 font-semibold">{lesson.takeaway}</p>}
        </Section>
        <Section title="Say this in an interview">
          <p>{lesson.interview}</p>
          {lesson.interviewer && <><p className="mt-3"><b>What is being tested:</b> {lesson.interviewer.testing}</p><h3 className="mt-4 text-lg font-bold">Follow-up questions</h3><div className="mt-2"><List items={lesson.interviewer.followUps} /></div></>}
        </Section>
        <Section title="Practice next">
          <p>{lesson.practice}</p>
          {related.length > 0 && <ul className="mt-3 flex flex-wrap gap-2">{related.map(problem => <li key={problem.id}><Link className="ui-btn ui-btn-secondary" to={`/leetcode/top-interview-150/${problem.slug}`}>{problem.title}</Link></li>)}</ul>}
        </Section>
        <div className="py-6">
          <p className="font-bold">Was this clear?</p>
          <div className="mt-2 flex gap-2">{["Yes", "No"].map(value => <button key={value} type="button" aria-pressed={clear === value} onClick={() => chooseClear(value)} className={`ui-btn ${clear === value ? "ui-btn-primary" : "ui-btn-secondary"}`}>{value}</button>)}</div>
          {clear && <p className="mt-2 text-sm text-[var(--lc-muted)]">Saved in this browser only.</p>}
          <a className="mt-3 inline-flex min-h-11 items-center underline" href={`mailto:insightstudy.in.info@gmail.com?subject=${encodeURIComponent(`Mistake in LeetCode ${lesson.id}`)}`}>Report a mistake</a>
          <nav className="mt-4 flex flex-wrap justify-between gap-3" aria-label="Previous and next problem">
            {previous ? <Link to={`/leetcode/top-interview-150/${previous.slug}`} className="font-semibold">← {previous.title}</Link> : <span />}
            {next && <Link to={`/leetcode/top-interview-150/${next.slug}`} className="font-semibold">{next.title} →</Link>}
          </nav>
        </div>
      </article>
    </main>
  );
}
