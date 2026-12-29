import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, ChevronDown, ChevronUp, Copy, ExternalLink, Moon, Sun } from "lucide-react";
import { problem, snippets, codeNotes } from "../data/leetcode/removeElement.js";
import RemoveElementVisualizer from "../components/leetcode/RemoveElementVisualizer.jsx";

const languages = { cpp: "C++", python: "Python", java: "Java", javascript: "JavaScript" };
const keywords = /^(class|public|private|void|int|if|else|while|for|return|new|def|self|None|List|var|let|const|function|true|false|null|static|final|range|len)$/;

function Meta() {
  useEffect(() => {
    document.title = "27. Remove Element — Explained | Insight Study";
    let description = document.querySelector('meta[name="description"]');
    if (!description) { description = document.createElement("meta"); description.name = "description"; document.head.appendChild(description); }
    description.content = "Learn LeetCode 27: Remove Element with beginner-friendly explanations, step-by-step animations, dry runs and four language solutions.";
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
    canonical.href = "https://insightstudy.in/leetcode/top-interview-150/remove-element";
  }, []);
  return null;
}
function HighlightedCode({ value }) {
  const tokens = value.split(/(\/\/[^\n]*|#[^\n]*|"[^"]*"|'[^']*'|\b(?:class|public|private|void|int|if|else|while|for|return|new|def|self|None|List|var|let|const|function|true|false|null|static|final|range|len)\b|\b\d+\b)/g);
  return <code>{tokens.map((token, index) => {
    const color = token.startsWith("//") || token.startsWith("#") ? "text-slate-400" : token.startsWith('"') || token.startsWith("'") ? "text-emerald-300" : keywords.test(token) ? "text-sky-300" : /^\d+$/.test(token) ? "text-amber-300" : "";
    return <span key={index} className={color}>{token}</span>;
  })}</code>;
}
function CodePanel({ method, language }) {
  const [copied, setCopied] = useState(false);
  const code = snippets[method][language];
  async function copyCode() {
    try { await navigator.clipboard.writeText(code); setCopied(true); window.setTimeout(() => setCopied(false), 1500); }
    catch { setCopied(false); }
  }
  return <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-code)] text-slate-100">
    <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-xs"><span>{languages[language]} · {method === "brute" ? "Brute force" : "Optimized"}</span><button type="button" onClick={copyCode} className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-white/10" aria-label="Copy code">{copied ? <Check size={15}/> : <Copy size={15}/>} {copied ? "Copied" : "Copy code"}</button></div>
    <pre className="max-h-[34rem] overflow-auto p-4 text-[13px] leading-6 sm:text-sm"><HighlightedCode value={code}/></pre>
  </div>;
}
function Section({ title, children }) {
  return <section className="scroll-mt-8 border-b border-[var(--lc-border)] py-8 sm:py-10"><h2 className="mb-4 text-2xl font-extrabold tracking-tight sm:text-[1.7rem]">{title}</h2>{children}</section>;
}
function HintStack() {
  const [active, setActive] = useState(-1);
  return <div className="space-y-3">{problem.hints.map((hint, index) => <div key={hint.title} className="overflow-hidden rounded-xl border border-[var(--lc-border)]">
    <button type="button" onClick={() => setActive(current => current === index ? -1 : index)} aria-expanded={active === index} className="flex w-full items-center justify-between gap-3 p-4 text-left text-sm font-semibold"><span>Hint {index + 1}: {hint.title}</span>{active === index ? <ChevronUp size={17}/> : <ChevronDown size={17}/>}</button>
    {active === index && <p className="border-t border-[var(--lc-border)] bg-[var(--lc-soft)] p-4 text-sm leading-6">{hint.text}</p>}
  </div>)}</div>;
}
function ThemeControl({ choice, setChoice }) {
  return <div className="flex items-center gap-1 rounded-xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-1" aria-label="Color theme">
    <button type="button" onClick={() => setChoice("system")} aria-pressed={choice === "system"} className={`rounded-lg px-2 py-1.5 text-xs ${choice === "system" ? "lc-theme-active" : ""}`} title="Follow system">Auto</button>
    <button type="button" onClick={() => setChoice("light")} aria-pressed={choice === "light"} className={`rounded-lg px-2 py-1.5 ${choice === "light" ? "lc-theme-active" : ""}`} title="Light theme"><Sun size={15}/></button>
    <button type="button" onClick={() => setChoice("dark")} aria-pressed={choice === "dark"} className={`rounded-lg px-2 py-1.5 ${choice === "dark" ? "lc-theme-active" : ""}`} title="Dark theme"><Moon size={15}/></button>
  </div>;
}

