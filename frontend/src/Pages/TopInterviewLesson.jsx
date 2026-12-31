import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { ArrowLeft, Check, ChevronDown, ChevronUp, Copy, ExternalLink, Moon, Sun, Play, Pause, RotateCcw, ThumbsUp, ThumbsDown } from "lucide-react";
import PageSEO from "../components/leetcode/PageSEO.jsx";
import { allProblems } from "../data/leetcode/topInterview150.js";
import RichLesson from "../components/leetcode/RichLesson.jsx";
import { richLessons } from "../data/leetcode/lessons/index.js";
import { lessons } from "../data/leetcode/topInterview150Lessons.js";

const languages = { cpp: "C++", python: "Python", java: "Java", javascript: "JavaScript" };
const sequence = [88,27,26,80,169,189,121,122,55,45,274,380,238,134,135,42,13,12,58,14,151,6,28,11,15,3,36,128,202,219,228,56,57,452,20];
const keywords = /^(class|public|private|void|int|if|else|while|for|return|new|def|self|None|List|var|let|const|function|true|false|null|static|final|Arrays|Math|boolean|bool|vector|unordered_map|Map|HashMap|return)$/;
const complexityById = {"3":["O(n²) time and O(min(n, alphabet)) space.","O(n) expected time and O(min(n, alphabet)) space.","O(n²) · O(min(n,Σ))","O(n) expected · O(min(n,Σ))"],"6":["O(n) time and O(n) extra space for row buffers.","O(n) time and O(n) output space for row strings.","O(n) · O(n)","O(n) · O(n) output"],"11":["O(n²) time and O(1) extra space.","O(n) time and O(1) extra space.","O(n²) · O(1)","O(n) · O(1)"],"12":["O(1) time and O(1) extra space for the bounded numeral range.","O(1) time and O(1) extra space.","O(1) · O(1)","O(1) · O(1)"],"13":["O(n) time, O(1) extra space.","O(n) time, O(1) extra space.","O(n) · O(1)","O(n) · O(1)"],"14":["O(S) time and O(1) auxiliary space, where S is total compared characters.","O(S) time and O(1) auxiliary space.","O(S) · O(1)","O(S) · O(1)"],"15":["O(n³) time and up to O(n³) space for unique triplets.","O(n²) time and O(1) auxiliary space excluding output.","O(n³) · output-dependent","O(n²) · O(1) auxiliary"],"20":["O(n²) time and O(n) extra space for repeated pair removal.","O(n) time and O(n) auxiliary stack space.","O(n²) · O(n)","O(n) · O(n) stack"],"28":["O(n × m) time and O(1) extra space for repeated matching.","O(n + m) time and O(m) auxiliary space using KMP.","O(nm) · O(1)","O(n + m) · O(m)"],"36":["O(81 × 9) time and O(1) space for a fixed 9×9 board.","O(81) expected time and O(1) space for a fixed 9×9 board.","O(81 × 9) · fixed O(1)","O(81) · fixed O(1)"],"42":["O(n²) time, O(1) extra space.","O(n) time, O(1) extra space.","O(n²) · O(1)","O(n) · O(1)"],"45":["O(n²) time, O(n) extra space.","O(n) time, O(1) extra space.","O(n²) · O(n)","O(n) · O(1)"],"55":["O(n²) time, O(n) extra space.","O(n) time, O(1) extra space.","O(n²) · O(n)","O(n) · O(1)"],"56":["O(n²) time and O(n) space for repeated overlap checks.","O(n log n) time and O(n) output space.","O(n²) · O(n)","O(n log n) · O(n) output"],"57":["O(n log n) time and O(n) output space.","O(n) time and O(n) output space.","O(n log n) · O(n) output","O(n) · O(n) output"],"58":["O(n) time and O(n) extra space when splitting the string.","O(n) time and O(1) extra space by scanning from the end.","O(n) · O(n)","O(n) · O(1)"],"121":["O(n²) time, O(1) extra space.","O(n) time, O(1) extra space.","O(n²) · O(1)","O(n) · O(1)"],"122":["O(2ⁿ) time, O(n) recursion space.","O(n) time, O(1) extra space.","O(2ⁿ) · O(n) stack","O(n) · O(1)"],"128":["O(n log n) time for sorting; sort-dependent auxiliary space.","O(n) expected time and O(n) auxiliary space for the hash set.","O(n log n) · sort-dependent","O(n) expected · O(n)"],"134":["O(n²) time, O(1) extra space.","O(n) time, O(1) extra space.","O(n²) · O(1)","O(n) · O(1)"],"135":["O(n) time, O(n) extra space for two arrays.","O(n) time, O(n) extra space for one array.","O(n) · O(n)","O(n) · O(n)"],"151":["O(n) time and O(n) output/storage space.","O(n) time; C++ O(1) auxiliary space, other languages O(n) output storage.","O(n) · O(n)","O(n) · language-dependent output"],"169":["O(n) time, O(n) extra space.","O(n) time, O(1) extra space.","O(n) · O(n)","O(n) · O(1)"],"189":["O(n × k) time, O(1) extra space.","O(n) time, O(1) extra space.","O(nk) · O(1)","O(n) · O(1)"],"202":["O(k) time and O(k) space using a hash set.","O(k) time and O(1) auxiliary space using Floyd's cycle detection.","O(k) · O(k)","O(k) · O(1)"],"219":["O(n × min(n,k)) time and O(1) extra space.","O(n) expected time and O(n) worst-case auxiliary space.","O(n min(n,k)) · O(1)","O(n) expected · O(n)"],"228":["O(n) time and O(n) output space in the worst case.","O(n) time and O(n) output space in the worst case.","O(n) · O(n) output","O(n) · O(n) output"],"238":["O(n²) time, O(1) extra space.","O(n) time, O(1) auxiliary space excluding output.","O(n²) · O(1)","O(n) · O(1) auxiliary"],"274":["O(n²) time, O(1) extra space.","O(n) time, O(n) extra space.","O(n²) · O(1)","O(n) · O(n)"],"380":["O(n) insertion/removal, O(1) random retrieval; O(n) space.","Average O(1) per operation; O(n) space.","O(n) insert/remove · O(1) random","Average O(1) per operation · O(n) space"],"452":["O(n²) time and O(n) auxiliary space using repeated earliest-end selection.","O(n log n) time and O(1) extra space excluding sort implementation details.","O(n²) · O(n)","O(n log n) · O(1) extra"]};
const getComplexity = id => complexityById[id] || ["See approach details.","See approach details.","—","—"];

