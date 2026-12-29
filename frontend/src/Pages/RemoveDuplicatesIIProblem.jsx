import PageSEO from "../components/leetcode/PageSEO.jsx";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, ChevronDown, ChevronUp, Copy, ExternalLink, Moon, Sun, ThumbsDown, ThumbsUp } from "lucide-react";
import RemoveDuplicatesIIVisualizer from "../components/leetcode/RemoveDuplicatesIIVisualizer.jsx";

const url = "https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/";
const languages = { cpp: "C++", python: "Python", java: "Java", javascript: "JavaScript" };
const code = {
  optimized: {
    cpp: `class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        int write = 0;
        for (int x : nums) {
            if (write < 2 || x != nums[write - 2]) {
                nums[write++] = x;
            }
        }
        return write;
    }
};`,
    python: `class Solution:
    def removeDuplicates(self, nums: List[int]) -> int:
        write = 0
        for x in nums:
            if write < 2 or x != nums[write - 2]:
                nums[write] = x
                write += 1
        return write`,
    java: `class Solution {
    public int removeDuplicates(int[] nums) {
        int write = 0;
        for (int x : nums) {
            if (write < 2 || x != nums[write - 2]) {
                nums[write++] = x;
            }
        }
        return write;
    }
}`,
    javascript: `var removeDuplicates = function(nums) {
    let write = 0;
    for (const x of nums) {
        if (write < 2 || x !== nums[write - 2]) {
            nums[write++] = x;
        }
    }
    return write;
};`
  },
  brute: {
    cpp: `class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        int i = 0, n = nums.size();
        while (i < n) {
            int count = 1;
            while (i + count < n && nums[i + count] == nums[i]) count++;
            int extra = max(0, count - 2);
            for (int j = i + 2; j + extra < n; j++)
                nums[j] = nums[j + extra];
            n -= extra;
            i += min(count, 2);
        }
        return n;
    }
};`,
    python: `class Solution:
    def removeDuplicates(self, nums: List[int]) -> int:
        i = 0
        while i < len(nums):
            count = 1
            while i + count < len(nums) and nums[i + count] == nums[i]:
                count += 1
            if count > 2:
                del nums[i + 2:i + count]
            i += min(count, 2)
        return len(nums)`,
    java: `class Solution {
    public int removeDuplicates(int[] nums) {
        int n = nums.length, i = 0;
        while (i < n) {
            int count = 1;
            while (i + count < n && nums[i + count] == nums[i]) count++;
            int extra = Math.max(0, count - 2);
            for (int j = i + 2; j + extra < n; j++)
                nums[j] = nums[j + extra];
            n -= extra;
            i += Math.min(count, 2);
        }
        return n;
    }
}`,
    javascript: `var removeDuplicates = function(nums) {
    let i = 0;
    while (i < nums.length) {
        let count = 1;
        while (i + count < nums.length && nums[i + count] === nums[i]) count++;
        if (count > 2) nums.splice(i + 2, count - 2);
        i += Math.min(count, 2);
    }
    return nums.length;
};`
  }
};
const hints = [
  ["Use the sorted property", "Equal values are adjacent, so we only need to decide whether the current value can join the valid prefix."],
  ["Look two places back", "Once at least two values have been kept, compare the current value with nums[write - 2]."],
  ["Keep a write pointer", "Accept x when write < 2 or x differs from nums[write - 2]."]
];
const examples = [
  ["[1,1,1,2,2,3]", "k = 5; prefix = [1,1,2,2,3]", "Keep two 1s, two 2s and one 3."],
  ["[0,0,1,1,1,1,2,3,3]", "k = 7; prefix = [0,0,1,1,2,3,3]", "Remove the third and fourth 1."],
  ["[1,1,2,2,3]", "k = 5; prefix = [1,1,2,2,3]", "No value appears more than twice."]
];

