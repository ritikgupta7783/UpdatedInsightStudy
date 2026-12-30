// Small helpers for building animation frames while an algorithm runs.
export const row = (label, values, pointers = {}, hl = []) => ({ label, values: [...values], pointers, hl });

export function recorder() {
  const frames = [];
  const add = (action, note, rows, vars = {}) => frames.push({ action, note, rows, vars });
  return { frames, add };
}
