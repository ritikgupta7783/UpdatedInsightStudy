import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, Check, ChevronDown, ChevronUp, Copy, ExternalLink, Moon, Sun, Play, Pause, RotateCcw, ThumbsUp, ThumbsDown } from "lucide-react";
import PageSEO from "../components/leetcode/PageSEO.jsx";
import { allProblems, publishedProblemIds, slugify } from "../data/leetcode/topInterview150.js";
import { lessons } from "../data/leetcode/topInterview150Lessons.js";

const languages = { cpp: "C++", python: "Python", java: "Java", javascript: "JavaScript" };
const sequence = [88,27,26,80,169,189,121,122,55,45,274,380,238,134,135,42,13,12,58,14,151,6,28,11,15,3,36,128,202,219,228,56,57,452,20];
const keywords = /^(class|public|private|void|int|if|else|while|for|return|new|def|self|None|List|var|let|const|function|true|false|null|static|final|Arrays|Math|boolean|bool|vector|unordered_map|Map|HashMap|return)$/;

function CodePanel({ code, language, method }) {
  const [copied,setCopied] = useState(false);
  const tokens = code.split(/(\/\/[^\n]*|#[^\n]*|"[^"]*"|'[^']*'|\b(?:class|public|private|void|int|if|else|while|for|return|new|def|self|None|List|var|let|const|function|true|false|null|static|final|Arrays|Math|boolean|bool|vector|unordered_map|Map|HashMap)\b|\b\d+\b)/g);
  async function copy(){ try { await navigator.clipboard.writeText(code); setCopied(true); window.setTimeout(()=>setCopied(false),1400); } catch { setCopied(false); } }
  return <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-code)] text-slate-100">
    <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-xs"><span>{languages[language]} · {method === "brute" ? "Baseline approach" : "Optimized approach"}</span><button type="button" onClick={copy} className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-white/10" aria-label="Copy code">{copied?<Check size={15}/>:<Copy size={15}/>} {copied?"Copied":"Copy code"}</button></div>
    <pre className="max-h-[34rem] overflow-auto p-4 text-[13px] leading-6 sm:text-sm"><code>{tokens.map((t,i)=><span key={i} className={t.startsWith("//")||t.startsWith("#")?"text-slate-400":t.startsWith('"')||t.startsWith("'")?"text-emerald-300":keywords.test(t)?"text-sky-300":/^\d+$/.test(t)?"text-amber-300":""}>{t}</span>)}</code></pre>
  </div>;
}

function Section({title,children}) { return <section className="scroll-mt-8 border-b border-[var(--lc-border)] py-8 sm:py-10"><h2 className="mb-4 text-2xl font-extrabold tracking-tight sm:text-[1.7rem]">{title}</h2>{children}</section>; }

function LanguageSelector({language,setLanguage}) { return <div className="my-5 flex flex-wrap gap-2" aria-label="Choose solution language">{Object.entries(languages).map(([key,label])=><button key={key} type="button" onClick={()=>setLanguage(key)} aria-pressed={language===key} className={`lc-control ${language===key?"lc-feedback-active":""}`}>{label}</button>)}</div>; }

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
    <div className="mt-4 flex flex-wrap gap-2" aria-label="Array state">{frame.state.replace(/[\[\]]/g,"").split(",").map((v,i)=><div key={i} className={`flex min-w-9 flex-col items-center rounded-lg border px-2 py-2 text-sm ${i===frame.active?"border-[var(--lc-accent)] bg-[var(--lc-soft)] font-black": "border-[var(--lc-border)]"}`}><span>{v.trim()}</span><span className="text-[10px] text-[var(--lc-muted)]">{i}</span></div>)}</div>
    <p className="mt-4 min-h-14 rounded-xl bg-[var(--lc-soft)] p-3 text-sm leading-6" aria-live="polite">{frame.message}</p>
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <button type="button" className="lc-control" onClick={()=>setStep(0)}><RotateCcw size={15}/> Reset</button>
      <button type="button" className="lc-control" onClick={()=>setStep(s=>Math.max(0,s-1))} disabled={step===0}>Previous</button>
      <button type="button" className="lc-control" onClick={()=>setStep(s=>Math.min(steps.length-1,s+1))} disabled={step===steps.length-1}>Next</button>
      <button type="button" className="lc-control" onClick={()=>setPlaying(p=>!p)}>{playing?<Pause size={15}/>:<Play size={15}/>} {playing?"Pause":"Play"}</button>
    </div>
  </div>;
}