const keywords = /^(class|public|private|void|int|if|else|while|for|return|new|def|self|None|List|var|let|const|function|true|false|null|static|final|range|len)$/;
function HighlightedCode({ value }) {
  const tokens = value.split(/(\b(?:class|public|private|void|int|if|else|while|for|return|new|def|self|None|List|var|let|const|function|true|false|null|static|final|range|len)\b|\b\d+\b)/g);
  return <code>{tokens.map((token, index) => <span key={index} className={keywords.test(token) ? "text-sky-300" : /^\d+$/.test(token) ? "text-amber-300" : ""}>{token}</span>)}</code>;
}
function Meta() {
  return <PageSEO title="LeetCode 80 Remove Duplicates from Sorted Array II | Solution" description="Learn LeetCode 80 with a beginner-friendly two-pointer explanation, brute-force and optimized approaches, interactive dry run, complexity, and C++, Python, Java and JavaScript solutions." path="/leetcode/top-interview-150/remove-duplicates-from-sorted-array-ii" keywords={["LeetCode 80 solution","Remove Duplicates from Sorted Array II","LeetCode 80 C++","two pointers","Top Interview 150"]} />;
}
function Section({ title, children }) {
  return <section className="scroll-mt-8 border-b border-[var(--lc-border)] py-8 sm:py-10"><h2 className="mb-4 text-2xl font-extrabold">{title}</h2>{children}</section>;
}
function HintStack() {
  const [open,setOpen] = useState(-1);
  return <div className="space-y-3">{hints.map(([title,body],i)=><div key={title} className="overflow-hidden rounded-xl border border-[var(--lc-border)]"><button className="flex w-full items-center justify-between p-4 text-left font-semibold" onClick={()=>setOpen(v=>v===i?-1:i)} aria-expanded={open===i}>Hint {i+1}: {title}{open===i?<ChevronUp size={17}/>:<ChevronDown size={17}/>}</button>{open===i&&<p className="border-t border-[var(--lc-border)] bg-[var(--lc-soft)] p-4 text-sm">{body}</p>}</div>)}</div>;
}
function CodePanel({ method, language }) {
  const [copied,setCopied]=useState(false), snippet=code[method][language];
  async function copy(){try{await navigator.clipboard.writeText(snippet);setCopied(true);window.setTimeout(()=>setCopied(false),1500)}catch{setCopied(false)}}
  return <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-code)] text-slate-100"><div className="flex justify-between border-b border-white/10 px-4 py-3 text-xs"><span>{languages[language]} · {method==="brute"?"Brute force":"Optimized"}</span><button onClick={copy} className="flex items-center gap-2">{copied?<Check size={15}/>:<Copy size={15}/>} {copied?"Copied":"Copy code"}</button></div><pre className="max-h-[34rem] overflow-auto p-4 text-[13px] leading-6 sm:text-sm"><HighlightedCode value={snippet}/></pre></div>;
}
function Feedback(){const [v,setV]=useState(()=>{try{return window.localStorage.getItem("insightstudy-feedback-80")||""}catch{return ""}});function choose(x){setV(x);try{window.localStorage.setItem("insightstudy-feedback-80",x)}catch{}}return <div className="mt-6 rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4"><b>Was this explanation clear?</b><div className="mt-3 flex flex-wrap gap-2"><button type="button" aria-pressed={v==="yes"} className={`lc-control ${v==="yes"?"lc-feedback-active":""}`} onClick={()=>choose("yes")}><ThumbsUp size={15}/> Yes</button><button type="button" aria-pressed={v==="no"} className={`lc-control ${v==="no"?"lc-feedback-active":""}`} onClick={()=>choose("no")}><ThumbsDown size={15}/> No</button></div><p className="mt-2 text-xs text-[var(--lc-muted)]" aria-live="polite">{v?"Thanks for your feedback. It is saved in this browser only.":"Optional feedback; no account is required."}</p></div>;}
function ThemeControl({choice,setChoice}){return <div className="flex gap-1 rounded-xl border border-[var(--lc-border)] p-1"><button className="lc-control" onClick={()=>setChoice("system")}>Auto</button><button className="lc-control" onClick={()=>setChoice("light")}><Sun size={15}/></button><button className="lc-control" onClick={()=>setChoice("dark")}><Moon size={15}/></button></div>}

