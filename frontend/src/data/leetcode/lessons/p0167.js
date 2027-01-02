import { row, recorder } from "./frames.js";

const R = String.raw;

export default [
{
  id: 167, pattern: "Two pointers from both ends", related: [125, 11, 15],
  name: "twoSum", params: [["numbers", "int[]"], ["target", "int"]], returns: "int[]",
  intro: {
    learn: "How sorted order lets two pointers rule out many pairs with a single comparison.",
    prerequisites: "Arrays, loops and the idea of sorted order.",
    time: "About 20 minutes on a first try. This is a guide, not a target.",
  },
  problem: "An array is sorted from small to large. Find the two different elements that add up to target, and return their positions, counting from 1.",
  understand: [
    ["What is given?", "numbers, sorted in non-decreasing order, and an integer target."],
    ["What must we find?", "Two positions whose values add up to target. The smaller position comes first."],
    ["What does the output mean?", "[1, 2] means the first and second elements, not array indices 1 and 2."],
    ["What is guaranteed?", "Exactly one pair works, and one element cannot be used twice."],
    ["What is required?", "Constant extra space."],
  ],
  examples: [
    { args: [[2, 7, 11, 15], 9], expected: [1, 2], note: "2 + 7 = 9." },
    { args: [[2, 3, 4], 6], expected: [1, 3], note: "2 + 4 = 6. The 3 cannot be used twice." },
    { args: [[-1, 0], -1], expected: [1, 2], note: "Negative values are allowed." },
  ],
  constraints: [
    "2 to 30,000 elements: checking every pair means up to about 450 million pairs.",
    "Values and target are between -1000 and 1000.",
    "The array is already sorted, which is the clue to use.",
    "Exactly one solution exists, so there is no “not found” case to design.",
  ],
  hints: [
    "Add the smallest and the largest value. Compare the result with target.",
    "If the sum is too small, can the smallest value belong to any valid pair?",
    "Keep one pointer at each end and move exactly one of them each step.",
  ],
  question: "If numbers[left] + numbers[right] is too large, which element can you throw away for good?",
  observation: "The right one. Even with the smallest remaining partner it is too large, so it fits with nobody.",
  engineer: [
    "What does “sorted” let me conclude that I could not conclude otherwise?",
    "Can there be duplicate values, and can the answer use two equal ones?",
    "Do I return indices starting at 0 or at 1?",
    "Why is a hash map not the right choice here?",
  ],
  brute: {
    idea: "Try every pair of positions and return the first whose sum is target.",
    structures: "None.",
    steps: ["For each position i, look at every later position j.", "If numbers[i] + numbers[j] equals target, return [i + 1, j + 1]."],
    trace(numbers, target) {
      const { frames, add } = recorder();
      for (let i = 0; i < numbers.length; i++)
        for (let j = i + 1; j < numbers.length; j++) {
          const sum = numbers[i] + numbers[j];
          add("Check pair", `${numbers[i]} + ${numbers[j]} = ${sum}${sum === target ? ", which is the target." : "."}`, [row("numbers", numbers, { i, j }, [i, j])], { sum, target });
          if (sum === target) return { frames, result: [i + 1, j + 1] };
        }
      return { frames, result: [] };
    },
    works: "Every pair is examined once, so the valid pair cannot be missed.",
    improve: "It ignores the sorted order. A sum that is far too large tells us nothing about the next pair we try.",
    time: "O(n²)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    vector<int> twoSum(vector<int>& numbers, int target) {
        int n = numbers.size();
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)
                if (numbers[i] + numbers[j] == target)
                    return {i + 1, j + 1};               // positions start at 1
        return {};
    }
};`,
      python: R`
class Solution:
    def twoSum(self, numbers: List[int], target: int) -> List[int]:
        n = len(numbers)
        for i in range(n):
            for j in range(i + 1, n):
                if numbers[i] + numbers[j] == target:
                    return [i + 1, j + 1]        # positions start at 1
        return []`,
      java: R`
class Solution {
    public int[] twoSum(int[] numbers, int target) {
        for (int i = 0; i < numbers.length; i++)
            for (int j = i + 1; j < numbers.length; j++)
                if (numbers[i] + numbers[j] == target)
                    return new int[] {i + 1, j + 1};     // positions start at 1
        return new int[0];
    }
}`,
      javascript: R`
