import { row, recorder } from "./frames.js";

const R = String.raw;
const many = (rand, n, low, high) => Array.from({ length: n }, () => rand(low, high));

export default [
{
  id: 11, pattern: "Two pointers from both ends",
  name: "maxArea", params: [["height", "int[]"]], returns: "int",
  problem: "Each number is a vertical line. Choose two lines to make a container with the floor. It holds (distance between them) × (shorter height). Return the largest amount.",
  examples: [
    { args: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49, note: "Lines of height 8 and 7 are 7 apart: 7 × 7 = 49." },
    { args: [[1, 1]], expected: 1, note: "Width 1 × height 1." },
  ],
  hints: ["Start with the widest container.", "Which line limits the amount of water?", "Moving the taller line can never help. Move the shorter one."],
  question: "If we make the container narrower, what must improve?",
  observation: "Width only gets smaller as pointers move inward, so only a taller short side can help.",
  brute: {
    idea: "Try every pair of lines.",
    structures: "None beyond the best area.",
    steps: ["Choose a left line.", "Try every line to its right.", "Keep the largest area."],
    trace(height) {
      const { frames, add } = recorder();
      let best = 0;
      for (let i = 0; i < height.length; i++) for (let j = i + 1; j < height.length; j++) {
        const area = (j - i) * Math.min(height[i], height[j]);
        best = Math.max(best, area);
        add("Try pair", `Width ${j - i} × height ${Math.min(height[i], height[j])} = ${area}.`, [row("height", height, { i, j }, [i, j])], { best });
      }
      return { frames, result: best };
    },
    works: "All pairs are measured, so the maximum cannot be missed.",
    improve: "Most pairs cannot possibly beat the best.", time: "O(n²)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int maxArea(vector<int>& height) {
        int best = 0, n = height.size();
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)         // every pair
                best = max(best, (j - i) * min(height[i], height[j]));
        return best;
    }
};`,
      python: R`
class Solution:
    def maxArea(self, height: List[int]) -> int:
        best = 0
        for i in range(len(height)):
            for j in range(i + 1, len(height)):   # every pair
                best = max(best, (j - i) * min(height[i], height[j]))
        return best`,
      java: R`
class Solution {
    public int maxArea(int[] height) {
        int best = 0, n = height.length;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)         // every pair
                best = Math.max(best, (j - i) * Math.min(height[i], height[j]));
        return best;
    }
}`,
      javascript: R`