function CodePanel({ code, language, method }) {
  const [copied,setCopied] = useState(false);
  const tokens = code.split(/(\/\/[^\n]*|#[^\n]*|"[^"]*"|'[^']*'|\b(?:class|public|private|void|int|if|else|while|for|return|new|def|self|None|List|var|let|const|function|true|false|null|static|final|Arrays|Math|boolean|bool|vector|unordered_map|Map|HashMap)\b|\b\d+\b)/g);
  async function copy(){ try { await navigator.clipboard.writeText(code); setCopied(true); window.setTimeout(()=>setCopied(false),1400); } catch { setCopied(false); } }
  return <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-code)] text-slate-100">
    <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-xs"><span>{languages[language]} · {method === "brute" ? "Baseline approach" : "Optimized approach"}</span><button type="button" onClick={copy} className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-white/10" aria-label="Copy code" aria-live="polite">{copied?<Check size={15}/>:<Copy size={15}/>} {copied?"Copied":"Copy code"}</button></div>
    <pre className="max-h-[34rem] overflow-auto p-4 text-[13px] leading-6 sm:text-sm"><code>{tokens.map((t,i)=><span key={i} className={t.startsWith("//")||t.startsWith("#")?"text-slate-400":t.startsWith('"')||t.startsWith("'")?"text-emerald-300":keywords.test(t)?"text-sky-300":/^\d+$/.test(t)?"text-amber-300":""}>{t}</span>)}</code></pre>
  </div>;
}

function Section({title,children}) { return <section className="scroll-mt-8 border-b border-[var(--lc-border)] py-8 sm:py-10"><h2 className="mb-4 text-2xl font-extrabold tracking-tight sm:text-[1.7rem]">{title}</h2>{children}</section>; }

function LanguageSelector({language,setLanguage}) { return <div className="my-5 flex flex-wrap gap-2" role="group" aria-label="Choose solution language">{Object.entries(languages).map(([key,label])=><button key={key} type="button" onClick={()=>setLanguage(key)} aria-pressed={language===key} className={`lc-control ${language===key?"lc-feedback-active":""}`}>{label}</button>)}</div>; }