export default function RemoveDuplicatesIIProblem(){
  const [method,setMethod]=useState("optimized"),[language,setLanguage]=useState(()=>{try{return localStorage.getItem("insightstudy-lc-language")||"cpp"}catch{return "cpp"}}),[choice,setChoice]=useState(()=>{try{return localStorage.getItem("insightstudy-lc-theme")||"system"}catch{return "system"}}),[dark,setDark]=useState(false),[reveal,setReveal]=useState(false);
  const theme=choice==="system"?(dark?"dark":"light"):choice;
  useEffect(()=>{const m=window.matchMedia("(prefers-color-scheme: dark)"),u=()=>setDark(m.matches);u();m.addEventListener?.("change",u);return()=>m.removeEventListener?.("change",u)},[]);
  useEffect(()=>{try{localStorage.setItem("insightstudy-lc-theme",choice)}catch{}},[choice]);
  useEffect(()=>{try{localStorage.setItem("insightstudy-lc-language",language)}catch{}},[language]);
  return <main data-theme={theme} className="lc-page min-h-screen px-4 py-6 text-[17px] leading-7 sm:px-6 sm:py-10" style={{"--lc-bg":theme==="dark"?"#0F172A":"#FFFFFF","--lc-panel":theme==="dark"?"#111E33":"#fff","--lc-code":theme==="dark"?"#020617":"#1F2937","--lc-text":theme==="dark"?"#E5E7EB":"#1F2937","--lc-muted":theme==="dark"?"#A7B2C4":"#64748B","--lc-accent":theme==="dark"?"#FB923C":"#C2410C","--lc-border":theme==="dark"?"#334155":"#E5E7EB","--lc-soft":theme==="dark"?"#17263D":"#F8FAFC","--lc-compare":theme==="dark"?"#1E3A5F":"#DBEAFE","--lc-compare-text":theme==="dark"?"#DBEAFE":"#172554","--lc-write":theme==="dark"?"#7C2D12":"#FFEDD5","--lc-write-text":theme==="dark"?"#FFF7ED":"#7C2D12"}}>
    <Meta/><article className="mx-auto max-w-[760px]">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3"><Link to="/leetcode/top-interview-150" className="inline-flex items-center gap-2 text-sm text-[var(--lc-muted)]"><ArrowLeft size={16}/> Top Interview 150</Link><ThemeControl choice={choice} setChoice={setChoice}/></div>
      <header className="border-b border-[var(--lc-border)] pb-8"><div className="flex flex-wrap gap-2 text-xs font-bold"><span className="rounded-full bg-amber-100 px-3 py-1 text-amber-900">Medium</span><span className="rounded-full border border-[var(--lc-border)] px-3 py-1">Problem #80</span><span className="rounded-full border border-[var(--lc-border)] px-3 py-1">Array · Two Pointers</span></div><h1 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">Remove Duplicates from Sorted Array II</h1><a href={url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--lc-accent)]"><ExternalLink size={15}/> Open original LeetCode problem</a><p className="mt-4 text-xs text-[var(--lc-muted)]">In-place array modification · Free to read · No sign-up required</p></header>
      <Section title="The problem, in simple words"><p>You are given an integer array sorted in non-decreasing order. Modify it in-place so that each distinct number appears at most twice. Keep the relative order and return k, the number of values in the valid prefix.</p><div className="mt-4 rounded-xl border-l-4 border-[var(--lc-accent)] bg-[var(--lc-soft)] p-4 text-sm"><b>Important:</b> The first k positions must contain the answer. Values after index k - 1 do not matter.</div></Section>
      <Section title="Examples">{examples.map(([input,output,why],i)=><div key={input} className="mb-3 rounded-xl border border-[var(--lc-border)] p-4"><b>Example {i+1}</b><p className="mt-2 text-sm"><b>Input:</b> <code>{input}</code></p><p className="mt-2 text-sm"><b>Output:</b> <code>{output}</code></p><p className="mt-2 text-sm text-[var(--lc-muted)]">{why}</p></div>)}</Section>
      <Section title="Constraints and what they tell us"><ul className="list-disc space-y-2 pl-6 text-sm"><li>1 ≤ nums.length ≤ 3 × 10⁴</li><li>-10⁴ ≤ nums[i] ≤ 10⁴</li><li>nums is sorted in non-decreasing order.</li></ul><p className="mt-3 text-sm">Because the array is sorted, duplicates are adjacent. We can solve this in one pass.</p></Section>
      <Section title="Try it yourself"><p className="mb-4 text-sm text-[var(--lc-muted)]">Open hints one at a time before looking at the solution.</p><HintStack/></Section>
      <Section title="How to think"><div className="space-y-3 text-sm"><p><b>Question:</b> How do we know if the current value would be a third copy?</p><p><b>Observation:</b> The accepted prefix is sorted. When at least two values have been written, the value two positions behind write is the one that would form a triple if it matches the current value.</p><p><b>Idea:</b> Use read to scan and write to mark the next free position in the valid prefix.</p></div><div className="mt-5 overflow-hidden rounded-xl border border-[var(--lc-border)]"><button className="flex w-full justify-between p-4 text-left font-bold" onClick={()=>setReveal(v=>!v)} aria-expanded={reveal}>Reveal the key insight{reveal?<ChevronUp size={18}/>:<ChevronDown size={18}/>}</button>{reveal&&<p className="border-t border-[var(--lc-border)] bg-[var(--lc-soft)] p-4 text-sm">Accept x when write &lt; 2 or x differs from nums[write - 2]. The first two values are always allowed. After that, this check prevents a third copy.</p>}</div></Section>
      <Section title="Brute force: count groups and shift"><p className="text-sm">Count each consecutive group. If a value appears more than twice, shift the remaining suffix left to remove the extra copies. Repeated shifting is easy to understand but can take quadratic time.</p><ol className="mt-3 list-decimal space-y-2 pl-6 text-sm"><li>Find the end of the current equal-value group.</li><li>Keep its first two values.</li><li>Shift the suffix left over any extra copies.</li><li>Continue with the next group.</li></ol><div className="mt-4 rounded-xl bg-[var(--lc-soft)] p-4 text-sm">[1,1,1,2,2,3] → remove the third 1 by shifting the suffix → [1,1,2,2,3].</div><p className="mt-3 text-sm"><b>Time:</b> O(n²) worst case. <b>Auxiliary space:</b> O(1).</p></Section>
      <Section title="Optimized: read/write pointers"><p className="text-sm">For every x, keep it if write &lt; 2 or x !== nums[write - 2]. Write accepted values at nums[write] and increment write.</p><div className="mt-4 grid gap-3 sm:grid-cols-2"><div className="rounded-xl border border-[var(--lc-border)] p-3"><b className="text-[var(--lc-accent)]">read</b><p className="text-sm">Scans each input value.</p></div><div className="rounded-xl border border-[var(--lc-border)] p-3"><b className="text-[var(--lc-accent)]">write</b><p className="text-sm">Marks the next valid-prefix position.</p></div></div><RemoveDuplicatesIIVisualizer mode="optimized" title="Optimized two-pointer animation"/><RemoveDuplicatesIIVisualizer mode="brute" title="Brute-force group-and-shift animation"/><h3 className="mt-5 font-bold">Dry run</h3><div className="mt-2 overflow-x-auto rounded-xl border border-[var(--lc-border)]"><table className="w-full min-w-[600px] text-left text-sm"><thead className="bg-[var(--lc-soft)]"><tr>{["read","x","write before","decision","write after"].map(x=><th key={x} className="p-3">{x}</th>)}</tr></thead><tbody>{[[0,1,0,"Keep: write < 2",1],[1,1,1,"Keep: write < 2",2],[2,1,2,"Skip: nums[0] is 1",2],[3,2,2,"Keep: 2 != nums[0]",3],[4,2,3,"Keep: 2 != nums[1]",4],[5,3,4,"Keep: 3 != nums[2]",5]].map(r=><tr key={r[0]} className="border-t border-[var(--lc-border)]">{r.map((v,i)=><td key={i} className="p-3">{v}</td>)}</tr>)}</tbody></table></div><div className="mt-5 rounded-xl border-l-4 border-emerald-600 bg-[var(--lc-soft)] p-4 text-sm"><b>Correctness:</b> The prefix before write always contains accepted values in sorted order, with no value appearing more than twice. If x equals nums[write - 2], the last two accepted values already equal x, so adding it would create a third copy. Otherwise it is safe to write.</div></Section>
      <Section title="Code solutions"><div className="flex flex-wrap gap-2">{Object.entries({brute:"Brute force",optimized:"Optimized"}).map(([k,v])=><button key={k} className={`lc-tab ${method===k?"lc-tab-active":""}`} onClick={()=>setMethod(k)} aria-pressed={method===k}>{v}</button>)}</div><div className="mt-3 flex flex-wrap gap-2">{Object.entries(languages).map(([k,v])=><button key={k} className={`lc-tab ${language===k?"lc-tab-active":""}`} onClick={()=>setLanguage(k)} aria-pressed={language===k}>{v}</button>)}</div><CodePanel method={method} language={language}/><h3 className="mt-5 font-bold">Common mistakes</h3><ul className="mt-2 list-disc space-y-2 pl-6 text-sm"><li>Comparing with write - 1 limits values to one copy. Compare with write - 2.</li><li>Accessing nums[write - 2] before checking write &lt; 2.</li><li>Incrementing write even when a third copy is skipped.</li><li>Returning nums.length instead of write.</li><li>Sorting again and changing the original relative order.</li></ul></Section>
      <Section title="Time and space complexity"><div className="overflow-x-auto rounded-xl border border-[var(--lc-border)]"><table className="w-full text-left text-sm"><thead className="bg-[var(--lc-soft)]"><tr><th className="p-3">Approach</th><th className="p-3">Time</th><th className="p-3">Space</th></tr></thead><tbody><tr className="border-t border-[var(--lc-border)]"><td className="p-3">Brute force</td><td className="p-3">O(n²)</td><td className="p-3">O(1)</td></tr><tr className="border-t border-[var(--lc-border)]"><td className="p-3">Optimized</td><td className="p-3">O(n)</td><td className="p-3">O(1)</td></tr></tbody></table></div></Section>
      <Section title="Interview explanation and practice"><p className="text-sm leading-7">“Because the array is sorted, equal values are consecutive. I maintain a write pointer for the valid prefix and scan each input value once. The first two values are always allowed. After that, I compare the current value with the value two positions behind the write pointer. If they differ, accepting the current value cannot create a third copy, so I write it and advance the pointer. This gives O(n) time and O(1) extra space.”</p><div className="mt-4 rounded-xl border border-[var(--lc-border)] p-4"><b>Practice variation</b><p className="mt-2 text-sm">How would you modify the condition if each distinct value could appear at most three times?</p><p className="mt-2 text-sm text-[var(--lc-muted)]">Answer: when write ≥ 3, accept x only if x differs from nums[write - 3].</p></div></Section><Section title="Edge cases and revision card"><ul className="list-disc space-y-2 pl-6 text-sm"><li>All values appear once or twice: keep everything.</li><li>One value appears many times: keep exactly two.</li><li>Single element, negative values, and duplicates at the end.</li><li>General rule for at most k copies: when write ≥ k, accept x only if x != nums[write - k].</li></ul><div className="mt-4 rounded-xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4"><b>Remember:</b><p className="mt-2 font-mono text-sm">write &lt; 2 || nums[read] != nums[write - 2]</p><p className="mt-2 text-sm">One pass · O(n) time · O(1) extra space.</p></div><Feedback/><div className="mt-5 flex flex-wrap gap-2 text-xs"><span className="rounded-full border border-[var(--lc-border)] px-3 py-1">Array</span><span className="rounded-full border border-[var(--lc-border)] px-3 py-1">Two pointers</span><span className="rounded-full border border-[var(--lc-border)] px-3 py-1">In-place overwrite</span><span className="rounded-full border border-[var(--lc-border)] px-3 py-1">Sorted array</span></div><p className="mt-4 text-sm"><b>Related practice:</b> <Link className="underline" to="/leetcode/top-interview-150/remove-duplicates-from-sorted-array">#26 Remove Duplicates from Sorted Array</Link> is the one-copy version of this pattern.</p><div className="mt-5 flex flex-wrap gap-3"><Link className="lc-control" to="/leetcode/top-interview-150/remove-duplicates-from-sorted-array">← Previous: #26</Link><Link className="lc-control" to="/leetcode/top-interview-150">Top Interview 150</Link><Link className="lc-control" to="/leetcode/top-interview-150/majority-element">Next: #169 →</Link></div></Section>
    </article>
  </main>;
}