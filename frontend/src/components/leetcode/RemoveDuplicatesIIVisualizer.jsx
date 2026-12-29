import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from "lucide-react";

function makeFrames(mode) {
  const nums = [1, 1, 1, 2, 2, 3];
  const frames = [];
  if (mode === "optimized") {
    let write = 0;
    frames.push({ nums: [...nums], read: -1, write, compared: [], written: -1, message: "Start with an empty valid prefix. read scans the input; write marks the next free position." });
    for (let read = 0; read < nums.length; read++) {
      const value = nums[read];
      const keep = write < 2 || value !== nums[write - 2];
      frames.push({ nums: [...nums], read, write, compared: write >= 2 ? [write - 2, read] : [read], written: -1, message: keep ? (write < 2 ? `Keep ${value}: the first two values are always allowed.` : `Keep ${value}: it differs from nums[write - 2], so it will not create a third copy.`) : `Skip ${value}: nums[write - 2] is also ${value}, so two copies are already in the valid prefix.` });
      if (keep) {
        nums[write] = value;
        write++;
        frames.push({ nums: [...nums], read, write, compared: [], written: write - 1, message: `Write ${value} at index ${write - 1}. The valid prefix now contains ${write} values.` });
      }
    }
    frames.push({ nums: [...nums], read: nums.length, write, compared: [], written: -1, message: `Done. Return k = ${write}; valid prefix: [${nums.slice(0, write).join(", ")}].` });
  } else {
    let i = 0;
    let n = nums.length;
    frames.push({ nums: [...nums], length: n, read: i, write: 0, compared: [], written: -1, message: "Brute force: find one equal-value group, keep at most two copies, then shift the suffix over any extras." });
    while (i < n) {
      let count = 1;
      while (i + count < n && nums[i + count] === nums[i]) count++;
      frames.push({ nums: [...nums], length: n, read: i, write: i + Math.min(count, 2), compared: Array.from({ length: count }, (_, j) => i + j), written: -1, message: `Found ${count} consecutive copy/copies of ${nums[i]}. Keep ${Math.min(count, 2)}.` });
      const extra = Math.max(0, count - 2);
      if (extra) {
        for (let j = i + 2; j + extra < n; j++) {
          nums[j] = nums[j + extra];
          frames.push({ nums: [...nums], length: n, read: i, write: j, compared: [j, j + extra], written: j, message: `Shift nums[${j + extra}] left into nums[${j}] to close the gap.` });
        }
        n -= extra;
        frames.push({ nums: [...nums], length: n, read: i, write: i + 2, compared: [], written: -1, message: `Removed ${extra} extra copy/copies. Active length is now ${n}.` });
      }
      i += Math.min(count, 2);
    }
    frames.push({ nums: [...nums], length: n, read: n, write: n, compared: [], written: -1, message: `Done. Return k = ${n}; valid prefix: [${nums.slice(0, n).join(", ")}].` });
  }
  return frames;
}

export default function RemoveDuplicatesIIVisualizer({ mode, title }) {
  const frames = useMemo(() => makeFrames(mode), [mode]);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState("1000");
  const [reducedMotion, setReducedMotion] = useState(false);
  const frame = frames[step];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);
  useEffect(() => {
    if (!playing) return undefined;
    if (step >= frames.length - 1) { setPlaying(false); return undefined; }
    const timer = window.setTimeout(() => setStep(current => Math.min(frames.length - 1, current + 1)), Number(speed) * (reducedMotion ? 1.5 : 1));
    return () => window.clearTimeout(timer);
  }, [playing, step, frames.length, speed, reducedMotion]);
  useEffect(() => { setStep(0); setPlaying(false); }, [mode]);

  return <section className="my-5 rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4 sm:p-5" aria-label={title}>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h3 className="font-bold">{title}</h3><p className="text-xs text-[var(--lc-muted)]">Step {step + 1} of {frames.length}</p></div>
      <label className="flex items-center gap-2 text-xs">Speed<select value={speed} onChange={event => setSpeed(event.target.value)} className="rounded-lg border border-[var(--lc-border)] bg-[var(--lc-bg)] px-2 py-1"><option value="1600">Slow</option><option value="1000">Normal</option><option value="450">Fast</option></select></label>
    </div>
    <p className="mt-4 text-xs text-[var(--lc-muted)]">nums · {mode === "optimized" ? "valid prefix length" : "active array length"} = {mode === "optimized" ? frame.write : frame.length}</p>
    <div className="mt-2 flex flex-wrap gap-2">{frame.nums.map((value, index) => {
      const compared = frame.compared.includes(index);
      const labels = [];
      if (index === frame.read) labels.push(mode === "optimized" ? "READ" : "GROUP");
      if (index === frame.write) labels.push(mode === "optimized" ? "WRITE" : "SHIFT");
      const isValid = mode === "optimized" ? index < frame.write : index < frame.length;
      return <div key={index} className="min-w-0 text-center">
        <div className="grid size-10 place-items-center rounded-lg border text-sm font-bold sm:size-12" style={frame.written === index ? { backgroundColor: "var(--lc-write)", color: "var(--lc-write-text)", borderColor: "var(--lc-accent)" } : compared ? { backgroundColor: "var(--lc-compare)", color: "var(--lc-compare-text)", borderColor: "#0EA5E9" } : { backgroundColor: "var(--lc-bg)", color: "var(--lc-text)", borderColor: "var(--lc-border)", opacity: isValid ? 1 : .42 }}>{value}</div>
        <div className="h-4 text-[9px] font-bold text-[var(--lc-accent)]">{labels.join("/")}</div><div className="text-[10px] text-[var(--lc-muted)]">{index}</div>
      </div>;
    })}</div>
    <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-[var(--lc-muted)]"><span>Blue: inspected values</span><span>Orange: write destination</span><span>READ/GROUP: scan position</span><span>WRITE/SHIFT: destination</span></div>
    <p className="mt-4 min-h-16 rounded-xl bg-[var(--lc-soft)] p-3 text-sm leading-6" aria-live="polite">{frame.message}</p>
    <div className="mt-4 flex flex-wrap gap-2">
      <button type="button" onClick={() => { setPlaying(false); setStep(0); }} className="lc-control"><RotateCcw size={15}/> Reset</button>
      <button type="button" onClick={() => { setPlaying(false); setStep(current => Math.max(0, current - 1)); }} disabled={step === 0} className="lc-control"><ArrowLeft size={15}/> Back</button>
      <button type="button" onClick={() => { if (step === frames.length - 1) setStep(0); setPlaying(value => !value); }} className="lc-control">{playing ? <Pause size={15}/> : <Play size={15}/>} {playing ? "Pause" : "Play"}</button>
      <button type="button" onClick={() => { setPlaying(false); setStep(current => Math.min(frames.length - 1, current + 1)); }} disabled={step === frames.length - 1} className="lc-control">Next <ArrowRight size={15}/></button>
    </div>
    {reducedMotion && <p className="mt-2 text-xs text-[var(--lc-muted)]">Reduced-motion preference detected; playback is slowed.</p>}
  </section>;
}