function HintStack({ hints }) {
  const [active,setActive] = useState(-1);
  return <div className="space-y-3">{hints.map((h,i)=><div key={h.title} className="overflow-hidden rounded-xl border border-[var(--lc-border)]">
    <button type="button" onClick={()=>setActive(active===i?-1:i)} aria-expanded={active===i} className="flex w-full items-center justify-between gap-3 p-4 text-left text-sm font-semibold"><span>Hint {i+1}: {h.title}</span>{active===i?<ChevronUp size={17}/>:<ChevronDown size={17}/>}</button>
    {active===i&&<p className="border-t border-[var(--lc-border)] bg-[var(--lc-soft)] p-4 text-sm leading-6">{h.text}</p>}
  </div>)}</div>;
}

function StepVisualizer({ steps, title }) {
  const [step,setStep] = useState(0), [playing,setPlaying] = useState(false);
  const [reduced,setReduced] = useState(false);
  useEffect(()=>{const media=window.matchMedia("(prefers-reduced-motion: reduce)");const update=()=>setReduced(media.matches);update();media.addEventListener?.("change",update);return ()=>media.removeEventListener?.("change",update);},[]);
  useEffect(()=>{if(!playing)return;const timer=window.setInterval(()=>setStep(s=>{if(s>=steps.length-1){setPlaying(false);return s;}return s+1;}),reduced?1800:1100);return ()=>window.clearInterval(timer);},[playing,reduced,steps.length]);
  const frame=steps[step];
  return <div className="mt-5 rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4 sm:p-5">
    <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-bold">{title}</h3><span className="text-xs text-[var(--lc-muted)]">Step {step+1} / {steps.length}</span></div>
    <pre className="mt-4 overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-[var(--lc-border)] bg-[var(--lc-soft)] p-4 text-sm font-mono leading-6" aria-label="Current algorithm state">{frame.state}</pre>
    <p className="mt-4 min-h-14 rounded-xl bg-[var(--lc-soft)] p-3 text-sm leading-6" aria-live="polite">{frame.message}</p>
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <button type="button" className="lc-control" onClick={()=>{setPlaying(false);setStep(0);}}><RotateCcw size={15}/> Reset</button>
      <button type="button" className="lc-control" onClick={()=>{setPlaying(false);setStep(s=>Math.max(0,s-1));}} disabled={step===0}>Previous</button>
      <button type="button" className="lc-control" onClick={()=>{setPlaying(false);setStep(s=>Math.min(steps.length-1,s+1));}} disabled={step===steps.length-1}>Next</button>
      <button type="button" className="lc-control" onClick={()=>{if(!playing&&step===steps.length-1)setStep(0);setPlaying(p=>!p);}}>{playing?<Pause size={15}/>:<Play size={15}/>} {playing?"Pause":"Play"}</button>
    </div>
  </div>;
}

export default function TopInterviewLesson() {
  const slug = useLocation().pathname.replace(/\/+$/,"").split("/").pop();
  const match = allProblems.find(p=>p.slug===slug);
  const rich = match && richLessons[match.id];
  return rich ? <RichLesson key={match.id} lesson={rich} slug={slug}/> : <BasicLesson/>;
}

