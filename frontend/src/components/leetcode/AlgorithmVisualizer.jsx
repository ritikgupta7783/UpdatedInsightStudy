import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from "lucide-react";

const initialA = [1, 2, 3, 0, 0, 0];
const initialB = [2, 5, 6];

function makeFrames(mode) {
  const a = [...initialA];
  const b = [...initialB];
  const frames = [{ a: [...a], b, pointers: {}, compare: [], write: -1, note: "Start: nums1 has three real values and three empty slots.", action: "Start" }];

  if (mode === "brute") {
    for (let j = 0; j < b.length; j += 1) {
      const k = 3 + j;
      a[k] = b[j];
      frames.push({ a: [...a], b, pointers: { j, k }, compare: [], write: k, note: `Copy nums2[j=${j}] (${b[j]}) into the next free slot nums1[k=${k}].`, action: "Copy" });
    }
    for (let end = a.length - 1; end > 0; end -= 1) {
      for (let i = 0; i < end; i += 1) {
        const left = a[i], right = a[i + 1];
        const swap = left > right;
        if (swap) {
          a[i] = right;
          a[i + 1] = left;
        }
        frames.push({ a: [...a], b, pointers: { i, j: i + 1, end }, compare: [i, i + 1], write: swap ? i + 1 : -1, note: swap ? `Compare ${left} and ${right}. They are out of order, so swap them.` : `Compare ${left} and ${right}. They are already in order, so keep them.`, action: swap ? "Compare + swap" : "Compare" });
      }
    }
    frames.push({ a: [...a], b, pointers: {}, compare: [], write: -1, note: "All adjacent pairs are in order. The array is sorted.", action: "Done" });
  } else {
    let i = 2, j = 2, k = 5;
    while (j >= 0) {
      const leftExists = i >= 0;
      const left = leftExists ? a[i] : null;
      const right = b[j];
      const takeLeft = leftExists && left > right;
      const chosen = takeLeft ? left : right;
      const from = takeLeft ? "nums1" : "nums2";
      a[k] = chosen;
      frames.push({ a: [...a], b, pointers: { i, j, k }, compare: leftExists ? [i, j + 6] : [j + 6], write: k, note: leftExists ? `Compare nums1[i=${i}] = ${left} with nums2[j=${j}] = ${right}. Put the larger value ${chosen} from ${from} into nums1[k=${k}].` : `nums1 has no values left. Copy nums2[j=${j}] = ${right} into nums1[k=${k}].`, action: "Compare + place" });
      if (takeLeft) i -= 1;
      else j -= 1;
      k -= 1;
    }
    frames.push({ a: [...a], b, pointers: { i, j, k }, compare: [], write: -1, note: "nums2 is empty. Any values left in nums1 are already in the correct positions.", action: "Done" });
  }
  return frames;
}

