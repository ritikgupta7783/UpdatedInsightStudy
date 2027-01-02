import { row, recorder } from "./frames.js";

const R = String.raw;

export default [
{
  id: 209, pattern: "Variable-size sliding window", related: [3, 167, 11],
  name: "minSubArrayLen", params: [["target", "int"], ["nums", "int[]"]], returns: "int",
  intro: {
    learn: "How a window that grows and shrinks finds the shortest block of elements meeting a condition.",
    prerequisites: "Arrays, loops and running sums.",
    time: "About 25 minutes on a first try. This is a guide, not a target.",
  },
  problem: "You get a list of positive integers and a target. Find the fewest neighbouring elements whose sum is at least target. Return 0 if no block reaches it.",
  understand: [
    ["What is given?", "nums, a list of positive integers, and target."],
    ["What must we find?", "The length of the shortest subarray with sum greater than or equal to target."],
    ["What is a subarray?", "A continuous block of elements. You cannot skip or reorder."],
    ["What does the output mean?", "A length, not the elements and not their sum. 0 means no subarray qualifies."],
    ["Why does “positive” matter?", "Adding an element always raises the sum, and removing one always lowers it."],
  ],
  examples: [
    { args: [7, [2, 3, 1, 2, 4, 3]], expected: 2, note: "[4, 3] sums to 7." },
    { args: [4, [1, 4, 4]], expected: 1, note: "A single 4 is enough." },
    { args: [11, [1, 1, 1, 1, 1, 1, 1, 1]], expected: 0, note: "The whole array sums to only 8." },
  ],
  constraints: [
    "Up to 100,000 elements: checking every subarray one by one from scratch is too slow.",
    "Each element is from 1 to 10,000, so the total is at most 1,000,000,000 and fits in a 32-bit integer.",
    "target is from 1 to 1,000,000,000.",
  ],
  hints: [
    "Fix where the block starts. How far must it extend?",
    "When the start moves right by one, can the required end ever move left?",
    "Keep one running sum. Add on the right; while it is large enough, record the length and remove from the left.",
  ],
  question: "Once a window is large enough, is there any reason to extend it further?",
  observation: "No. With positive numbers, a longer window from the same start is never shorter, so we shrink from the left instead.",
  engineer: [
    "Is the block required to be continuous?",
    "What would break if some numbers were negative?",
    "What should I return when nothing qualifies, and how do I avoid returning a placeholder value?",
    "How many times can each element be added and removed?",
  ],
  brute: {
    idea: "For every start, add elements one by one until the sum reaches target.",
    structures: "One running sum for the current start.",
    steps: ["Choose a start position.", "Add elements to the right while the sum is below target.", "When it reaches target, record the length and go to the next start."],
    trace(target, nums) {
      const { frames, add } = recorder();
      let best = 0;
      for (let i = 0; i < nums.length; i++) {
        let sum = 0;
        for (let j = i; j < nums.length; j++) {
          sum += nums[j];
          const ok = sum >= target;
          if (ok && (best === 0 || j - i + 1 < best)) best = j - i + 1;
          add(ok ? "Reached" : "Extend", `Sum of positions ${i} to ${j} is ${sum}.`, [row("nums", nums, { i, j }, Array.from({ length: j - i + 1 }, (_, k) => i + k))], { sum, best });
          if (ok) break;
        }
      }
      return { frames, result: best };
    },
    works: "Every start is tried, and the first end that reaches target gives the shortest block for that start.",
    improve: "Each new start adds up the same elements again.",
    time: "O(n²)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int minSubArrayLen(int target, vector<int>& nums) {
        int best = 0, n = nums.size();
        for (int i = 0; i < n; i++) {
            int sum = 0;
            for (int j = i; j < n; j++) {
                sum += nums[j];
                if (sum >= target) {                     // shortest for this start
                    if (best == 0 || j - i + 1 < best) best = j - i + 1;
                    break;
                }
            }
        }
        return best;
    }
};`,
      python: R`
class Solution:
    def minSubArrayLen(self, target: int, nums: List[int]) -> int:
        best = 0
        for i in range(len(nums)):
            total = 0
            for j in range(i, len(nums)):
                total += nums[j]
                if total >= target:              # shortest for this start
                    if best == 0 or j - i + 1 < best:
                        best = j - i + 1
                    break
        return best`,
      java: R`
class Solution {
    public int minSubArrayLen(int target, int[] nums) {
        int best = 0;
        for (int i = 0; i < nums.length; i++) {
            int sum = 0;
            for (int j = i; j < nums.length; j++) {
                sum += nums[j];
                if (sum >= target) {                     // shortest for this start
                    if (best == 0 || j - i + 1 < best) best = j - i + 1;
                    break;
                }
            }
        }
        return best;
    }
}`,
      javascript: R`
var minSubArrayLen = function(target, nums) {
    let best = 0;
    for (let i = 0; i < nums.length; i++) {
        let sum = 0;
        for (let j = i; j < nums.length; j++) {
            sum += nums[j];
            if (sum >= target) {                         // shortest for this start
                if (best === 0 || j - i + 1 < best) best = j - i + 1;
                break;
            }
        }
    }
    return best;
};`,
    },
  },
  optimize: [
    "Bottleneck: the sum is rebuilt from zero for every start.",
    "Observation: removing the first element turns the sum for one start into a sum for the next.",
    "Because all numbers are positive, the end never has to move back, so both ends only move right.",
  ],
  optimized: {
    idea: "Grow the window on the right. While its sum is at least target, record its length and shrink from the left.",
    structures: "None. Two positions, a running sum and the best length.",
    steps: ["Set left = 0, sum = 0 and best = 0.", "For each right, add nums[right] to sum.", "While sum is at least target, update best, subtract nums[left] and move left.", "Return best."],
    trace(target, nums) {
      const { frames, add } = recorder();
      let left = 0, sum = 0, best = 0;
      const show = right => [row("nums", nums, left <= right ? { left, right } : { right }, Array.from({ length: Math.max(0, right - left + 1) }, (_, k) => left + k))];
      for (let right = 0; right < nums.length; right++) {
        sum += nums[right];
        add("Grow", `Add ${nums[right]}. The sum is ${sum}.`, show(right), { sum, best });
        while (sum >= target) {
          const length = right - left + 1;
          if (best === 0 || length < best) best = length;
          sum -= nums[left];
          add("Shrink", `Length ${length} reaches the target. Remove ${nums[left]} from the left.`, show(right), { sum: sum + nums[left], best });
          left++;
        }
      }
      return { frames, result: best };
    },
    works: "Every element enters the window once and leaves at most once.",
    correct: "For each right end, shrinking finds the longest start position that still fails, and records the last one that succeeds. A start that has been dropped already reached target with an earlier end, so pairing it with a later end could only give a longer block.",
    time: "O(n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int minSubArrayLen(int target, vector<int>& nums) {
        int left = 0, sum = 0, best = 0;
        for (int right = 0; right < nums.size(); right++) {
            sum += nums[right];                          // grow
            while (sum >= target) {                      // shrink while valid
                if (best == 0 || right - left + 1 < best) best = right - left + 1;
                sum -= nums[left++];
            }
        }
        return best;
    }
};`,
      python: R`
class Solution:
    def minSubArrayLen(self, target: int, nums: List[int]) -> int:
        left = total = best = 0
        for right, value in enumerate(nums):
            total += value                       # grow
            while total >= target:               # shrink while valid
                if best == 0 or right - left + 1 < best:
                    best = right - left + 1
                total -= nums[left]
                left += 1
        return best`,
      java: R`
class Solution {
    public int minSubArrayLen(int target, int[] nums) {
        int left = 0, sum = 0, best = 0;
        for (int right = 0; right < nums.length; right++) {
            sum += nums[right];                          // grow
            while (sum >= target) {                      // shrink while valid
                if (best == 0 || right - left + 1 < best) best = right - left + 1;
                sum -= nums[left++];
            }
        }
        return best;
    }
}`,
      javascript: R`
var minSubArrayLen = function(target, nums) {
    let left = 0, sum = 0, best = 0;
    for (let right = 0; right < nums.length; right++) {
        sum += nums[right];                              // grow
        while (sum >= target) {                          // shrink while valid
            if (best === 0 || right - left + 1 < best) best = right - left + 1;
            sum -= nums[left++];
        }
    }
    return best;
};`,
    },
  },
  dryTable: {
    caption: "target = 7, nums = [2,3,1,2,4,3].",
    head: ["right", "Sum after adding", "Shrinking (lengths that qualify)", "Best"],
    rows: [["0", "2", "none", "0"], ["1", "5", "none", "0"], ["2", "6", "none", "0"], ["3", "8", "4, then sum 6", "4"], ["4", "10", "4, 3, then sum 6", "3"], ["5", "9", "3, 2, then sum 3", "2"]],
  },
  alternative: "The follow-up asks for O(n log n). Build prefix sums, which only increase because the numbers are positive. For each start, binary search for the first prefix that is at least the start prefix plus target. It uses O(n) extra space and is slower than the window.",
  complexity: [
    "right moves n times and left moves at most n times in total, so the inner loop does not make it O(n²).",
    "Only the two positions, the sum and the best length are stored.",
  ],
  edges: ["No subarray qualifies.", "One element is enough.", "The whole array is needed.", "The best block is at the end."],
  tests: [
    ["Nothing qualifies", [100, [1, 2, 3]], 0],
    ["Single element, enough", [5, [5]], 1],
    ["Single element, too small", [6, [5]], 0],
    ["Whole array", [15, [1, 2, 3, 4, 5]], 5],
    ["Block at the end", [9, [1, 1, 1, 4, 5]], 2],
  ],
  mistakes: [
    "Using if instead of while when shrinking. The window may stay longer than necessary.",
    "Returning the large starting value when nothing qualifies. The answer must be 0.",
    "Writing the length as right − left. Both ends are included, so add 1.",
    "Testing sum > target. A sum exactly equal to target also qualifies.",
    "Using this window on arrays with negative numbers, where removing an element can raise the sum.",
  ],
  takeaway: "Grow until valid, then shrink while still valid.",
  interview: "“All values are positive, so I keep a window and its sum. I extend right, and while the sum reaches target I record the length and remove from the left. Each element is added and removed at most once, so it is O(n).”",
  interviewer: {
    testing: "Why the window is valid here, why the nested loop is still linear, and careful handling of the no-answer case.",
    followUps: [
      "Write the O(n log n) solution with prefix sums and binary search.",
      "What if negative numbers are allowed? (The window fails; prefix sums with a deque are one way.)",
      "How would you also return the start and end positions?",
    ],
  },
  patternGuide: {
    clues: ["A continuous block is required.", "You want the shortest or longest block meeting a condition.", "Growing and shrinking change the condition in one direction only."],
    when: "Once the window is valid, making it larger keeps it valid.",
    whenNot: "When values can be negative, or the chosen elements need not be neighbours.",
  },
  practice: "Next, compare with Longest Substring Without Repeating Characters, where the window tracks repeats instead of a sum.",
  revision: [
    ["Core idea", "Extend right, shrink left while the sum is enough."],
    ["Pattern", "Variable-size sliding window."],
    ["Key observation", "Positive numbers make the sum move in one direction."],
    ["Complexity", "O(n) time, O(1) space."],
    ["In interviews", "Say why each element is handled at most twice."],
  ],
  edgeArgs: [[100, [1, 2, 3]], [5, [5]], [15, [1, 2, 3, 4, 5]], [1, [1]]],
  random: rand => [rand(1, 30), Array.from({ length: rand(1, 12) }, () => rand(1, 9))],
},
];
