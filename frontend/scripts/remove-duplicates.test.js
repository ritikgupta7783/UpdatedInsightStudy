import { buildFrames } from "../src/data/leetcode/removeDuplicatesFrames.js";
function brute(nums) {
  let i = 0;
  while (i + 1 < nums.length) {
    if (nums[i] === nums[i + 1]) nums.splice(i + 1, 1);
    else i++;
  }
  return nums.length;
}
function optimized(nums) {
  if (!nums.length) return 0;
  let write = 1;
  for (let read = 1; read < nums.length; read++) {
    if (nums[read] !== nums[write - 1]) nums[write++] = nums[read];
  }
  return write;
}
function check(fn, input) {
  const expected = [...new Set(input)];
  const nums = [...input];
  const k = fn(nums);
  if (k !== expected.length || nums.slice(0, k).join(",") !== expected.join(",")) {
    throw new Error(JSON.stringify({ input, nums, k, expected }));
  }
}
for (const fn of [brute, optimized]) {
  for (const values of [[1], [1,1], [1,2,3], [1,1,2], [0,0,1,1,1,2,2,3,3,4], [-100,-100,-1,0,0,100], Array(50).fill(7)]) check(fn, values);
  let seed = 26;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed; };
  for (let t = 0; t < 500; t++) {
    const n = 1 + rand() % 200;
    const values = Array.from({length:n}, () => (rand() % 201) - 100).sort((a,b) => a-b);
    check(fn, values);
  }
  check(fn, []);
  if (fn === optimized) check(fn, Array.from({length:30000}, (_, i) => Math.floor(i / 300)));
}
console.log("Remove Duplicates JavaScript tests passed: fixed cases + 500 randomized sorted arrays per approach.");
for (const mode of ["brute", "optimized"]) {
  const frames = buildFrames(mode);
  const last = frames[frames.length - 1];
  if (last.length !== 3 || last.nums.slice(0, last.length).join(",") !== "1,2,3") {
    throw new Error(`The ${mode} animation does not finish with the expected unique prefix.`);
  }
  if (frames.some(frame => !frame.note || !Array.isArray(frame.compared) || !frame.pointers)) {
    throw new Error(`The ${mode} animation contains an incomplete frame.`);
  }
}
console.log("Animation frame checks passed for both approaches.");
