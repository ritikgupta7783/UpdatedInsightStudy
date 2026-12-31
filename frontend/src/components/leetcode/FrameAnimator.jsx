import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from "lucide-react";

const show = value => (value === null || value === undefined ? "·" : value === " " ? "␣" : String(value));

export default function FrameAnimator({ frames, title }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [delay, setDelay] = useState(1200);
  const frame = frames[Math.min(step, frames.length - 1)];
  const last = frames.length - 1;

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setTimeout(() => {
      if (step >= last) setPlaying(false);
      else setStep(step + 1);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [playing, step, last, delay]);

  const go = next => { setPlaying(false); setStep(next); };

  const onKeyDown = event => {
    if (event.target.tagName === "SELECT") return;
    const move = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!move) return;
    event.preventDefault();
    go(Math.min(last, Math.max(0, step + move)));
  };

  return (
    <section tabIndex={0} onKeyDown={onKeyDown} className="my-5 rounded-2xl border border-[var(--lc-border)] bg-[var(--lc-panel)] p-4" aria-label={title}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold">{title} · step {step + 1} of {frames.length}</p>
        <label className="flex items-center gap-2 text-sm">Speed
          <select value={delay} onChange={event => setDelay(Number(event.target.value))} className="ui-input w-auto">
            <option value={2000}>Slow</option><option value={1200}>Normal</option><option value={600}>Fast</option>
          </select>
        </label>
      </div>
      {frame.rows.map(line => (
        <div key={line.label} className="mt-3">
          <p className="text-xs font-semibold text-[var(--lc-muted)]">{line.label}</p>
          <div className="mt-1 flex gap-1 overflow-x-auto pb-1">
            {line.values.map((value, index) => {
              const marked = line.hl.includes(index);
              const names = Object.keys(line.pointers).filter(name => line.pointers[name] === index);
              return (
                <div key={index} className="shrink-0 text-center">
                  <div className={`grid h-11 min-w-11 place-items-center rounded-lg border px-2 text-sm font-bold ${marked ? "border-2 border-[var(--lc-accent)] bg-[var(--lc-soft)] underline" : "border-[var(--lc-border)]"}`}>{show(value)}</div>
                  <div className="h-5 text-xs font-bold text-[var(--lc-accent)]">{names.join(",")}</div>
                  <div className="text-xs text-[var(--lc-muted)]">{index}</div>
                </div>
              );
            })}
            {line.values.length === 0 && <span className="text-sm text-[var(--lc-muted)]">(empty)</span>}
          </div>
        </div>
      ))}
      {Object.keys(frame.vars).length > 0 && (
        <p className="mt-2 flex flex-wrap gap-2 text-sm">
          {Object.entries(frame.vars).map(([name, value]) => <code key={name} className="rounded-md bg-[var(--lc-soft)] px-2 py-1">{name} = {String(value)}</code>)}
        </p>
      )}
      <p className="mt-3 min-h-16 rounded-xl bg-[var(--lc-soft)] p-3 text-sm leading-6" aria-live="polite"><b>{frame.action}.</b> {frame.note}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="ui-btn ui-btn-secondary" onClick={() => go(0)}><RotateCcw size={15} /> Restart</button>
        <button type="button" className="ui-btn ui-btn-secondary" onClick={() => go(Math.max(0, step - 1))} disabled={step === 0}><ArrowLeft size={15} /> Back</button>
        <button type="button" className="ui-btn ui-btn-primary" onClick={() => { if (step === last) setStep(0); setPlaying(!playing); }}>
          {playing ? <Pause size={15} /> : <Play size={15} />} {playing ? "Pause" : "Play"}
        </button>
        <button type="button" className="ui-btn ui-btn-secondary" onClick={() => go(Math.min(last, step + 1))} disabled={step === last}>Next <ArrowRight size={15} /></button>
      </div>
      <p className="mt-2 text-xs text-[var(--lc-muted)]">Tip: use the ← and → keys to step through.</p>
    </section>
  );
}
