import { row, recorder } from "./frames.js";

const R = String.raw;
const many = (rand, n, low, high) => Array.from({ length: n }, () => rand(low, high));

export default [
{
  id: 15, pattern: "Sort + two pointers",
  name: "threeSum", params: [["nums", "int[]"]], returns: "int[][]",
  problem: "Find every set of three values, taken from three different positions, that adds up to 0. Do not list the same set of values twice.",
  examples: [
    { args: [[-1, 0, 1, 2, -1, -4]], expected: [[-1, -1, 2], [-1, 0, 1]], note: "Both triples add to 0. Order in the answer does not matter on LeetCode." },
    { args: [[0, 1, 1]], expected: [], note: "No three values add to 0." },
  ],
  constraints: ["3 to 3,000 numbers: O(n³) is billions of steps, O(n²) is fine.", "Values from -100,000 to 100,000, so sums fit in int."],
  hints: ["Would sorting make duplicates easier to skip?", "Fix one value. Now you need two values with a known sum.", "In a sorted list, two pointers can find that pair."],
  question: "Can one fixed value turn this into a two-number problem?",
  observation: "After sorting, fix nums[i] and search to its right for two values summing to −nums[i]. If the sum is too small move left up; if too big move right down.",
  brute: {
    idea: "Sort, try all triples, and keep each set of values once.",
    structures: "A set of the triples already found.",
    steps: ["Sort the numbers.", "Try every i < j < k.", "Save the triple in a set when its sum is 0."],
    trace(nums) {
      const { frames, add } = recorder();
      nums.sort((a, b) => a - b);
      const found = new Map();
      add("Sort", "Sorting makes equal triples look identical.", [row("nums", nums)]);
      for (let i = 0; i < nums.length; i++) for (let j = i + 1; j < nums.length; j++) for (let k = j + 1; k < nums.length; k++) {
        const sum = nums[i] + nums[j] + nums[k];
        const triple = [nums[i], nums[j], nums[k]];
        if (sum === 0) found.set(triple.join(), triple);
        add(sum === 0 ? "Zero sum" : "Try", `${triple.join(" + ")} = ${sum}.`, [row("nums", nums, { i, j, k }, [i, j, k])], { found: found.size });
      }
      return { frames, result: [...found.values()] };
    },
    works: "The set removes repeated triples automatically.",
    improve: "Three nested loops are far too slow for 3,000 numbers.", time: "O(n³)", space: "O(number of answers)",
    code: {
      cpp: R`
class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        set<vector<int>> found;                      // set removes repeats
        int n = nums.size();
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)
                for (int k = j + 1; k < n; k++)
                    if (nums[i] + nums[j] + nums[k] == 0)
                        found.insert({nums[i], nums[j], nums[k]});
        return vector<vector<int>>(found.begin(), found.end());
    }
};`,
      python: R`
class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:
        nums.sort()
        found = {}                          # keeps insert order, no repeats
        n = len(nums)
        for i in range(n):
            for j in range(i + 1, n):
                for k in range(j + 1, n):
                    if nums[i] + nums[j] + nums[k] == 0:
                        found[(nums[i], nums[j], nums[k])] = True
        return [list(t) for t in found]`,
      java: R`
class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        Set<List<Integer>> found = new LinkedHashSet<>();   // no repeats
        int n = nums.length;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)
                for (int k = j + 1; k < n; k++)
                    if (nums[i] + nums[j] + nums[k] == 0)
                        found.add(List.of(nums[i], nums[j], nums[k]));
        return new ArrayList<>(found);
    }
}`,
      javascript: R`
var threeSum = function(nums) {
    nums.sort((a, b) => a - b);
    const found = new Map();                       // key removes repeats
    for (let i = 0; i < nums.length; i++)
        for (let j = i + 1; j < nums.length; j++)
            for (let k = j + 1; k < nums.length; k++)
                if (nums[i] + nums[j] + nums[k] === 0)
                    found.set(nums[i] + "," + nums[j] + "," + nums[k], [nums[i], nums[j], nums[k]]);
    return [...found.values()];
};`,
    },
  },
  optimized: {
    idea: "Sort. For each first value, move two pointers toward each other and skip equal neighbours.",
    structures: "No extra structure; the input is sorted in place.",
    steps: ["Sort.", "Skip a first value equal to the previous one.", "left = i + 1, right = end.", "Move by the sum; after a hit, skip repeated left values."],
    trace(nums) {
      const { frames, add } = recorder();
      nums.sort((a, b) => a - b);
      const out = [];
      add("Sort", "Now a bigger sum means moving right, and equal values sit together.", [row("nums", nums)]);
      for (let i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) { add("Skip", `${nums[i]} was already used as the first value.`, [row("nums", nums, { i }, [i])]); continue; }
        let l = i + 1, r = nums.length - 1;
        while (l < r) {
          const sum = nums[i] + nums[l] + nums[r];
          add(sum === 0 ? "Zero sum" : sum < 0 ? "Too small" : "Too big", `${nums[i]} + ${nums[l]} + ${nums[r]} = ${sum}. ${sum === 0 ? "Save it and move both." : sum < 0 ? "Move left up." : "Move right down."}`, [row("nums", nums, { i, l, r }, [i, l, r])], { found: out.length + (sum === 0 ? 1 : 0) });
          if (sum < 0) l++;
          else if (sum > 0) r--;
          else { out.push([nums[i], nums[l], nums[r]]); l++; r--; while (l < r && nums[l] === nums[l - 1]) l++; }
        }
      }
      return { frames, result: out };
    },
    works: "Sorting tells which pointer to move. Skipping equal values prevents repeated triples without a set.",
    correct: "If the sum is too small, nums[left] cannot work with any right value up to the current one, so dropping it loses nothing. The too-big case is the mirror.",
    time: "O(n²)", space: "O(1) besides sorting and the output",
    code: {
      cpp: R`
class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> answer;
        int n = nums.size();
        for (int i = 0; i + 2 < n; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;     // same first value
            int l = i + 1, r = n - 1;
            while (l < r) {
                int sum = nums[i] + nums[l] + nums[r];
                if (sum < 0) l++;
                else if (sum > 0) r--;
                else {
                    answer.push_back({nums[i], nums[l++], nums[r--]});
                    while (l < r && nums[l] == nums[l - 1]) l++;   // same second value
                }
            }
        }
        return answer;
    }
};`,
      python: R`
class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:
        nums.sort()
        answer = []
        for i in range(len(nums) - 2):
            if i > 0 and nums[i] == nums[i - 1]:     # same first value
                continue
            l, r = i + 1, len(nums) - 1
            while l < r:
                total = nums[i] + nums[l] + nums[r]
                if total < 0:
                    l += 1
                elif total > 0:
                    r -= 1
                else:
                    answer.append([nums[i], nums[l], nums[r]])
                    l += 1
                    r -= 1
                    while l < r and nums[l] == nums[l - 1]:   # same second value
                        l += 1
        return answer`,
      java: R`
class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> answer = new ArrayList<>();
        for (int i = 0; i + 2 < nums.length; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;     // same first value
            int l = i + 1, r = nums.length - 1;
            while (l < r) {
                int sum = nums[i] + nums[l] + nums[r];
                if (sum < 0) l++;
                else if (sum > 0) r--;
                else {
                    answer.add(List.of(nums[i], nums[l++], nums[r--]));
                    while (l < r && nums[l] == nums[l - 1]) l++;   // same second value
                }
            }
        }
        return answer;
    }
}`,
      javascript: R`
var threeSum = function(nums) {
    nums.sort((a, b) => a - b);
    const answer = [];
    for (let i = 0; i + 2 < nums.length; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;       // same first value
        let l = i + 1, r = nums.length - 1;
        while (l < r) {
            const sum = nums[i] + nums[l] + nums[r];
            if (sum < 0) l++;
            else if (sum > 0) r--;
            else {
                answer.push([nums[i], nums[l++], nums[r--]]);
                while (l < r && nums[l] === nums[l - 1]) l++;  // same second value
            }
        }
    }
    return answer;
};`,
    },
  },
  alternative: "For each first value, use a hash set to look for the third value. It is also O(n²) but needs extra care to remove duplicates.",
  takeaway: "Sort, fix one, two pointers, skip repeats.",
  interview: "“I sort, fix each first value and solve the remaining pair with two pointers, skipping duplicates. O(n²).”",
  practice: "Change it to find the triple closest to a target.",
  edgeArgs: [[[0, 0, 0, 0]], [[1, 2, -2, -1]], [[-2, 0, 0, 2, 2]]],
  random: rand => [many(rand, rand(3, 10), -4, 4)],
  intro: {"learn": "How sorting and one fixed value turn a three-number search into a two-number search, and how to avoid duplicates without a set.", "prerequisites": "Sorting and Two Sum II (question 167).", "time": "About 30 to 40 minutes on a first try. This is a guide, not a target."},
  understand: [["What is given?", "nums, an unsorted list of integers."], ["What must we find?", "All different value triples whose sum is 0."], ["What counts as the same triple?", "The same three values in any order. [-1,0,1] and [0,1,-1] are one answer."], ["Can a value repeat inside a triple?", "Yes, if it occurs that many times in nums, as in [-1,-1,2]."], ["What if there is no triple?", "Return an empty list."]],
  engineer: ["If I fix the first number, what is left to solve?", "Do I need original positions in the answer, or only values?", "What does sorting give me besides pointer movement?", "Where exactly can the same triple appear twice?"],
  optimize: ["Bottleneck: brute force searches for the third value one element at a time.", "Observation: fixing one value leaves Two Sum II on the part to its right.", "Sorting costs O(n log n), which is small next to the O(n²) search, and it also places duplicates side by side."],
  dryTable: {"caption": "Sorted input: [-4,-1,-1,0,1,2].", "head": ["First", "left", "right", "Sum", "Action"], "rows": [["-4", "-1", "2", "-3", "move left"], ["-4", "-1", "2", "-3", "move left"], ["-4", "0", "2", "-2", "move left"], ["-4", "1", "2", "-1", "move left"], ["-1", "-1", "2", "0", "save [-1,-1,2]"], ["-1", "0", "1", "0", "save [-1,0,1]"], ["-1", "—", "—", "—", "same first value: skip"], ["0", "1", "2", "3", "move right"]]},
  complexity: ["Sorting is O(n log n).", "There are at most n first values, and the two pointers move at most n times for each, so the search is O(n²).", "Apart from the answer, only a few positions are stored; the sort may use some memory of its own, depending on the language."],
  edges: ["All zeros.", "All positive or all negative.", "Many repeated values.", "Exactly three numbers."],
  tests: [["All zeros", [[0, 0, 0, 0]], [[0, 0, 0]]], ["Three numbers, no answer", [[1, 2, 3]], []], ["Three numbers, answer", [[2, -1, -1]], [[-1, -1, 2]]], ["Repeated pairs", [[-2, 0, 0, 2, 2]], [[-2, 0, 2]]], ["All negative", [[-5, -4, -3]], []]],
  mistakes: ["Returning the same triple twice. It happens when equal first or second values are not skipped.", "Skipping a first value by comparing with the next one instead of the previous one. That loses [-1,-1,2].", "Using one position twice, by letting left start at i or letting left meet right.", "Forgetting to move the pointers after a hit, which loops forever.", "Using a hash map of positions as in Two Sum, then struggling to remove repeats."],
  interviewer: {"testing": "Reducing a problem to one you know, and handling duplicates precisely.", "followUps": ["Can you stop early? (Yes: once the first value is above 0, no triple can reach 0.)", "How would you find the triple closest to a target?", "How does this extend to four numbers? (One more fixed value, O(n³).)"]},
  patternGuide: {"clues": ["Find groups of values with a fixed sum.", "Values matter, original positions do not.", "Duplicate answers must be removed."], "when": "n is a few thousand, so O(n²) is affordable, and sorting is allowed.", "whenNot": "When you must return original positions, or only a single pair is needed in unsorted data."},
  revision: [["Core idea", "Fix one value, solve the pair with two pointers."], ["Pattern", "Sort plus two pointers."], ["Key observation", "Sorting puts duplicates together so they can be skipped."], ["Complexity", "O(n²) time."], ["In interviews", "Point out both places where duplicates are skipped."]],
  related: [167, 11, 125],
},
];
