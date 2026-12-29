import PageSEO from "../components/leetcode/PageSEO.jsx";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, ChevronDown, ChevronUp, Copy, ExternalLink, Moon, Sun } from "lucide-react";

const problemUrl="https://leetcode.com/problems/majority-element/";
const languages={cpp:"C++",python:"Python",java:"Java",javascript:"JavaScript"};
const snippets={
  brute:{
    cpp:`class Solution {
public:
    int majorityElement(vector<int>& nums) {
        int n = nums.size();
        for (int i = 0; i < n; i++) {
            int count = 0;
            for (int j = 0; j < n; j++) {
                if (nums[j] == nums[i]) count++;
            }
            if (count > n / 2) return nums[i];
        }
        return -1;
    }
};`,
    python:`class Solution:
    def majorityElement(self, nums: List[int]) -> int:
        n = len(nums)
        for x in nums:
            count = 0
            for y in nums:
                if y == x:
                    count += 1
            if count > n // 2:
                return x
        return -1`,
    java:`class Solution {
    public int majorityElement(int[] nums) {
        int n = nums.length;
        for (int x : nums) {
            int count = 0;
            for (int y : nums) {
                if (y == x) count++;
            }
            if (count > n / 2) return x;
        }
        return -1;
    }
}`,
    javascript:`var majorityElement = function(nums) {
    const n = nums.length;
    for (const x of nums) {
        let count = 0;
        for (const y of nums) {
            if (y === x) count++;
        }
        if (count > Math.floor(n / 2)) return x;
    }
    return -1;
};`
  },
  optimized:{
    cpp:`class Solution {
public:
    int majorityElement(vector<int>& nums) {
        int candidate = 0;
        int votes = 0;
        for (int x : nums) {
            if (votes == 0) candidate = x;
            votes += (x == candidate) ? 1 : -1;
        }
        return candidate;
    }
};`,
    python:`class Solution:
    def majorityElement(self, nums: List[int]) -> int:
        candidate = None
        votes = 0
        for x in nums:
            if votes == 0:
                candidate = x
            votes += 1 if x == candidate else -1
        return candidate`,
    java:`class Solution {
    public int majorityElement(int[] nums) {
        int candidate = 0, votes = 0;
        for (int x : nums) {
            if (votes == 0) candidate = x;
            votes += (x == candidate) ? 1 : -1;
        }
        return candidate;
    }
}`,
    javascript:`var majorityElement = function(nums) {
    let candidate = 0, votes = 0;
    for (const x of nums) {
        if (votes === 0) candidate = x;
        votes += x === candidate ? 1 : -1;
    }
    return candidate;
};`
  }
};
const examples=[
  ["[3,2,3]","3","3 occurs 2 times, which is more than 3 / 2."],
  ["[2,2,1,1,1,2,2]","2","2 occurs 4 times, which is more than 7 / 2."],
  ["[1]","1","The only element is automatically the majority."]
];
const hints=[
  ["Translate majority into a count","A majority element appears strictly more than floor(n / 2) times."],
  ["Think about cancellation","Imagine pairing one occurrence of a value with one occurrence of a different value. A true majority cannot be completely cancelled."],
  ["Keep a candidate and votes","When votes becomes zero, choose the current value as a new candidate. Matching values add a vote; different values subtract one."]
];
function Meta(){return <PageSEO title="LeetCode 169 Majority Element | Boyer-Moore Voting Algorithm" description="Learn LeetCode 169 Majority Element with beginner-friendly brute-force and Boyer-Moore Voting Algorithm explanations, an interactive cancellation walkthrough, dry run, complexity, and C++, Python, Java and JavaScript solutions." path="/leetcode/top-interview-150/majority-element" keywords={["LeetCode 169 solution","Majority Element","Boyer Moore Voting Algorithm","LeetCode 169 C++","Top Interview 150"]}/>;}
function Section({title,children}){return <section className="border-b border-[var(--lc-border)] py-8 sm:py-10"><h2 className="mb-4 text-2xl font-extrabold">{title}</h2>{children}</section>;}
function HintStack(){const [open,setOpen]=useState(-1);return <div className="space-y-3">{hints.map(([a,b],i)=><div key={a} className="overflow-hidden rounded-xl border border-[var(--lc-border)]"><button className="flex w-full items-center justify-between p-4 text-left font-semibold" onClick={()=>setOpen(v=>v===i?-1:i)} aria-expanded={open===i}>Hint {i+1}: {a}{open===i?<ChevronUp size={17}/>:<ChevronDown size={17}/>}</button>{open===i&&<p className="border-t border-[var(--lc-border)] bg-[var(--lc-soft)] p-4 text-sm">{b}</p>}</div>)}</div>;}
function CodePanel({method,language}){const [copied,setCopied]=useState(false),snippet=snippets[method][language];async function copy(){try{await navigator.clipboard.writeText(snippet);setCopied(true);window.setTimeout(()=>setCopied(false),1500)}catch{setCopied(false)}}return <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-code)] text-slate-100"><div className="flex justify-between border-b border-white/10 px-4 py-3 text-xs"><span>{languages[language]} · {method==="brute"?"Brute force":"Optimized"}</span><button onClick={copy} className="flex items-center gap-2">{copied?<Check size={15}/>:<Copy size={15}/>} {copied?"Copied":"Copy code"}</button></div><pre className="overflow-auto p-4 text-[13px] leading-6"><code>{snippet}</code></pre></div>;}
function Walkthrough(){const values=[2,2,1,1,1,2,2];const frames=useMemo(()=>{let candidate=null,votes=0;const out=[{candidate,votes,read:-1,values:[...values],msg:"Start with no candidate and zero votes."}];values.forEach((x,read)=>{if(votes===0)candidate=x;votes+=x===candidate?1:-1;out.push({candidate,votes,read,values:[...values],msg:"Read "+x+". "+(votes>0?"The current candidate is "+candidate+" with "+votes+" vote(s).":"Votes cancel to zero; the next value will start a new candidate.")})});return out},[]);const [step,setStep]=useState(0),f=frames[step];return <div className="mt-5 rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4"><div className="flex justify-between gap-2"><b>Interactive vote-cancellation walkthrough</b><span className="text-xs text-[var(--lc-muted)]">{step+1}/{frames.length}</span></div><div className="mt-4 grid grid-cols-7 gap-1 sm:gap-2">{f.values.map((x,i)=><div key={i} className={`rounded-lg border p-2 text-center ${i===f.read?"border-orange-500 bg-orange-100 text-orange-950":"border-[var(--lc-border)] bg-[var(--lc-soft)]"}`}><b>{x}</b><div className="text-[9px]">{i===f.read?"READ":""}</div></div>)}</div><div className="mt-4 grid grid-cols-2 gap-2 text-sm"><div className="rounded-xl bg-[var(--lc-soft)] p-3"><span className="text-[var(--lc-muted)]">Candidate</span><p className="text-xl font-black">{f.candidate===null?"None":f.candidate}</p></div><div className="rounded-xl bg-[var(--lc-soft)] p-3"><span className="text-[var(--lc-muted)]">Votes</span><p className="text-xl font-black">{f.votes}</p></div></div><p className="mt-4 min-h-12 text-sm" aria-live="polite">{f.msg}</p><div className="flex flex-wrap gap-2"><button className="lc-control" disabled={!step} onClick={()=>setStep(s=>s-1)}>Previous</button><button className="lc-control" disabled={step===frames.length-1} onClick={()=>setStep(s=>s+1)}>Next step</button><button className="lc-control" onClick={()=>setStep(0)}>Reset</button></div></div>;}
function Feedback(){const [v,setV]=useState(()=>{try{return localStorage.getItem("insightstudy-feedback-169")||""}catch{return ""}});function choose(x){setV(x);try{localStorage.setItem("insightstudy-feedback-169",x)}catch{}}return <div className="mt-6 rounded-xl border border-[var(--lc-border)] p-4"><b>Was this explanation clear?</b><div className="mt-3 flex gap-2"><button className={`lc-control ${v==="yes"?"lc-feedback-active":""}`} onClick={()=>choose("yes")}>👍 Yes</button><button className={`lc-control ${v==="no"?"lc-feedback-active":""}`} onClick={()=>choose("no")}>👎 No</button></div><p className="mt-2 text-xs text-[var(--lc-muted)]">Your choice is saved in this browser only.</p></div>;}
function ThemeControl({choice,setChoice}){return <div className="flex gap-1 rounded-xl border border-[var(--lc-border)] p-1"><button className="lc-control" onClick={()=>setChoice("system")}>Auto</button><button className="lc-control" onClick={()=>setChoice("light")}><Sun size={15}/></button><button className="lc-control" onClick={()=>setChoice("dark")}><Moon size={15}/></button></div>;}
export default function MajorityElementProblem(){const [method,setMethod]=useState("optimized"),[language,setLanguage]=useState(()=>{try{return localStorage.getItem("insightstudy-lc-language")||"cpp"}catch{return "cpp"}}),[choice,setChoice]=useState(()=>{try{return localStorage.getItem("insightstudy-lc-theme")||"system"}catch{return "system"}}),[dark,setDark]=useState(false),[reveal,setReveal]=useState(false);const theme=choice==="system"?(dark?"dark":"light"):choice;useEffect(()=>{const m=window.matchMedia("(prefers-color-scheme: dark)"),u=()=>setDark(m.matches);u();m.addEventListener?.("change",u);return()=>m.removeEventListener?.("change",u)},[]);useEffect(()=>{try{localStorage.setItem("insightstudy-lc-theme",choice)}catch{}},[choice]);useEffect(()=>{try{localStorage.setItem("insightstudy-lc-language",language)}catch{}},[language]);return <main data-theme={theme} className="lc-page min-h-screen px-4 py-6 text-[17px] leading-7 sm:px-6 sm:py-10" style={{"--lc-panel":theme==="dark"?"#111E33":"#fff","--lc-code":theme==="dark"?"#020617":"#1F2937","--lc-muted":theme==="dark"?"#A7B2C4":"#64748B","--lc-accent":theme==="dark"?"#FB923C":"#C2410C","--lc-border":theme==="dark"?"#334155":"#E5E7EB","--lc-soft":theme==="dark"?"#17263D":"#F8FAFC"}}><Meta/><article className="mx-auto max-w-[760px]"><div className="mb-7 flex flex-wrap items-center justify-between gap-3"><Link to="/leetcode/top-interview-150" className="inline-flex items-center gap-2 text-sm text-[var(--lc-muted)]"><ArrowLeft size={16}/> Top Interview 150</Link><ThemeControl choice={choice} setChoice={setChoice}/></div>
<header className="border-b border-[var(--lc-border)] pb-8"><div className="flex flex-wrap gap-2 text-xs font-bold"><span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-900">Easy</span><span className="rounded-full border border-[var(--lc-border)] px-3 py-1">Problem #169</span><span className="rounded-full border border-[var(--lc-border)] px-3 py-1">Array · Hash Table · Counting</span></div><h1 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">Majority Element</h1><a href={problemUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--lc-accent)]"><ExternalLink size={15}/> Open original LeetCode problem</a><p className="mt-4 text-xs text-[var(--lc-muted)]">Pattern: Boyer-Moore Voting Algorithm · One-pass array scan</p></header>
<Section title="The problem, in simple words"><p>Given an integer array nums of size n, find the majority element. A majority element is a value that appears more than n / 2 times. The problem guarantees that a majority element always exists, so you do not need to handle the case where no majority exists.</p><div className="mt-4 rounded-xl border-l-4 border-[var(--lc-accent)] bg-[var(--lc-soft)] p-4 text-sm"><b>Remember:</b> More than half means strictly greater than n / 2, not greater than or equal to it.</div></Section>
<Section title="Examples">{examples.map(([input,output,why],i)=><div key={input} className="mb-3 rounded-xl border border-[var(--lc-border)] p-4"><b>Example {i+1}</b><p className="mt-2 text-sm"><b>Input:</b> <code>{input}</code></p><p className="mt-2 text-sm"><b>Output:</b> <code>{output}</code></p><p className="mt-2 text-sm text-[var(--lc-muted)]">{why}</p></div>)}</Section>
<Section title="Constraints and observations"><ul className="list-disc space-y-2 pl-6 text-sm"><li>1 ≤ n ≤ 5 × 10⁴</li><li>-10⁹ ≤ nums[i] ≤ 10⁹</li><li>A majority element is guaranteed to exist.</li></ul><p className="mt-3 text-sm">The guarantee is important: Boyer-Moore can return its final candidate without a second verification pass.</p></Section>
<Section title="Try it yourself"><p className="mb-4 text-sm text-[var(--lc-muted)]">Use these hints progressively before reading the algorithm.</p><HintStack/></Section>
<Section title="How to think: cancellation"><p className="text-sm">Imagine removing pairs of different values from the array. Each pair contains one non-majority value and one other value. Because the majority value appears more than half the time, it cannot be completely cancelled by all the other values. At least one copy of it must remain as the final candidate.</p><div className="mt-4 rounded-xl bg-[var(--lc-soft)] p-4 text-sm"><b>Example:</b> [2,2,1,1,1,2,2]. Pair a 2 with a different value, then another 2 with a different value. The majority value 2 still has a surplus.</div><div className="mt-5 overflow-hidden rounded-xl border border-[var(--lc-border)]"><button className="flex w-full justify-between p-4 text-left font-bold" onClick={()=>setReveal(v=>!v)} aria-expanded={reveal}>Reveal the key insight{reveal?<ChevronUp size={18}/>:<ChevronDown size={18}/>}</button>{reveal&&<p className="border-t border-[var(--lc-border)] bg-[var(--lc-soft)] p-4 text-sm">Maintain a candidate and a vote balance. Same as candidate: +1. Different: -1. When balance reaches zero, discard that cancelled group and start with the next value.</p>}</div></Section>
<Section title="Brute force: count every candidate"><p className="text-sm">For each value, scan the entire array and count how often it appears. If its count is greater than n / 2, return it. This is straightforward, but repeatedly scanning the array is expensive.</p><ol className="mt-3 list-decimal space-y-2 pl-6 text-sm"><li>Choose nums[i] as a candidate.</li><li>Count all elements equal to it.</li><li>If count &gt; n / 2, return the candidate.</li><li>Repeat for the next candidate if needed.</li></ol><p className="mt-3 text-sm"><b>Time:</b> O(n²). <b>Auxiliary space:</b> O(1).</p></Section>
<Section title="Optimized: Boyer-Moore Voting Algorithm"><p className="text-sm">Keep two variables: candidate and votes. If votes is zero, select the current number as candidate. If the current number matches candidate, add one vote; otherwise subtract one. Return the final candidate.</p><div className="mt-4 grid gap-3 sm:grid-cols-2"><div className="rounded-xl border border-[var(--lc-border)] p-3"><b className="text-[var(--lc-accent)]">candidate</b><p className="text-sm">The value currently leading the cancellation process.</p></div><div className="rounded-xl border border-[var(--lc-border)] p-3"><b className="text-[var(--lc-accent)]">votes</b><p className="text-sm">The balance of the candidate's unmatched occurrences.</p></div></div><Walkthrough/><h3 className="mt-5 font-bold">Dry run: [2,2,1,1,1,2,2]</h3><div className="mt-2 overflow-x-auto rounded-xl border border-[var(--lc-border)]"><table className="w-full min-w-[600px] text-left text-sm"><thead className="bg-[var(--lc-soft)]"><tr>{["value","candidate before","votes before","action","votes after"].map(x=><th key={x} className="p-3">{x}</th>)}</tr></thead><tbody>{[[2,"—",0,"Choose 2; +1",1],[2,2,1,"Match; +1",2],[1,2,2,"Different; -1",1],[1,2,1,"Different; -1",0],[1,2,0,"Choose 1; +1",1],[2,1,1,"Different; -1",0],[2,1,0,"Choose 2; +1",1]].map((r,i)=><tr key={i} className="border-t border-[var(--lc-border)]">{r.map((v,j)=><td key={j} className="p-3">{v}</td>)}</tr>)}</tbody></table></div><div className="mt-5 rounded-xl border-l-4 border-emerald-600 bg-[var(--lc-soft)] p-4 text-sm"><b>Why it works:</b> Every decrement can be paired with one occurrence of the current candidate and one different value. Removing pairs of different values cannot eliminate a value that occurs more than all other values combined. Therefore the guaranteed majority remains the final candidate.</div></Section>
<Section title="Code solutions"><div className="flex flex-wrap gap-2">{Object.entries({brute:"Brute force",optimized:"Boyer-Moore"}).map(([k,v])=><button key={k} className={`lc-tab ${method===k?"lc-tab-active":""}`} onClick={()=>setMethod(k)} aria-pressed={method===k}>{v}</button>)}</div><div className="mt-3 flex flex-wrap gap-2">{Object.entries(languages).map(([k,v])=><button key={k} className={`lc-tab ${language===k?"lc-tab-active":""}`} onClick={()=>setLanguage(k)} aria-pressed={language===k}>{v}</button>)}</div><CodePanel method={method} language={language}/><h3 className="mt-5 font-bold">Common mistakes</h3><ul className="mt-2 list-disc space-y-2 pl-6 text-sm"><li>Using votes as the actual frequency count. It is only a cancellation balance.</li><li>Forgetting to choose a new candidate when votes is zero.</li><li>Using count ≥ n / 2 instead of count &gt; n / 2 in brute force.</li><li>Adding a verification pass even though the problem guarantees a majority (not incorrect, just unnecessary).</li></ul></Section>
<Section title="Time and space complexity"><div className="overflow-x-auto rounded-xl border border-[var(--lc-border)]"><table className="w-full text-left text-sm"><thead className="bg-[var(--lc-soft)]"><tr><th className="p-3">Approach</th><th className="p-3">Time</th><th className="p-3">Space</th></tr></thead><tbody><tr className="border-t border-[var(--lc-border)]"><td className="p-3">Brute force</td><td className="p-3">O(n²)</td><td className="p-3">O(1)</td></tr><tr className="border-t border-[var(--lc-border)]"><td className="p-3">Boyer-Moore</td><td className="p-3">O(n)</td><td className="p-3">O(1)</td></tr></tbody></table></div></Section>
<Section title="Edge cases and quick revision"><ul className="list-disc space-y-2 pl-6 text-sm"><li>One element: that element is the answer.</li><li>All values equal: candidate stays the same and votes increases.</li><li>Majority at the beginning, middle, or end.</li><li>Negative and very large integer values.</li></ul><div className="mt-4 rounded-xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4"><b>Revision card</b><p className="mt-2 font-mono text-sm">votes == 0 → candidate = x</p><p className="font-mono text-sm">votes += (x == candidate) ? 1 : -1</p><p className="mt-2 text-sm">One pass · O(n) time · O(1) extra space.</p></div><Feedback/><div className="mt-5 flex flex-wrap gap-3"><Link className="lc-control" to="/leetcode/top-interview-150/remove-duplicates-from-sorted-array-ii">Previous: #80</Link><Link className="lc-control" to="/leetcode/top-interview-150">Top Interview 150</Link><Link className="lc-control" to="/leetcode/top-interview-150/rotate-array">Next: #189</Link></div></Section>
</article></main>;}