var maxArea = function(height) {
    let best = 0;
    for (let i = 0; i < height.length; i++)
        for (let j = i + 1; j < height.length; j++)     // every pair
            best = Math.max(best, (j - i) * Math.min(height[i], height[j]));
    return best;
};`,
    },
  },
  optimized: {
    idea: "Start at both ends and always move the shorter line inward.",
    structures: "None. Two positions and the best area.",
    steps: ["Set left and right at the ends.", "Measure the area.", "Move the pointer with the shorter line.", "Stop when they meet."],
    trace(height) {
      const { frames, add } = recorder();
      let l = 0, r = height.length - 1, best = 0;
      while (l < r) {
        const area = (r - l) * Math.min(height[l], height[r]);
        best = Math.max(best, area);
        const moveLeft = height[l] <= height[r];
        add("Measure", `Area ${area}. The ${moveLeft ? "left" : "right"} line is not taller, so move it.`, [row("height", height, { l, r }, [l, r])], { area, best });
        if (moveLeft) l++; else r--;
      }
      return { frames, result: best };
    },
    works: "Each step throws away one line for good, so there are at most n − 1 steps.",
    correct: "Any other container using the shorter line is narrower and no taller than the current one, so that line can never give a better area.",
    time: "O(n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int maxArea(vector<int>& height) {
        int l = 0, r = height.size() - 1, best = 0;
        while (l < r) {
            best = max(best, (r - l) * min(height[l], height[r]));
            if (height[l] <= height[r]) l++;     // drop the shorter line
            else r--;
        }
        return best;
    }
};`,
      python: R`
class Solution:
    def maxArea(self, height: List[int]) -> int:
        l, r, best = 0, len(height) - 1, 0
        while l < r:
            best = max(best, (r - l) * min(height[l], height[r]))
            if height[l] <= height[r]:     # drop the shorter line
                l += 1
            else:
                r -= 1
        return best`,
      java: R`
class Solution {
    public int maxArea(int[] height) {
        int l = 0, r = height.length - 1, best = 0;
        while (l < r) {
            best = Math.max(best, (r - l) * Math.min(height[l], height[r]));
            if (height[l] <= height[r]) l++;     // drop the shorter line
            else r--;
        }
        return best;
    }
}`,
      javascript: R`
var maxArea = function(height) {
    let l = 0, r = height.length - 1, best = 0;
    while (l < r) {
        best = Math.max(best, (r - l) * Math.min(height[l], height[r]));
        if (height[l] <= height[r]) l++;         // drop the shorter line
        else r--;
    }
    return best;
};`,
    },
  },
  takeaway: "Widest first, then drop the shorter side.",
  interview: "“The shorter line limits the area, and every other pair with it is narrower, so I can safely discard it. That gives O(n).”",
  practice: "Compare with problem 42, Trapping Rain Water.",
  edgeArgs: [[[0, 0]], [[4, 3, 2, 1, 4]]],
  random: rand => [many(rand, rand(2, 12), 0, 9)],
  intro: {"learn": "How to discard many pairs safely with one comparison, even when the array is not sorted.", "prerequisites": "Arrays, loops, min and max. Two Sum II (question 167) is a good warm-up.", "time": "About 25 minutes on a first try. This is a guide, not a target."},
  understand: [["What is given?", "height, a list of line heights. Line i stands at position i."], ["What must we find?", "The largest amount of water any two lines can hold."], ["What does the output mean?", "An area: width (difference of positions) times the shorter height."], ["Can the container be tilted?", "No. Water rises only to the shorter line."], ["Do the lines in between matter?", "No. They do not block or reduce the water."]],
  constraints: ["2 to 100,000 lines: all pairs is about 5 billion, too slow.", "Heights are from 0 to 10,000. The largest area is just under 1,000,000,000, so it fits in a 32-bit integer."],
  engineer: ["What two quantities decide the area?", "Which starting pair has the largest possible width?", "If I move a pointer inward, what is guaranteed to get smaller?", "Is sorting allowed here, or would it destroy something I need?"],
  optimize: ["Bottleneck: brute force measures about n²/2 pairs.", "Observation: with the widest pair, the shorter line already has the best partner it can ever get.", "So that line can be discarded, and one line is removed per comparison."],
  dryTable: {"caption": "height = [1,8,6,2,5,4,8,3,7].", "head": ["left (height)", "right (height)", "Area", "Best", "Move"], "rows": [["0 (1)", "8 (7)", "8", "8", "left"], ["1 (8)", "8 (7)", "49", "49", "right"], ["1 (8)", "7 (3)", "18", "49", "right"], ["1 (8)", "6 (8)", "40", "49", "left (equal)"], ["2 (6)", "6 (8)", "24", "49", "left"], ["3 (2)", "6 (8)", "6", "49", "left"], ["4 (5)", "6 (8)", "10", "49", "left"], ["5 (4)", "6 (8)", "4", "49", "left"]]},
  complexity: ["Each step moves one pointer, so there are at most n − 1 area calculations.", "Only two positions and the best area are stored."],
  edges: ["Exactly two lines.", "Lines of height 0.", "All heights equal: the two ends win.", "The best pair is not at the ends."],
  tests: [["Two lines", [[1, 1]], 1], ["Zero height", [[0, 5]], 0], ["All equal", [[4, 4, 4, 4]], 12], ["Tall middle pair", [[1, 9, 9, 1]], 9], ["Descending", [[5, 4, 3, 2, 1]], 6]],
  mistakes: ["Moving the taller pointer. The width shrinks and the height cannot rise above the shorter line.", "Using the taller height for the area. The water would spill over the shorter side.", "Using right − left + 1 as the width. The width is the distance, right − left.", "Sorting the heights. Positions decide the width, so sorting destroys the problem.", "Confusing this with Trapping Rain Water, which adds water above every index."],
  interviewer: {"testing": "Whether you can prove that discarding the shorter line is safe, not just describe the pointer moves.", "followUps": ["What do you do when both heights are equal? (Moving either one is safe.)", "Can you skip lines that are no taller than the one just dropped?", "How would you also return the two positions?"]},
  patternGuide: {"clues": ["You choose two ends and the value depends on the distance between them.", "The smaller of the two ends limits the result."], "when": "One comparison proves that every remaining pair using one end is no better.", "whenNot": "When the value depends on everything between the ends in a way you cannot update, or no end can be safely discarded."},
  revision: [["Core idea", "Start widest; drop the shorter line."], ["Pattern", "Two pointers from both ends."], ["Key observation", "The shorter line cannot do better with any narrower partner."], ["Complexity", "O(n) time, O(1) space."], ["In interviews", "Give the discard proof before the code."]],
  related: [167, 42, 15],
},
];