export default function AlgorithmVisualizer({ mode, title }) {
  const frames = useMemo(() => makeFrames(mode), [mode]);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState("1000");
  const [reducedMotion, setReducedMotion] = useState(false);
  const frame = frames[step];

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    if (step >= frames.length - 1) {
      setPlaying(false);
      return undefined;
    }
    const timer = window.setTimeout(() => {
      setStep(current => Math.min(frames.length - 1, current + 1));
    }, Number(speed) * (reducedMotion ? 1.5 : 1));
    return () => window.clearTimeout(timer);
  }, [playing, speed, frames.length, reducedMotion, step]);

  useEffect(() => {
    setStep(0);
    setPlaying(false);
  }, [mode]);

  const pointerLabels = Object.entries(frame.pointers).map(([key, value]) => `${key} = ${value}`).join(" · ") || "No active pointers";

  return (
    <section className="my-5 rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4 sm:p-5" aria-label={title}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div><p className="text-sm font-bold">{title}</p><p className="text-xs text-[var(--lc-muted)]">Step {step + 1} of {frames.length}</p></div>
        <label className="flex items-center gap-2 text-xs"><span>Speed</span><select value={speed} onChange={e => setSpeed(e.target.value)} className="rounded-lg border border-[var(--lc-border)] bg-[var(--lc-bg)] px-2 py-1"><option value="1600">Slow</option><option value="1000">Normal</option><option value="450">Fast</option></select></label>
      </div>
      <div className="mt-4 space-y-3">
        <div><p className="mb-2 text-xs font-semibold text-[var(--lc-muted)]">nums1 — destination array</p><div className="flex flex-wrap gap-1.5">{frame.a.map((value, index) => {
          const isCompared = frame.compare.includes(index);
          const isWrite = frame.write === index;
          const labels = Object.entries(frame.pointers).filter(([key, pointer]) => pointer === index && (key === "i" || key === "k" || (mode === "brute" && frame.action.startsWith("Compare") && (key === "j" || key === "end")) )).map(([key]) => key);
          return <div key={index} className="min-w-0 text-center"><div className="grid size-10 place-items-center rounded-lg border text-sm font-bold sm:size-12" style={isWrite ? { backgroundColor: "var(--lc-write)", color: "var(--lc-write-text)", borderColor: "var(--lc-accent)" } : isCompared ? { backgroundColor: "var(--lc-compare)", color: "var(--lc-compare-text)", borderColor: "#0EA5E9" } : { backgroundColor: "var(--lc-bg)", borderColor: "var(--lc-border)" }}>{value}</div><div className="mt-1 h-4 text-[10px] font-bold text-[var(--lc-accent)]">{labels.join("/")}</div><div className="text-[10px] text-[var(--lc-muted)]">{index}</div></div>;
        })}</div></div>
        <div><p className="mb-2 text-xs font-semibold text-[var(--lc-muted)]">nums2 — source array (read only)</p><div className="flex flex-wrap gap-1.5">{frame.b.map((value, index) => <div key={index} className="text-center"><div className="grid size-10 place-items-center rounded-lg border text-sm font-bold sm:size-12" style={frame.compare.includes(index + 6) ? { backgroundColor: "var(--lc-compare)", color: "var(--lc-compare-text)", borderColor: "#0EA5E9" } : { backgroundColor: "var(--lc-bg)", borderColor: "var(--lc-border)" }}>{value}</div><div className="mt-1 h-4 text-[10px] font-bold text-[var(--lc-accent)]">{(mode === "optimized" || frame.action === "Copy") && frame.pointers.j === index ? "j" : ""}</div><div className="text-[10px] text-[var(--lc-muted)]">{index}</div></div>)}</div></div>
      </div>
      <div className="mt-4 flex flex-wrap gap-3 text-[11px] text-[var(--lc-muted)]"><span>Blue: compared value</span><span>Orange: written value</span><span>i / j / k: pointer labels</span></div>
      <p className="mt-4 min-h-12 rounded-xl bg-[var(--lc-soft)] p-3 text-sm leading-6" aria-live="polite"><b>{frame.action}.</b> {frame.note}</p>
      <p className="mt-2 text-xs text-[var(--lc-muted)]">Pointers: {pointerLabels}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => { setPlaying(false); setStep(0); }} className="lc-control"><RotateCcw size={15}/> Restart</button>
        <button type="button" onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0} className="lc-control"><ArrowLeft size={15}/> Back</button>
        <button type="button" onClick={() => { if (step === frames.length - 1) setStep(0); setPlaying(p => !p); }} className="lc-control" aria-label={playing ? "Pause animation" : "Play animation"}>{playing ? <Pause size={15}/> : <Play size={15}/>} {playing ? "Pause" : "Play"}</button>
        <button type="button" onClick={() => { setPlaying(false); setStep(s => Math.min(frames.length - 1, s + 1)); }} disabled={step === frames.length - 1} className="lc-control">Next <ArrowRight size={15}/></button>
      </div>
      {reducedMotion && <p className="mt-2 text-xs text-[var(--lc-muted)]">Reduced motion is enabled. Animation transitions are minimized.</p>}
    </section>
  );
}
