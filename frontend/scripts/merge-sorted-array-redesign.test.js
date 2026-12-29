import assert from "node:assert/strict";

function brute(nums1, m, nums2, n) {
  for (let j = 0; j < n; j++) nums1[m + j] = nums2[j];
  for (let end = m + n - 1; end > 0; end--) {
    for (let i = 0; i < end; i++) {
      if (nums1[i] > nums1[i + 1]) {
        [nums1[i], nums1[i + 1]] = [nums1[i + 1], nums1[i]];
      }
    }
  }
}
function optimized(nums1, m, nums2, n) {
  let i = m - 1, j = n - 1, k = m + n - 1;
  while (j >= 0) {
    if (i >= 0 && nums1[i] > nums2[j]) nums1[k--] = nums1[i--];
    else nums1[k--] = nums2[j--];
  }
}
let seed = 880088;
function random(max) { seed = (seed * 48271) % 2147483647; return seed % max; }
for (let test = 0; test < 500; test++) {
  const m = random(9), n = random(9);
  if (m + n === 0) { test--; continue; }
  const left = Array.from({ length: m }, () => random(101) - 50).sort((a, b) => a - b);
  const right = Array.from({ length: n }, () => random(101) - 50).sort((a, b) => a - b);
  const expected = [...left, ...right].sort((a, b) => a - b);
  const input = [...left, ...Array(n).fill(0)];
  const a = [...input], b = [...input];
  brute(a, m, right, n); optimized(b, m, right, n);
  assert.deepEqual(a, expected, `brute case ${test}`);
  assert.deepEqual(b, expected, `optimized case ${test}`);
}
console.log("LeetCode 88: 500 randomized cases passed for both approaches.");