export default function TopInterviewLesson() {
  const {slug} = useParams();
  const item = allProblems.find(p=>p.slug===slug && lessons[p.id]);
  if(!item) return <Navigate to="/leetcode/top-interview-150" replace/>;
  const problem = lessons[item?.id] || lessons[169];
  const [method,setMethod] = useState("optimized");
  const [language,setLanguage] = useState(()=>{try{return localStorage.getItem("insightstudy-lc-language")||"cpp";}catch{return "cpp";}});
  const [themeChoice,setThemeChoice] = useState(()=>{try{return localStorage.getItem("insightstudy-lc-theme")||"system";}catch{return "system";}});
  const [systemDark,setSystemDark] = useState(false);
  const [feedback,setFeedback] = useState(()=>{try{return localStorage.getItem(`insightstudy-feedback-${item.id}`)||"";}catch{return "";}});
  const [solutionOpen,setSolutionOpen] = useState(false);
  const theme = themeChoice==="system"?(systemDark?"dark":"light"):themeChoice;
  const topicList = useMemo(()=>problem.topics.join(" · "),[problem.topics]);
  const orderIndex=sequence.indexOf(item?.id ?? 169);
  const previous=allProblems.find(p=>p.id===sequence[orderIndex-1]);
  const next=allProblems.find(p=>p.id===sequence[orderIndex+1]);
  useEffect(()=>{const m=window.matchMedia("(prefers-color-scheme: dark)");const u=()=>setSystemDark(m.matches);u();m.addEventListener?.("change",u);return()=>m.removeEventListener?.("change",u);},[]);
  useEffect(()=>{try{localStorage.setItem("insightstudy-lc-theme",themeChoice);}catch{}},[themeChoice]);
  useEffect(()=>{try{localStorage.setItem("insightstudy-lc-language",language);}catch{}},[language]);
  function chooseFeedback(value){setFeedback(value);try{localStorage.setItem(`insightstudy-feedback-${item?.id}`,value);}catch{}}
  if(!item) return <Navigate to="/leetcode/top-interview-150" replace/>;
  return <main data-theme={theme} className="lc-page min-h-screen px-4 py-6 text-[17px] leading-7 sm:px-6 sm:py-10" style={{"--lc-bg":"var(--color-bg)","--lc-panel":"var(--color-surface)","--lc-code":theme==="dark"?"#020617":"#1F2937","--lc-text":"var(--color-text)","--lc-muted":"var(--color-muted)","--lc-accent":"var(--color-primary)","--lc-border":"var(--color-border)","--lc-soft":"var(--color-surface-soft)"}}>
    <PageSEO title={`LeetCode ${item.id} ${problem.title} | Explanation & Solutions`} description={`Learn LeetCode ${item.id} ${problem.title}: intuition, hints, brute-force and optimized approaches, visual dry run, complexity, and four language solutions.`} path={`/leetcode/top-interview-150/${slug}`} keywords={[`LeetCode ${item.id} solution`,problem.title,"Top Interview 150",...problem.topics]}/>
    <article className="mx-auto max-w-[760px]">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3"><Link to="/leetcode/top-interview-150" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--lc-muted)] hover:text-[var(--lc-accent)]"><ArrowLeft size={16}/> Top Interview 150</Link><div className="flex items-center gap-1 rounded-xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-1"><button type="button" onClick={()=>setThemeChoice("system")} aria-pressed={themeChoice==="system"} className="rounded-lg px-2 py-1.5 text-xs">Auto</button><button type="button" onClick={()=>setThemeChoice("light")} aria-pressed={themeChoice==="light"} className="rounded-lg px-2 py-1.5"><Sun size={15}/></button><button type="button" onClick={()=>setThemeChoice("dark")} aria-pressed={themeChoice==="dark"} className="rounded-lg px-2 py-1.5"><Moon size={15}/></button></div></div>
      <header className="border-b border-[var(--lc-border)] pb-8"><div className="flex flex-wrap items-center gap-2 text-xs font-bold"><span className="rounded-full bg-success-soft px-3 py-1 text-success">{problem.difficulty}</span><span className="rounded-full border border-[var(--lc-border)] px-3 py-1">Problem #{item.id}</span><span className="rounded-full border border-[var(--lc-border)] px-3 py-1">{topicList}</span></div><h1 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl">{problem.title}</h1><a href={problem.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--lc-accent)] underline-offset-4 hover:underline">Open original LeetCode problem <ExternalLink size={15}/></a></header>
      <Section title="The problem, in simple words"><p>{problem.description}</p></Section>
      <Section title="Examples">{problem.examples.map((e,i)=><div key={e.input} className="mb-3 rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4"><b>Example {i+1}</b><p className="mt-2 text-sm"><b>Input:</b> <code>{e.input}</code></p><p className="mt-1 text-sm"><b>Output:</b> <code>{e.output}</code></p><p className="mt-2 text-sm text-[var(--lc-muted)]">{e.explanation}</p></div>)}</Section>
      <Section title="Constraints: what do they tell us?"><ul className="list-disc space-y-2 pl-6 text-sm">{problem.constraints.map(c=><li key={c}>{c}</li>)}</ul></Section>
      <Section title="Try it yourself"><p className="mb-4 text-sm text-[var(--lc-muted)]">Reveal hints one at a time. Try to solve the problem before opening the approach.</p><HintStack hints={problem.hints}/></Section>
      <Section title="How to think"><div className="space-y-3"><div><h3 className="font-bold">Question</h3><p className="mt-1 text-sm">{problem.question}</p></div><div><h3 className="font-bold">Observation</h3><p className="mt-1 text-sm">{problem.observation}</p></div></div><div className="mt-5 overflow-hidden rounded-xl border border-[var(--lc-border)]"><button type="button" onClick={()=>setSolutionOpen(v=>!v)} aria-expanded={solutionOpen} className="flex w-full items-center justify-between p-4 text-left font-bold"><span>Reveal the key insight</span>{solutionOpen?<ChevronUp size={18}/>:<ChevronDown size={18}/>}</button>{solutionOpen&&<p className="border-t border-[var(--lc-border)] bg-[var(--lc-soft)] p-4 text-sm leading-6">{problem.revision}</p>}</div></Section>
      <Section title="Solutions in four languages"><p className="text-sm text-[var(--lc-muted)]">Choose your preferred language. The same algorithm is provided in C++, Python, Java, and JavaScript.</p><LanguageSelector language={language} setLanguage={setLanguage}/></Section>\n      <Section title="Baseline approach"><p>{problem.brute}</p><CodePanel code={problem.code.brute[language]} language={language} method="brute"/><p className="mt-3 text-sm text-[var(--lc-muted)]">Baseline complexity: {({169:"O(n) time, O(n) extra space.",189:"O(n × k) time, O(1) extra space.",121:"O(n²) time, O(1) extra space.",122:"Exponential time, O(n) recursion depth.",55:"O(n²) time, O(n) extra space.",45:"O(n²) time, O(n) extra space.",274:"O(n²) time, O(1) extra space.",380:"O(n) insert/remove, O(1) random; O(n) space.",238:"O(n²) time, O(1) extra space.",134:"O(n²) time, O(1) extra space.",135:"O(n) time, O(n) extra space.",28:"O(nm) time, O(1) extra space.",11:"O(n²) time, O(1) extra space.",15:"O(n³) time, O(n³) set/output space.",3:"O(n²) time, O(min(n, alphabet)) space.",36:"O(9² × 9) time, O(1) space for fixed board.",128:"O(n²) time, O(1) extra space after sorting.",202:"O(k) time, O(k) space for hash-set cycle detection.",219:"O(nk) time, O(1) extra space.",228:"O(n) time, O(n) output space.",56:"O(n²) time, O(n) space for repeated overlap checks.",57:"O(n log n) time, O(n) output space.",452:"O(n²) time, O(n) space for repeated overlap grouping.",20:"O(n²) time, O(n) space for repeated pair removal.",42:"O(n²) time, O(1) extra space.",13:"O(n) time, O(1) extra space.",12:"O(1) time, O(1) extra space.",58:"O(n) time, O(n) extra space.",14:"O(S) time, O(1) extra space."})[item.id]}</p></Section>
      <Section title="Optimized approach"><p>{problem.optimized}</p><ol className="mt-4 list-decimal space-y-2 pl-6 text-sm">{problem.steps.map(s=><li key={s}>{s}</li>)}</ol><StepVisualizer steps={problem.dryRun} title="Step-by-step visual walkthrough"/><div className="mt-4 rounded-xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4"><b>Dry-run explanation</b><ol className="mt-2 list-decimal space-y-2 pl-6 text-sm">{problem.dryRun.map(s=><li key={s.message}>{s.message}</li>)}</ol></div><CodePanel code={problem.code.optimized[language]} language={language} method="optimized"/><p className="mt-3 text-sm font-semibold">Optimized complexity: {item.id===12?"O(1) time and O(1) extra space.":item.id===14?"O(S) time and O(1) extra space.":item.id===151?"O(n) time; C++ O(1) auxiliary space, other languages O(n) output storage.":item.id===28?"KMP: O(n + m) time and O(m) auxiliary space.":item.id===11?"O(n) time and O(1) extra space.":item.id===15?"O(n²) time and O(1) auxiliary space, excluding output.":item.id===3?"O(n) expected time and O(min(n, alphabet)) space.":item.id===36?"O(81) = O(1) time and O(1) space for a fixed 9×9 board.":item.id===128?"Expected O(n) time and O(n) auxiliary space.":item.id===202?"O(k) time and O(1) auxiliary space with Floyd cycle detection.":item.id===219?"Expected O(n) time and O(n) worst-case auxiliary space.":item.id===228?"O(n) time and O(n) output space in the worst case.":item.id===56?"O(n log n) time and O(n) output space.":item.id===57?"O(n) time and O(n) output space.":item.id===452?"O(n log n) time and O(1) extra space, excluding sort implementation.":item.id===20?"O(n) time and O(n) auxiliary stack space.":"O(n) time and O(1) extra space."}</p></Section>
      <Section title="Complexity analysis"><div className="grid gap-3 sm:grid-cols-2"><div className="rounded-xl border border-[var(--lc-border)] p-4"><b>Baseline</b><p className="mt-2 text-sm">{({169:"O(n) time · O(n) space",189:"O(nk) time · O(1) space",121:"O(n²) time · O(1) space",122:"O(2ⁿ) time · O(n) stack",55:"O(n²) time · O(n) space",45:"O(n²) time · O(n) space",274:"O(n²) time · O(1) space",380:"O(n) insert/remove · O(1) random · O(n) space",238:"O(n²) time · O(1) extra space",134:"O(n²) time · O(1) extra space",135:"O(n) time · O(n) extra space",42:"O(n²) time · O(1) extra space",13:"O(n) time · O(1) extra space",12:"O(1) time · O(1) extra space",58:"O(n) time · O(n) extra space"})[item.id]}</p></div><div className="rounded-xl border border-[var(--lc-border)] p-4"><b>Optimized</b><p className="mt-2 text-sm">{item.id===274?"O(n) time · O(n) extra space":item.id===380?"Average O(1) per operation · O(n) space":item.id===238?"O(n) time · O(1) auxiliary space":item.id===134?"O(n) time · O(1) extra space":item.id===135?"O(n) time · O(n) extra space":item.id===28?"O(n + m) time · O(m) space":"O(n) time · O(1) extra space"}</p></div></div></Section>
      <Section title="Edge cases"><ul className="list-disc space-y-2 pl-6 text-sm">{problem.edgeCases.map(x=><li key={x}>{x}</li>)}</ul></Section>
      <Section title="Common mistakes"><ul className="list-disc space-y-2 pl-6 text-sm">{problem.mistakes.map(x=><li key={x}>{x}</li>)}</ul></Section>
      <Section title="Interview-ready explanation"><p className="rounded-xl bg-[var(--lc-soft)] p-4 text-sm leading-7">{problem.interview}</p></Section>
      <Section title="Revision card"><div className="rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4"><p className="font-bold">{problem.revision}</p><p className="mt-2 text-sm text-[var(--lc-muted)]">Pattern: {topicList}</p><p className="mt-2 text-sm">Complexity: {item.id===274?"O(n) time, O(n) extra space.":item.id===380?"Average O(1) time per operation, O(n) space.":item.id===238?"O(n) time, O(1) auxiliary space excluding output.":item.id===134?"O(n) time, O(1) extra space.":item.id===135?"O(n) time, O(n) extra space.":item.id===28?"O(n + m) time, O(m) extra space.":"O(n) time, O(1) extra space."}</p></div><h3 className="mt-5 font-bold">Practice variation</h3><p className="mt-1 text-sm">{problem.practice}</p></Section>
      <div className="py-8"><div className="rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4"><p className="font-bold">Was this explanation clear?</p><div className="mt-3 flex gap-2"><button type="button" onClick={()=>chooseFeedback("yes")} aria-pressed={feedback==="yes"} className="lc-control"><ThumbsUp size={15}/> Yes</button><button type="button" onClick={()=>chooseFeedback("no")} aria-pressed={feedback==="no"} className="lc-control"><ThumbsDown size={15}/> No</button></div><p className="mt-2 text-xs text-[var(--lc-muted)]" aria-live="polite">{feedback?"Thanks. Your choice is saved in this browser only.":"Optional feedback; no account is needed."}</p></div>
      <div className="mt-6 flex items-center justify-between gap-3 text-sm">{previous&&<Link to={`/leetcode/top-interview-150/${previous.slug}`} className="font-semibold text-[var(--lc-accent)]">← Previous: #{previous.id}</Link>}<span className="text-[var(--lc-muted)]">Top Interview 150 · {orderIndex+1}/150</span>{next&&<Link to={`/leetcode/top-interview-150/${next.slug}`} className="font-semibold text-[var(--lc-accent)]">Next: #{next.id} →</Link>}</div></div>
    </article>
  </main>;
}