export default function RemoveElementProblem() {
  const [method, setMethod] = useState("optimized");
  const [language, setLanguage] = useState(() => { try { return window.localStorage.getItem("insightstudy-lc-language") || "cpp"; } catch { return "cpp"; } });
  const [themeChoice, setThemeChoice] = useState(() => { try { return window.localStorage.getItem("insightstudy-lc-theme") || "system"; } catch { return "system"; } });
  const [systemDark, setSystemDark] = useState(false);
  const [solutionOpen, setSolutionOpen] = useState(false);
  const theme = themeChoice === "system" ? (systemDark ? "dark" : "light") : themeChoice;

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSystemDark(media.matches);
    update(); media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);
  useEffect(() => { try { window.localStorage.setItem("insightstudy-lc-theme", themeChoice); } catch { /* storage may be unavailable */ } }, [themeChoice]);
  useEffect(() => { try { window.localStorage.setItem("insightstudy-lc-language", language); } catch { /* storage may be unavailable */ } }, [language]);

  return <main data-theme={theme} className="lc-page min-h-screen px-4 py-6 text-[17px] leading-7 sm:px-6 sm:py-10" style={{ "--lc-bg": theme === "dark" ? "#0F172A" : "#FFFFFF", "--lc-panel": theme === "dark" ? "#111E33" : "#FFFFFF", "--lc-code": theme === "dark" ? "#020617" : "#1F2937", "--lc-text": theme === "dark" ? "#E5E7EB" : "#1F2937", "--lc-muted": theme === "dark" ? "#A7B2C4" : "#64748B", "--lc-accent": theme === "dark" ? "#FB923C" : "#C2410C", "--lc-border": theme === "dark" ? "#334155" : "#E5E7EB", "--lc-soft": theme === "dark" ? "#17263D" : "#F8FAFC", "--lc-compare": theme === "dark" ? "#1E3A5F" : "#DBEAFE", "--lc-compare-text": theme === "dark" ? "#DBEAFE" : "#172554", "--lc-write": theme === "dark" ? "#7C2D12" : "#FFEDD5", "--lc-write-text": theme === "dark" ? "#FFF7ED" : "#7C2D12" }}>
    <Meta/>
    <article className="mx-auto max-w-[700px]">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3"><Link to="/leetcode/top-interview-150" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--lc-muted)] hover:text-[var(--lc-accent)]"><ArrowLeft size={16}/> Top Interview 150</Link><ThemeControl choice={themeChoice} setChoice={setThemeChoice}/></div>
      <header className="border-b border-[var(--lc-border)] pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold"><span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-900">Easy</span><span className="rounded-full border border-[var(--lc-border)] px-3 py-1">Problem #27</span><span className="rounded-full border border-[var(--lc-border)] px-3 py-1">Array · Two Pointers</span></div>
        <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-5xl">{problem.title}</h1>
        <a href={problem.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--lc-accent)] underline-offset-4 hover:underline">Open original LeetCode problem <ExternalLink size={15}/></a>
      </header>

      <Section title="The problem, in simple words">
        <p>{problem.description}</p>
        <div className="mt-4 rounded-xl border-l-4 border-[var(--lc-accent)] bg-[var(--lc-soft)] p-4 text-sm leading-6"><b>Important:</b> The array does not need to become shorter. Return k, and make sure only the first k positions contain the values you keep. The rest can be anything.</div>
      </Section>

      <Section title="Examples">
        <div className="rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4 sm:p-5">
          <p className="font-bold">Example 1 · Explained</p>
          <p className="mt-3 text-sm"><b>Input</b></p><pre className="mt-1 overflow-x-auto rounded-lg bg-[var(--lc-soft)] p-3 text-sm">nums = [3, 2, 2, 3], val = 3</pre>
          <p className="mt-3 text-sm"><b>What do we keep?</b> The two values equal to 2. Both values equal to 3 are ignored.</p>
          <p className="mt-2 text-sm"><b>Output</b></p><pre className="mt-1 overflow-x-auto rounded-lg bg-[var(--lc-soft)] p-3 text-sm">k = 2, nums = [2, 2, _, _]</pre>
          <p className="mt-2 text-sm text-[var(--lc-muted)]">The first two positions are the answer. The last two positions are not checked.</p>
        </div>
        {problem.examples.slice(1).map((example, index) => <div key={example.input} className="mt-3 rounded-xl border border-[var(--lc-border)] p-4 text-sm"><b>Example {index + 2}</b><p className="mt-2 font-mono text-xs">{example.input}</p><p className="mt-1 font-mono">{example.output}</p><p className="mt-2 text-[var(--lc-muted)]">{example.explanation}</p></div>)}
      </Section>

      <Section title="Constraints: what do they tell us?">
        <div className="space-y-3">{problem.constraints.map(item => <div key={item.rule} className="grid gap-1 rounded-xl border border-[var(--lc-border)] p-3 sm:grid-cols-[minmax(0,1fr)_1.3fr] sm:gap-4"><code className="text-sm font-bold text-[var(--lc-accent)]">{item.rule}</code><p className="text-sm text-[var(--lc-muted)]">{item.meaning}</p></div>)}</div>
      </Section>

      <Section title="Try it yourself">
        <p className="mb-4 text-sm text-[var(--lc-muted)]">Open one hint at a time. Try to solve the problem before reading the approach.</p><HintStack/>
      </Section>

      <Section title="How to think">
        <div className="space-y-4"><div><h3 className="font-bold">Question</h3><p className="mt-1 text-sm">{problem.question}</p></div><div><h3 className="font-bold">Observation</h3><p className="mt-1 text-sm">{problem.observation}</p></div><div><h3 className="font-bold">Idea</h3><p className="mt-1 text-sm">{problem.idea}</p></div></div>
        <div className="mt-5 overflow-hidden rounded-xl border border-[var(--lc-border)]"><button type="button" onClick={() => setSolutionOpen(open => !open)} aria-expanded={solutionOpen} className="flex w-full items-center justify-between gap-3 p-4 text-left font-bold"><span>Reveal the key insight</span>{solutionOpen ? <ChevronUp size={18}/> : <ChevronDown size={18}/>}</button>{solutionOpen && <p className="border-t border-[var(--lc-border)] bg-[var(--lc-soft)] p-4 text-sm leading-6">{problem.reveal}</p>}</div>
      </Section>

      <Section title="Brute force: delete and shift">
        <p>For every match, remove it by shifting all later values one position left. This is easy to understand, but one deletion can move many values.</p>
        <h3 className="mt-5 font-bold">Steps</h3><ol className="mt-2 list-decimal space-y-2 pl-6 text-sm">{problem.bruteSteps.map(step => <li key={step}>{step}</li>)}</ol>
        <RemoveElementVisualizer mode="brute" title="Brute-force animation"/>
        <h3 className="mt-5 font-bold">Dry run</h3><div className="mt-2 overflow-x-auto rounded-xl border border-[var(--lc-border)]"><table className="w-full min-w-[520px] text-left text-sm"><thead className="bg-[var(--lc-soft)]"><tr>{["Step","nums","Active length","Why?"].map(x => <th key={x} className="p-3">{x}</th>)}</tr></thead><tbody>{problem.bruteRun.map(row => <tr key={row.step} className="border-t border-[var(--lc-border)]"><td className="p-3">{row.step}</td><td className="p-3 font-mono">{row.array}</td><td className="p-3">{row.length}</td><td className="p-3">{row.why}</td></tr>)}</tbody></table></div>
        <p className="mt-4 rounded-xl bg-[var(--lc-soft)] p-4 text-sm"><b>Why improve it?</b> Shifting repeats work. Instead, we can scan once and overwrite positions that are already safe to reuse.</p>
      </Section>

      <Section title="Optimized: read and write pointers">
        <p>Scan from left to right. Keep every value that is not val by writing it into the next available position at the front.</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">{problem.pointers.map(pointer => <div key={pointer.name} className="rounded-xl border border-[var(--lc-border)] p-3"><code className="font-bold text-[var(--lc-accent)]">{pointer.name}</code><p className="mt-1 text-sm">{pointer.meaning}</p></div>)}</div>
        <h3 className="mt-5 font-bold">Steps</h3><ol className="mt-2 list-decimal space-y-2 pl-6 text-sm">{problem.optimizedSteps.map(step => <li key={step}>{step}</li>)}</ol>
        <RemoveElementVisualizer mode="optimized" title="Read/write pointer animation"/>
        <h3 className="mt-5 font-bold">Dry run with the reason</h3><div className="mt-2 overflow-x-auto rounded-xl border border-[var(--lc-border)]"><table className="w-full min-w-[620px] text-left text-sm"><thead className="bg-[var(--lc-soft)]"><tr>{["read","write","Value","Action","Array after step","Why?"].map(x => <th key={x} className="p-3">{x}</th>)}</tr></thead><tbody>{problem.optimizedRun.map((row, index) => <tr key={index} className="border-t border-[var(--lc-border)]"><td className="p-3">{row.read}</td><td className="p-3">{row.write}</td><td className="p-3">{row.value}</td><td className="p-3">{row.action}</td><td className="p-3 font-mono">{row.array}</td><td className="p-3">{row.why}</td></tr>)}</tbody></table></div>
        <div className="mt-5 rounded-xl border-l-4 border-emerald-600 bg-[var(--lc-soft)] p-4 text-sm"><b>Why is it correct?</b><p className="mt-1">Before each read step, the prefix before write contains exactly the values we have kept so far. If the current value is val, skipping it keeps that prefix unchanged. Otherwise, writing it at write adds exactly one valid value. Therefore, after the scan, the first write positions contain every value that is not val, and write is their count.</p></div>
      </Section>

      <Section title="Code solutions">
        <p className="text-sm text-[var(--lc-muted)]">Choose an approach and a language. Your language choice is saved on this device.</p>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Approach"><button type="button" onClick={() => setMethod("brute")} aria-pressed={method === "brute"} className={`lc-tab ${method === "brute" ? "lc-tab-active" : ""}`}>Brute force</button><button type="button" onClick={() => setMethod("optimized")} aria-pressed={method === "optimized"} className={`lc-tab ${method === "optimized" ? "lc-tab-active" : ""}`}>Optimized</button></div>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Programming language">{Object.entries(languages).map(([key, label]) => <button type="button" key={key} onClick={() => setLanguage(key)} aria-pressed={language === key} className={`lc-tab ${language === key ? "lc-tab-active" : ""}`}>{label}</button>)}</div>
        <CodePanel method={method} language={language}/>
        <h3 className="mt-5 font-bold">How this code works</h3><ul className="mt-2 list-disc space-y-2 pl-6 text-sm">{codeNotes[method].map(note => <li key={note}>{note}</li>)}</ul>
      </Section>

      <Section title="Time and space complexity">
        <p className="mb-3 text-sm">Time complexity describes how work grows with n, the array length. Auxiliary space means extra memory beyond the input array.</p>
        <div className="overflow-x-auto rounded-xl border border-[var(--lc-border)]"><table className="w-full min-w-[480px] text-left text-sm"><thead className="bg-[var(--lc-soft)]"><tr>{["Approach","Time","Auxiliary space","Reason"].map(x => <th key={x} className="p-3">{x}</th>)}</tr></thead><tbody>{problem.complexity.map(row => <tr key={row.name} className="border-t border-[var(--lc-border)]"><td className="p-3 font-semibold">{row.name}</td><td className="p-3 font-mono">{row.time}</td><td className="p-3 font-mono">{row.space}</td><td className="p-3">{row.reason}</td></tr>)}</tbody></table></div>
      </Section>

      <Section title="Edge cases, mistakes and revision">
        <h3 className="font-bold">Edge cases</h3><ul className="mt-2 list-disc space-y-2 pl-6 text-sm">{problem.edgeCases.map(item => <li key={item}>{item}</li>)}</ul>
        <h3 className="mt-5 font-bold">Common mistakes</h3><ul className="mt-2 list-disc space-y-2 pl-6 text-sm">{problem.mistakes.map(item => <li key={item}>{item}</li>)}</ul>
        <div className="mt-5 rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-soft)] p-5"><p className="text-xs font-bold uppercase tracking-wider text-[var(--lc-accent)]">Revision card</p><p className="mt-2 font-bold">read scans; write counts the values we keep.</p><p className="mt-1 text-sm">Time: O(n) · Extra space: O(1)</p><p className="mt-2 text-sm text-[var(--lc-muted)]">Remember: return the new logical length, not a new array.</p></div>
        <h3 className="mt-5 font-bold">Explain it in an interview</h3><p className="mt-2 text-sm leading-7">{problem.interviewExplanation}</p>
        <h3 className="mt-5 font-bold">Practice question</h3><p className="mt-2 text-sm">{problem.practiceQuestion}</p>
      </Section>

      <div className="flex flex-wrap items-center justify-between gap-4 py-8 text-sm"><a href="https://github.com/ritikgupta7783/UpdatedInsightStudy/issues/new" target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--lc-accent)] underline underline-offset-4">Report a mistake</a><nav className="flex flex-wrap gap-4"><a href="https://leetcode.com/problems/remove-duplicates-from-sorted-array/" target="_blank" rel="noopener noreferrer" className="text-[var(--lc-muted)] hover:text-[var(--lc-accent)]">← Previous: 88</a><a href="https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/" target="_blank" rel="noopener noreferrer" className="text-[var(--lc-muted)] hover:text-[var(--lc-accent)]">Next: 28 →</a></nav></div>
      <p className="border-t border-[var(--lc-border)] py-6 text-center text-xs text-[var(--lc-muted)]">Insight Study is independent and is not affiliated with, endorsed by, or sponsored by LeetCode.</p>
    </article>
    <style>{`
      .lc-page { background: var(--lc-bg); color: var(--lc-text); font-size: 17px; }
      .lc-control { display:inline-flex; align-items:center; gap:.4rem; border:1px solid var(--lc-border); border-radius:.65rem; padding:.45rem .7rem; font-size:.75rem; background:var(--lc-bg); color:var(--lc-text); }
      .lc-control:disabled { opacity:.35; cursor:not-allowed; }
      .lc-tab { border:1px solid var(--lc-border); border-radius:999px; padding:.45rem .85rem; font-size:.8rem; background:var(--lc-panel); color:var(--lc-text); }
      .lc-tab-active { background:var(--lc-accent); border-color:var(--lc-accent); color:white; }
      .lc-theme-active { background:var(--lc-accent); color:white; }
      @media (prefers-reduced-motion: reduce) { *, *::before, *::after { scroll-behavior:auto !important; transition-duration:0.01ms !important; animation-duration:0.01ms !important; } }
    `}</style>
  </main>;
}