var twoSum = function(numbers, target) {
    for (let i = 0; i < numbers.length; i++)
        for (let j = i + 1; j < numbers.length; j++)
            if (numbers[i] + numbers[j] === target)
                return [i + 1, j + 1];                   // positions start at 1
    return [];
};`,
    },
  },
  optimize: [
    "Bottleneck: brute force decides about one pair at a time.",
    "Observation: the array is sorted, so moving left rightwards never lowers the sum, and moving right leftwards never raises it.",
    "So one comparison with target removes a whole element, together with every pair it belonged to.",
    "A binary search for each partner would give O(n log n), and a hash map O(n) time with O(n) space. Two pointers beat both.",
  ],
  optimized: {
    idea: "Start with the smallest and the largest element. Move the pointer that can bring the sum closer to target.",
    structures: "None. Two integer positions.",
    steps: ["Set left to the first position and right to the last.", "Add the two values.", "If the sum equals target, return both positions plus 1.", "If the sum is smaller, move left forward. If it is larger, move right back."],
    trace(numbers, target) {
      const { frames, add } = recorder();
      let left = 0, right = numbers.length - 1;
      while (left < right) {
        const sum = numbers[left] + numbers[right];
        const move = sum === target ? "found" : sum < target ? "too small: move left forward" : "too large: move right back";
        add(sum === target ? "Found" : sum < target ? "Too small" : "Too large", `${numbers[left]} + ${numbers[right]} = ${sum}, ${move}.`, [row("numbers", numbers, { left, right }, [left, right])], { sum, target });
        if (sum === target) return { frames, result: [left + 1, right + 1] };
        if (sum < target) left++; else right--;
      }
      return { frames, result: [] };
    },
    works: "Each step removes one element that cannot be part of the answer, so the window keeps containing the answer while it shrinks.",
    correct: "Let the answer be at positions a < b. As long as left ≤ a and right ≥ b, consider the first time one pointer reaches its answer position. If left = a and right > b, the sum is at least target, and it cannot equal target because the solution is unique, so right moves. The case right = b is the mirror image. So neither pointer passes the answer.",
    time: "O(n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    vector<int> twoSum(vector<int>& numbers, int target) {
        int left = 0, right = numbers.size() - 1;
        while (left < right) {
            int sum = numbers[left] + numbers[right];
            if (sum == target) return {left + 1, right + 1};
            if (sum < target) left++;                    // need a larger sum
            else right--;                                // need a smaller sum
        }
        return {};
    }
};`,
      python: R`
class Solution:
    def twoSum(self, numbers: List[int], target: int) -> List[int]:
        left, right = 0, len(numbers) - 1
        while left < right:
            total = numbers[left] + numbers[right]
            if total == target:
                return [left + 1, right + 1]
            if total < target:
                left += 1        # need a larger sum
            else:
                right -= 1       # need a smaller sum
        return []`,
      java: R`
class Solution {
    public int[] twoSum(int[] numbers, int target) {
        int left = 0, right = numbers.length - 1;
        while (left < right) {
            int sum = numbers[left] + numbers[right];
            if (sum == target) return new int[] {left + 1, right + 1};
            if (sum < target) left++;                    // need a larger sum
            else right--;                                // need a smaller sum
        }
        return new int[0];
    }
}`,
      javascript: R`
var twoSum = function(numbers, target) {
    let left = 0, right = numbers.length - 1;
    while (left < right) {
        const sum = numbers[left] + numbers[right];
        if (sum === target) return [left + 1, right + 1];
        if (sum < target) left++;                        // need a larger sum
        else right--;                                    // need a smaller sum
    }
    return [];
};`,
    },
  },
  dryTable: {
    caption: "numbers = [2, 7, 11, 15], target = 9.",
    head: ["left value", "right value", "Sum", "Decision"],
    rows: [["2", "15", "17", "too large, move right"], ["2", "11", "13", "too large, move right"], ["2", "7", "9", "found: return [1, 2]"]],
  },
  complexity: [
    "Every step moves one pointer inward, so there are at most n − 1 steps.",
    "Only two positions and one sum are stored.",
  ],
  edges: ["Only two elements.", "Negative values.", "Two equal values forming the answer.", "The answer at both ends."],
  tests: [
    ["Two elements", [[1, 2], 3], [1, 2]],
    ["Equal values", [[1, 3, 3, 9], 6], [2, 3]],
    ["Both ends", [[-5, 0, 4, 10], 5], [1, 4]],
    ["All negative", [[-10, -7, -3, -1], -8], [2, 4]],
    ["Last two", [[1, 2, 8, 9], 17], [3, 4]],
  ],
  mistakes: [
    "Returning left and right without adding 1. Every position comes out one too small.",
    "Looping while left <= right. That can use the same element twice.",
    "Moving the wrong pointer. A sum that is too small needs a larger left value, not a smaller right value.",
    "Using a hash map. It works, but breaks the constant extra space requirement.",
  ],
  takeaway: "Sorted array plus a pair condition: compare from both ends and discard one element per step.",
  interview: "“The array is sorted, so I start at both ends. If the sum is too small, the left element cannot pair with anything, so I move it. If it is too large, I move the right one. O(n) time and O(1) space.”",
  interviewer: {
    testing: "Whether you use the sorted order, can justify discarding an element, and handle 1-indexed output.",
    followUps: [
      "What changes if the array is not sorted? (Use a hash map, or sort pairs of value and index.)",
      "How would you list all distinct pairs when several exist?",
      "How does this become a solution for three numbers? (Fix one and run this on the rest: see 3Sum.)",
    ],
  },
  patternGuide: {
    clues: ["The array is sorted.", "You need a pair matching a sum or difference.", "Extra space must stay constant."],
    when: "Moving a pointer changes the value being tested in a predictable direction.",
    whenNot: "When the array is unsorted and original positions matter. Sorting would lose them, so a hash map is simpler.",
  },
  practice: "Try 3Sum next; it uses this method inside a loop.",
  revision: [
    ["Core idea", "Pointers at both ends; move according to the sum."],
    ["Pattern", "Two pointers from both ends."],
    ["Key observation", "One comparison eliminates one element completely."],
    ["Complexity", "O(n) time, O(1) space."],
    ["In interviews", "Explain why the discarded element cannot be in the answer."],
  ],
  edgeArgs: [[[1, 2], 3], [[1, 3, 3, 9], 6], [[-5, 0, 4, 10], 5], [[-1000, 1000], 0]],
  random: rand => {
    for (;;) {
      const numbers = Array.from({ length: rand(2, 10) }, () => rand(-20, 20)).sort((a, b) => a - b);
      const i = rand(0, numbers.length - 2), j = rand(i + 1, numbers.length - 1), target = numbers[i] + numbers[j];
      let pairs = 0;
      numbers.forEach((x, a) => numbers.slice(a + 1).forEach(y => { if (x + y === target) pairs++; }));
      if (pairs === 1) return [numbers, target];     // the problem promises exactly one
    }
  },
},
];
