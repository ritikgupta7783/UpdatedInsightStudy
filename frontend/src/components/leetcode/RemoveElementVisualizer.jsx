import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from "lucide-react";

function buildFrames(mode) {
  const nums = [3, 2, 2, 3];
  const val = 3;
  const frames = [{ nums: [...nums], length: 4, pointers: {}, compared: [], written: -1, note: "Start with four values. The value to remove is 3.", action: "Start" }];

  if (mode === "brute") {
    let length = nums.length;
    let i = 0;
    while (i < length) {
      if (nums[i] === val) {
        const removed = nums[i];
        for (let j = i; j + 1 < length; j++) {
          nums[j] = nums[j + 1];
          frames.push({ nums: [...nums], length, pointers: { i, shift: j }, compared: [j, j + 1], written: j, note: `Remove ${removed}. Shift nums[${j + 1}] left into nums[${j}].`, action: "Shift left" });
        }
        length--;
        frames.push({ nums: [...nums], length, pointers: { i }, compared: [i], written: -1, note: "The active length is now one smaller. Check this index again.", action: "Shorten active part" });
      } else {
        frames.push({ nums: [...nums], length, pointers: { i }, compared: [i], written: -1, note: `nums[${i}] is ${nums[i]}, not 3. Keep it and move forward.`, action: "Keep" });
        i++;
      }
    }
    frames.push({ nums: [...nums], length, pointers: {}, compared: [], written: -1, note: `Return ${length}. Only the first ${length} positions matter.`, action: "Done" });
  } else {
    let write = 0;
    for (let read = 0; read < nums.length; read++) {
      const current = nums[read];
      if (current !== val) {
        nums[write] = current;
        frames.push({ nums: [...nums], length: nums.length, pointers: { read, write }, compared: [read], written: write, note: `${current} is not 3. Copy it to nums[${write}] and advance write.`, action: "Keep + write" });
        write++;
      } else {
        frames.push({ nums: [...nums], length: nums.length, pointers: { read, write }, compared: [read], written: -1, note: `${current} equals 3. Skip it; write does not move.`, action: "Skip" });
      }
    }
    frames.push({ nums: [...nums], length: write, pointers: { read: "end", write }, compared: [], written: -1, note: `Return ${write}. The first ${write} positions contain every kept value.`, action: "Done" });
  }
  return frames;
}

export default function RemoveElementVisualizer({ mode, title }) {
  const frames = useMemo(() => buildFrames(mode), [mode]);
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
    if (step >= frames.length - 1) { setPlaying(false); return undefined; }
    const timer = window.setTimeout(() => setStep(s => Math.min(frames.length - 1, s + 1)), Number(speed) * (reducedMotion ? 1.5 : 1));
    return () => window.clearTimeout(timer);
  }, [playing, step, speed, frames.length, reducedMotion]);
  useEffect(() => { setStep(0); setPlaying(false); }, [mode]);

  return <section className="my-5 rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4 sm:p-5" aria-label={title}>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><p className="text-sm font-bold">{title}</p><p className="text-xs text-[var(--lc-muted)]">Step {step + 1} of {frames.length}</p></div>
      <label className="flex items-center gap-2 text-xs">Speed <select value={speed} onChange={e => setSpeed(e.target.value)} className="rounded-lg border border-[var(--lc-border)] bg-[var(--lc-bg)] px-2 py-1"><option value="1600">Slow</option><option value="1000">Normal</option><option value="450">Fast</option></select></label>
    </div>
    <p className="mt-4 text-xs text-[var(--lc-muted)]">nums · remove val = 3 · active length = {frame.length}</p>
    <div className="mt-2 flex flex-wrap gap-2">{frame.nums.map((value, index) => {
      const active = index < frame.length;
      const compare = frame.compared.includes(index);
      const write = frame.written === index;
      const labels = Object.entries(frame.pointers).filter(([key, pointer]) => pointer === index).map(([key]) => key);
      return <div key={index} className="min-w-0 text-center">
        <div className="grid size-11 place-items-center rounded-lg border text-sm font-bold sm:size-12" style={write ? { backgroundColor: "var(--lc-write)", color: "var(--lc-write-text)", borderColor: "var(--lc-accent)" } : compare ? { backgroundColor: "var(--lc-compare)", color: "var(--lc-compare-text)", borderColor: "#0EA5E9" } : { backgroundColor: "var(--lc-bg)", color: "var(--lc-text)", borderColor: "var(--lc-border)", opacity: active ? 1 : .42 }}>{value}</div>
        <div className="h-4 text-[10px] font-bold text-[var(--lc-accent)]">{labels.join("/")}</div><div className="text-[10px] text-[var(--lc-muted)]">{index}</div>
      </div>;
    })}</div>
    <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-[var(--lc-muted)]"><span>Blue: inspected value</span><span>Orange: destination written</span><span>read / write / i: pointer labels</span><span>Faded: outside active prefix</span></div>
    <p className="mt-4 min-h-12 rounded-xl bg-[var(--lc-soft)] p-3 text-sm leading-6" aria-live="polite"><b>{frame.action}.</b> {frame.note}</p>
    <p className="mt-2 text-xs text-[var(--lc-muted)]">Pointers: {Object.entries(frame.pointers).map(([key, value]) => `${key} = ${value}`).join(" · ") || "No active pointers"}</p>
    <div className="mt-4 flex flex-wrap gap-2">
      <button type="button" onClick={() => { setPlaying(false); setStep(0); }} className="lc-control"><RotateCcw size={15}/> Restart</button>
      <button type="button" onClick={() => { setPlaying(false); setStep(s => Math.max(0, s - 1)); }} disabled={step === 0} className="lc-control"><ArrowLeft size={15}/> Back</button>
      <button type="button" onClick={() => { if (step === frames.length - 1) setStep(0); setPlaying(p => !p); }} className="lc-control">{playing ? <Pause size={15}/> : <Play size={15}/>} {playing ? "Pause" : "Play"}</button>
      <button type="button" onClick={() => { setPlaying(false); setStep(s => Math.min(frames.length - 1, s + 1)); }} disabled={step === frames.length - 1} className="lc-control">Next <ArrowRight size={15}/></button>
    </div>
    {reducedMotion && <p className="mt-2 text-xs text-[var(--lc-muted)]">Reduced motion is enabled. Animation timing is slowed and transitions are minimized.</p>}
  </section>;
}