function BasicLesson() {
  const slug = useLocation().pathname.replace(/\/+$/,"").split("/").pop();
  const item = allProblems.find(p=>p.slug===slug && lessons[p.id]);
  const problem = item ? lessons[item.id] : lessons[169];
  const [language,setLanguage] = useState(()=>{try{const saved=localStorage.getItem("insightstudy-lc-language");return languages[saved]?saved:"cpp";}catch{return "cpp";}});
  const [themeChoice,setThemeChoice] = useState(()=>{try{const saved=localStorage.getItem("insightstudy-lc-theme");return ["system","light","dark"].includes(saved)?saved:"system";}catch{return "system";}});
  const [systemDark,setSystemDark] = useState(false);
  const [feedback,setFeedback] = useState(()=>{try{return localStorage.getItem(`insightstudy-feedback-${item.id}`)||"";}catch{return "";}});
  const [solutionOpen,setSolutionOpen] = useState(false);
  const theme = themeChoice==="system"?(systemDark?"dark":"light"):themeChoice;
  const topicList = useMemo(()=>problem.topics.join(" · "),[problem.topics]);
  const orderIndex=item ? sequence.indexOf(item.id) : -1;
  const previous=allProblems.find(p=>p.id===sequence[orderIndex-1]);
  const next=allProblems.find(p=>p.id===sequence[orderIndex+1]);
  useEffect(()=>{const m=window.matchMedia("(prefers-color-scheme: dark)");const u=()=>setSystemDark(m.matches);u();m.addEventListener?.("change",u);return()=>m.removeEventListener?.("change",u);},[]);
  useEffect(()=>{try{localStorage.setItem("insightstudy-lc-theme",themeChoice);}catch{/* storage may be unavailable */}},[themeChoice]);
  useEffect(()=>{try{localStorage.setItem("insightstudy-lc-language",language);}catch{/* storage may be unavailable */}},[language]);
  function chooseFeedback(value){setFeedback(value);try{localStorage.setItem(`insightstudy-feedback-${item?.id}`,value);}catch{/* storage may be unavailable */}}
  if(!item) return <Navigate to="/leetcode/top-interview-150" replace/>;
  return <main data-theme={theme} className="lc-page min-h-screen px-4 py-6 text-[17px] leading-7 sm:px-6 sm:py-10" style={{"--lc-bg":"var(--color-bg)","--lc-panel":"var(--color-surface)","--lc-code":theme==="dark"?"#020617":"#1F2937","--lc-text":"var(--color-text)","--lc-muted":"var(--color-muted)","--lc-accent":"var(--color-primary)","--lc-border":"var(--color-border)","--lc-soft":"var(--color-surface-soft)"}}>
    <PageSEO title={`LeetCode ${item.id} ${problem.title} | Explanation & Solutions`} description={`Learn LeetCode ${item.id} ${problem.title}: intuition, hints, brute-force and optimized approaches, visual dry run, complexity, and four language solutions.`} path={`/leetcode/top-interview-150/${slug}`} keywords={[`LeetCode ${item.id} solution`,problem.title,"Top Interview 150",...problem.topics]}/>
    <article className="mx-auto max-w-[760px]">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3"><Link to="/leetcode/top-interview-150" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--lc-muted)] hover:text-[var(--lc-accent)]"><ArrowLeft size={16}/> Top Interview 150</Link><div role="group" aria-label="Color theme" className="flex items-center gap-1 rounded-xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-1"><button type="button" aria-label="Use system theme" onClick={()=>setThemeChoice("system")} aria-pressed={themeChoice==="system"} className="rounded-lg px-2 py-1.5 text-xs">Auto</button><button type="button" aria-label="Use light theme" onClick={()=>setThemeChoice("light")} aria-pressed={themeChoice==="light"} className="rounded-lg px-2 py-1.5"><Sun size={15}/></button><button type="button" aria-label="Use dark theme" onClick={()=>setThemeChoice("dark")} aria-pressed={themeChoice==="dark"} className="rounded-lg px-2 py-1.5"><Moon size={15}/></button></div></div>
      <header className="border-b border-[var(--lc-border)] pb-8"><div className="flex flex-wrap items-center gap-2 text-xs font-bold"><span className="rounded-full bg-success-soft px-3 py-1 text-success">{problem.difficulty}</span><span className="rounded-full border border-[var(--lc-border)] px-3 py-1">Problem #{item.id}</span><span className="rounded-full border border-[var(--lc-border)] px-3 py-1">{topicList}</span></div><h1 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl">{problem.title}</h1><a href={problem.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--lc-accent)] underline-offset-4 hover:underline">Open original LeetCode problem <ExternalLink size={15}/></a></header>
      <Section title="The problem, in simple words"><p>{problem.description}</p></Section>
      <Section title="Examples">{problem.examples.map((e,i)=><div key={e.input} className="mb-3 rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4"><b>Example {i+1}</b><p className="mt-2 text-sm"><b>Input:</b> <code>{e.input}</code></p><p className="mt-1 text-sm"><b>Output:</b> <code>{e.output}</code></p><p className="mt-2 text-sm text-[var(--lc-muted)]">{e.explanation}</p></div>)}</Section>
      <Section title="Constraints: what do they tell us?"><ul className="list-disc space-y-2 pl-6 text-sm">{problem.constraints.map(c=><li key={c}>{c}</li>)}</ul></Section>
      <Section title="Try it yourself"><p className="mb-4 text-sm text-[var(--lc-muted)]">Reveal hints one at a time. Try to solve the problem before opening the approach.</p><HintStack hints={problem.hints}/></Section>
      <Section title="How to think"><div className="space-y-3"><div><h3 className="font-bold">Question</h3><p className="mt-1 text-sm">{problem.question}</p></div><div><h3 className="font-bold">Observation</h3><p className="mt-1 text-sm">{problem.observation}</p></div></div><div className="mt-5 overflow-hidden rounded-xl border border-[var(--lc-border)]"><button type="button" onClick={()=>setSolutionOpen(v=>!v)} aria-expanded={solutionOpen} className="flex w-full items-center justify-between p-4 text-left font-bold"><span>Reveal the key insight</span>{solutionOpen?<ChevronUp size={18}/>:<ChevronDown size={18}/>}</button>{solutionOpen&&<p className="border-t border-[var(--lc-border)] bg-[var(--lc-soft)] p-4 text-sm leading-6">{problem.revision}</p>}</div></Section>
      <Section title="Solutions in four languages"><p className="text-sm text-[var(--lc-muted)]">Choose your preferred language. The same algorithm is provided in C++, Python, Java, and JavaScript.</p><LanguageSelector language={language} setLanguage={setLanguage}/></Section>\n      <Section title="Baseline approach"><p>{problem.brute}</p><CodePanel code={problem.code.brute[language]} language={language} method="brute"/><p className="mt-3 text-sm text-[var(--lc-muted)]">Baseline complexity: {getComplexity(item.id)[0]}</p></Section>
      <Section title="Optimized approach"><p>{problem.optimized}</p><ol className="mt-4 list-decimal space-y-2 pl-6 text-sm">{problem.steps.map(s=><li key={s}>{s}</li>)}</ol><StepVisualizer steps={problem.dryRun} title="Step-by-step visual walkthrough"/><div className="mt-4 rounded-xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4"><b>Dry-run explanation</b><ol className="mt-2 list-decimal space-y-2 pl-6 text-sm">{problem.dryRun.map(s=><li key={s.message}>{s.message}</li>)}</ol></div><CodePanel code={problem.code.optimized[language]} language={language} method="optimized"/><p className="mt-3 text-sm font-semibold">Optimized complexity: {getComplexity(item.id)[1]}</p></Section>
      <Section title="Complexity analysis"><div className="grid gap-3 sm:grid-cols-2"><div className="rounded-xl border border-[var(--lc-border)] p-4"><b>Baseline</b><p className="mt-2 text-sm">{getComplexity(item.id)[2]}</p></div><div className="rounded-xl border border-[var(--lc-border)] p-4"><b>Optimized</b><p className="mt-2 text-sm">{getComplexity(item.id)[3]}</p></div></div></Section>
      <Section title="Edge cases"><ul className="list-disc space-y-2 pl-6 text-sm">{problem.edgeCases.map(x=><li key={x}>{x}</li>)}</ul></Section>
      <Section title="Common mistakes"><ul className="list-disc space-y-2 pl-6 text-sm">{problem.mistakes.map(x=><li key={x}>{x}</li>)}</ul></Section>
      <Section title="Interview-ready explanation"><p className="rounded-xl bg-[var(--lc-soft)] p-4 text-sm leading-7">{problem.interview}</p></Section>
      <Section title="Revision card"><div className="rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4"><p className="font-bold">{problem.revision}</p><p className="mt-2 text-sm text-[var(--lc-muted)]">Pattern: {topicList}</p><p className="mt-2 text-sm">Complexity: {getComplexity(item.id)[1]}</p></div><h3 className="mt-5 font-bold">Practice variation</h3><p className="mt-1 text-sm">{problem.practice}</p></Section>
      <div className="py-8"><div className="rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4"><p className="font-bold">Was this explanation clear?</p><div className="mt-3 flex gap-2"><button type="button" onClick={()=>chooseFeedback("yes")} aria-pressed={feedback==="yes"} className="lc-control"><ThumbsUp size={15}/> Yes</button><button type="button" onClick={()=>chooseFeedback("no")} aria-pressed={feedback==="no"} className="lc-control"><ThumbsDown size={15}/> No</button></div><p className="mt-2 text-xs text-[var(--lc-muted)]" aria-live="polite">{feedback?"Thanks. Your choice is saved in this browser only.":"Optional feedback; no account is needed."}</p></div>
      <div className="mt-6 flex items-center justify-between gap-3 text-sm">{previous&&<Link to={`/leetcode/top-interview-150/${previous.slug}`} className="font-semibold text-[var(--lc-accent)]">← Previous: #{previous.id}</Link>}<span className="text-[var(--lc-muted)]">Learning path · {orderIndex+1}/{sequence.length} published lessons</span>{next&&<Link to={`/leetcode/top-interview-150/${next.slug}`} className="font-semibold text-[var(--lc-accent)]">Next: #{next.id} →</Link>}</div></div>
    </article>
  </main>;
}
