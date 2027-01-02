import { row, recorder } from "./frames.js";

const R = String.raw;
const many = (rand, n, low, high) => Array.from({ length: n }, () => rand(low, high));

export default [
// ───────────────────────── 128 Longest Consecutive Sequence
{
  id: 128, pattern: "Hash set", related: [219, 228],
  name: "longestConsecutive", params: [["nums", "int[]"]], returns: "int",
  problem: "Find the length of the longest run of consecutive whole numbers (like 4,5,6,7) that can be made from the values. Positions do not matter. The expected solution is O(n).",
  examples: [
    { args: [[100, 4, 200, 1, 3, 2]], expected: 4, note: "1, 2, 3, 4." },
    { args: [[1, 0, 1, 2]], expected: 3, note: "0, 1, 2. The repeated 1 counts once." },
  ],
  constraints: ["Up to 100,000 values.", "Values from -1,000,000,000 to 1,000,000,000: too wide for an array of flags.", "The list can be empty."],
  hints: ["Sorting works, but costs O(n log n).", "A set tells you quickly whether x + 1 exists.", "Only start counting at x if x − 1 is missing."],
  question: "How do we avoid counting the same run many times?",
  observation: "A run has exactly one smallest value: the one whose predecessor is absent. Count only from those.",
  brute: {
    idea: "Sort, then walk through and measure each run.",
    steps: ["Sort the values.", "Same value: skip.", "One more than the previous: extend the run.", "Otherwise start a new run."],
    trace(nums) {
      const { frames, add } = recorder();
      nums.sort((a, b) => a - b);
      let best = 0, run = 0;
      add("Sort", "Consecutive values are now neighbours.", [row("nums", nums)]);
      for (let i = 0; i < nums.length; i++) {
        const same = i > 0 && nums[i] === nums[i - 1];
        if (!same) run = i > 0 && nums[i] === nums[i - 1] + 1 ? run + 1 : 1;
        best = Math.max(best, run);
        add(same ? "Repeat" : run > 1 ? "Extend" : "New run", same ? `${nums[i]} repeats, so the run stays.` : `${nums[i]} makes the run length ${run}.`, [row("nums", nums, { i }, [i])], { run, best });
      }
      return { frames, result: best };
    },
    works: "After sorting, each run is one continuous block.",
    improve: "Sorting costs O(n log n); the problem asks for O(n).", time: "O(n log n)", space: "O(1) extra or O(n), depending on the sort",
    code: {
      cpp: R`
class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        int best = 0, run = 0;
        for (int i = 0; i < nums.size(); i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;        // repeat
            run = (i > 0 && nums[i] == nums[i - 1] + 1) ? run + 1 : 1;
            best = max(best, run);
        }
        return best;
    }
};`,
      python: R`
class Solution:
    def longestConsecutive(self, nums: List[int]) -> int:
        nums.sort()
        best = run = 0
        for i, x in enumerate(nums):
            if i > 0 and x == nums[i - 1]:        # repeat
                continue
            run = run + 1 if i > 0 and x == nums[i - 1] + 1 else 1
            best = max(best, run)
        return best`,
      java: R`
class Solution {
    public int longestConsecutive(int[] nums) {
        Arrays.sort(nums);
        int best = 0, run = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;        // repeat
            run = (i > 0 && nums[i] == nums[i - 1] + 1) ? run + 1 : 1;
            best = Math.max(best, run);
        }
        return best;
    }
}`,
      javascript: R`
var longestConsecutive = function(nums) {
    nums.sort((a, b) => a - b);
    let best = 0, run = 0;
    for (let i = 0; i < nums.length; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;       // repeat
        run = i > 0 && nums[i] === nums[i - 1] + 1 ? run + 1 : 1;
        best = Math.max(best, run);
    }
    return best;
};`,
    },
  },
  optimized: {
    idea: "Put all values in a set. From each run's start, count upward.",
    steps: ["Build a set.", "For each x in the set, skip if x − 1 exists.", "Count x+1, x+2, … while present.", "Keep the longest."],
    trace(nums) {
      const { frames, add } = recorder();
      const set = new Set(nums), list = [...set];
      let best = 0;
      add("Build set", "Repeats disappear and lookups become fast.", [row("set", list)]);
      list.forEach((x, i) => {
        if (set.has(x - 1)) { add("Not a start", `${x - 1} exists, so ${x} is inside a run.`, [row("set", list, { x: i }, [i])], { best }); return; }
        let end = x;
        while (set.has(end + 1)) end++;
        best = Math.max(best, end - x + 1);
        add("Count run", `${x} starts a run that reaches ${end}: length ${end - x + 1}.`, [row("set", list, { x: i }, list.map((v, k) => (v >= x && v <= end ? k : -1)).filter(k => k >= 0))], { best });
      });
      return { frames, result: best };
    },
    works: "The x − 1 check means each run is walked only once, from its smallest value.",
    correct: "Every run has one start, and from it all members are counted.",
    time: "O(n) on average", space: "O(n)",
    code: {
      cpp: R`
class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_set<int> values(nums.begin(), nums.end());
        int best = 0;
        for (int x : values) {
            if (values.count(x - 1)) continue;       // not the start of a run
            int end = x;
            while (values.count(end + 1)) end++;
            best = max(best, end - x + 1);
        }
        return best;
    }
};`,
      python: R`
class Solution:
    def longestConsecutive(self, nums: List[int]) -> int:
        values = set(nums)
        best = 0
        for x in values:               # loop over the set, not nums
            if x - 1 in values:        # not the start of a run
                continue
            end = x
            while end + 1 in values:
                end += 1
            best = max(best, end - x + 1)
        return best`,
      java: R`
class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> values = new HashSet<>();
        for (int x : nums) values.add(x);
        int best = 0;
        for (int x : values) {
            if (values.contains(x - 1)) continue;    // not the start of a run
            int end = x;
            while (values.contains(end + 1)) end++;
            best = Math.max(best, end - x + 1);
        }
        return best;
    }
}`,
      javascript: R`
var longestConsecutive = function(nums) {
    const values = new Set(nums);
    let best = 0;
    for (const x of values) {
        if (values.has(x - 1)) continue;             // not the start of a run
        let end = x;
        while (values.has(end + 1)) end++;
        best = Math.max(best, end - x + 1);
    }
    return best;
};`,
    },
  },
  edges: ["Empty list: 0.", "All values equal: 1.", "Negative values across zero."],
  mistakes: ["Counting from every value, which becomes O(n²).", "Looping over the original list when it has many repeats.", "Thinking the run must be next to each other in the input."],
  takeaway: "Count only from the start of a run.",
  interview: "“I put values in a hash set and only expand from x when x−1 is absent, so each value is visited a constant number of times.”",
  practice: "Return the run itself, not only its length.",
  edgeArgs: [[[]], [[5, 5, 5]], [[-1, 0, 1]]],
  random: rand => [many(rand, rand(0, 12), -6, 8)],
},
// ───────────────────────── 202 Happy Number
{
  id: 202, pattern: "Cycle detection", related: [141, 128],
  name: "isHappy", params: [["n", "int"]], returns: "bool",
  problem: "Replace a number with the sum of the squares of its digits, again and again. If you reach 1, the number is happy. If you fall into a loop without 1, it is not.",
  examples: [
    { args: [19], expected: true, note: "19 → 82 → 68 → 100 → 1." },
    { args: [2], expected: false, note: "2 → 4 → 16 → 37 → … → 4, a loop." },
  ],
  constraints: ["1 ≤ n ≤ 2³¹ − 1, at most 10 digits.", "After one step the value is below 1,000, so the sequence cannot grow forever."],
  hints: ["What can happen: reach 1, or repeat?", "How do you notice a repeat?", "Two walkers at different speeds will meet inside a loop."],
  question: "How do we know a sequence will never reach 1?",
  observation: "Once a value repeats, everything after it repeats too.",
  brute: {
    idea: "Remember every value in a set and stop on a repeat.",
    steps: ["While n is not 1:", "If n was seen, return false.", "Remember n and compute the next value."],
    trace(n) {
      const { frames, add } = recorder();
      const next = x => [...String(x)].reduce((s, d) => s + d * d, 0);
      const seen = [];
      while (n !== 1 && !seen.includes(n)) {
        seen.push(n);
        add("Step", `${n} → ${[...String(n)].map(d => `${d}²`).join(" + ")} = ${next(n)}.`, [row("seen", seen, {}, [seen.length - 1])], { n });
        n = next(n);
      }
      add(n === 1 ? "Happy" : "Loop", n === 1 ? "We reached 1." : `${n} appeared before, so this loops forever.`, [row("seen", seen, {}, n === 1 ? [] : [seen.indexOf(n)])], { n });
      return { frames, result: n === 1 };
    },
    works: "The set catches the first repeated value.",
    improve: "The set uses memory for every value in the path.", time: "O(log n)", space: "O(log n)",
    code: {
      cpp: R`
class Solution {
public:
    bool isHappy(int n) {
        set<int> seen;
        while (n != 1 && !seen.count(n)) {
            seen.insert(n);
            int sum = 0;
            for (; n > 0; n /= 10) sum += (n % 10) * (n % 10);   // square each digit
            n = sum;
        }
        return n == 1;
    }
};`,
      python: R`
class Solution:
    def isHappy(self, n: int) -> bool:
        seen = set()
        while n != 1 and n not in seen:
            seen.add(n)
            n = sum(int(d) ** 2 for d in str(n))    # square each digit
        return n == 1`,
      java: R`
class Solution {
    public boolean isHappy(int n) {
        Set<Integer> seen = new HashSet<>();
        while (n != 1 && seen.add(n)) {
            int sum = 0;
            for (; n > 0; n /= 10) sum += (n % 10) * (n % 10);   // square each digit
            n = sum;
        }
        return n == 1;
    }
}`,
      javascript: R`
var isHappy = function(n) {
    const seen = new Set();
    while (n !== 1 && !seen.has(n)) {
        seen.add(n);
        let sum = 0;
        for (; n > 0; n = Math.floor(n / 10)) sum += (n % 10) * (n % 10);
        n = sum;
    }
    return n === 1;
};`,
    },
  },
  optimized: {
    idea: "Floyd's method: a slow walker takes one step, a fast walker takes two.",
    steps: ["slow = n, fast = next(n).", "Move slow once and fast twice.", "Stop when fast is 1 or they meet.", "Happy only if fast is 1."],
    trace(n) {
      const { frames, add } = recorder();
      const next = x => [...String(x)].reduce((s, d) => s + d * d, 0);
      let slow = n, fast = next(n);
      add("Start", `slow = ${slow}, fast = ${fast}.`, [row("slow, fast", [slow, fast], { slow: 0, fast: 1 }, [0, 1])]);
      while (fast !== 1 && slow !== fast) {
        slow = next(slow); fast = next(next(fast));
        add("Move", `Slow takes one step to ${slow}; fast takes two to ${fast}.`, [row("slow, fast", [slow, fast], { slow: 0, fast: 1 }, [0, 1])]);
      }
      add(fast === 1 ? "Happy" : "Met", fast === 1 ? "Fast reached 1." : `Both are at ${slow}, inside a loop without 1.`, [row("slow, fast", [slow, fast], { slow: 0, fast: 1 })]);
      return { frames, result: fast === 1 };
    },
    works: "Only two numbers are stored.",
    correct: "In a loop the fast walker gains one step on the slow one each turn, so they must meet. If 1 is reached it stays 1, so fast finds it.",
    time: "O(log n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    bool isHappy(int n) {
        int slow = n, fast = next(n);
        while (fast != 1 && slow != fast) {
            slow = next(slow);
            fast = next(next(fast));        // twice as fast
        }
        return fast == 1;
    }
private:
    int next(int x) {
        int sum = 0;
        for (; x > 0; x /= 10) sum += (x % 10) * (x % 10);
        return sum;
    }
};`,
      python: R`
class Solution:
    def isHappy(self, n: int) -> bool:
        def step(x):
            return sum(int(d) ** 2 for d in str(x))

        slow, fast = n, step(n)
        while fast != 1 and slow != fast:
            slow = step(slow)
            fast = step(step(fast))       # twice as fast
        return fast == 1`,
      java: R`
class Solution {
    public boolean isHappy(int n) {
        int slow = n, fast = next(n);
        while (fast != 1 && slow != fast) {
            slow = next(slow);
            fast = next(next(fast));        // twice as fast
        }
        return fast == 1;
    }

    private int next(int x) {
        int sum = 0;
        for (; x > 0; x /= 10) sum += (x % 10) * (x % 10);
        return sum;
    }
}`,
      javascript: R`
var isHappy = function(n) {
    const next = x => {
        let sum = 0;
        for (; x > 0; x = Math.floor(x / 10)) sum += (x % 10) * (x % 10);
        return sum;
    };
    let slow = n, fast = next(n);
    while (fast !== 1 && slow !== fast) {
        slow = next(slow);
        fast = next(next(fast));            // twice as fast
    }
    return fast === 1;
};`,
    },
  },
  edges: ["n = 1 is happy.", "n = 7 is happy.", "The largest int."],
  mistakes: ["Looping forever without repeat detection.", "Summing digits instead of squared digits.", "Starting slow and fast on the same value and stopping immediately."],
  takeaway: "A repeat means a loop; two speeds find it without memory.",
  interview: "“The sequence either hits 1 or cycles. I use Floyd's slow and fast pointers to detect that with constant space.”",
  practice: "Use the same idea on Linked List Cycle (141).",
  edgeArgs: [[1], [7], [2147483647]],
  random: rand => [rand(1, 100000)],
},
// ───────────────────────── 219 Contains Duplicate II
{
  id: 219, pattern: "Sliding window", related: [3, 128],
  name: "containsNearbyDuplicate", params: [["nums", "int[]"], ["k", "int"]], returns: "bool",
  problem: "Are there two equal values whose positions are at most k apart?",
  examples: [
    { args: [[1, 2, 3, 1], 3], expected: true, note: "The two 1s are 3 apart." },
    { args: [[1, 2, 3, 1, 2, 3], 2], expected: false, note: "Equal values are always 3 apart." },
  ],
  constraints: ["Up to 100,000 values, k up to 100,000.", "Values can be any size up to ±1,000,000,000."],
  hints: ["You only care about the closest earlier copy.", "Store each value's latest index.", "Compare the distance with k."],
  question: "Which earlier copy gives the smallest distance?",
  observation: "The most recent one. So one index per value is enough.",
  brute: {
    idea: "For each position, look at the next k positions.",
    steps: ["Choose i.", "Check j from i+1 to i+k.", "Return true on an equal value."],
    trace(nums, k) {
      const { frames, add } = recorder();
      for (let i = 0; i < nums.length; i++) for (let j = i + 1; j < nums.length && j <= i + k; j++) {
        const same = nums[i] === nums[j];
        add(same ? "Found" : "Compare", `${nums[i]} and ${nums[j]} are ${j - i} apart. ${same ? "Equal and close enough." : "Not equal."}`, [row("nums", nums, { i, j }, [i, j])], { k });
        if (same) return { frames, result: true };
      }
      add("Done", "No close pair exists.", [row("nums", nums)], { k });
      return { frames, result: false };
    },
    works: "Only pairs within distance k are compared.",
    improve: "With large k this is close to all pairs.", time: "O(n × min(n, k))", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    bool containsNearbyDuplicate(vector<int>& nums, int k) {
        int n = nums.size();
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n && j - i <= k; j++)    // only close pairs
                if (nums[i] == nums[j]) return true;
        return false;
    }
};`,
      python: R`
class Solution:
    def containsNearbyDuplicate(self, nums: List[int], k: int) -> bool:
        n = len(nums)
        for i in range(n):
            for j in range(i + 1, min(n, i + k + 1)):    # only close pairs
                if nums[i] == nums[j]:
                    return True
        return False`,
      java: R`
class Solution {
    public boolean containsNearbyDuplicate(int[] nums, int k) {
        int n = nums.length;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n && j - i <= k; j++)    // only close pairs
                if (nums[i] == nums[j]) return true;
        return false;
    }
}`,
      javascript: R`
var containsNearbyDuplicate = function(nums, k) {
    for (let i = 0; i < nums.length; i++)
        for (let j = i + 1; j < nums.length && j - i <= k; j++)   // only close pairs
            if (nums[i] === nums[j]) return true;
    return false;
};`,
    },
  },
  optimized: {
    idea: "Remember the latest index of each value in a hash map.",
    steps: ["For each index i:", "If the value was seen within k positions, return true.", "Save i as its latest index."],
    trace(nums, k) {
      const { frames, add } = recorder();
      const last = new Map();
      for (let i = 0; i < nums.length; i++) {
        const x = nums[i], near = last.has(x) && i - last.get(x) <= k;
        add(near ? "Found" : "Remember", last.has(x) ? `${x} was last at ${last.get(x)}, ${i - last.get(x)} away. ${near ? "That is within k." : "Too far; update its index."}` : `First time seeing ${x}.`, [row("nums", nums, { i }, last.has(x) ? [last.get(x), i] : [i])], { k });
        if (near) return { frames, result: true };
        last.set(x, i);
      }
      return { frames, result: false };
    },
    works: "The map replaces the inner search with one lookup.",
    correct: "For the current copy, the nearest earlier copy is the last one saved. If that one is too far, all others are farther.",
    time: "O(n) on average", space: "O(n)",
    code: {
      cpp: R`
class Solution {
public:
    bool containsNearbyDuplicate(vector<int>& nums, int k) {
        unordered_map<int, int> last;              // value -> latest index
        for (int i = 0; i < nums.size(); i++) {
            auto it = last.find(nums[i]);
            if (it != last.end() && i - it->second <= k) return true;
            last[nums[i]] = i;
        }
        return false;
    }
};`,
      python: R`
class Solution:
    def containsNearbyDuplicate(self, nums: List[int], k: int) -> bool:
        last = {}                        # value -> latest index
        for i, x in enumerate(nums):
            if x in last and i - last[x] <= k:
                return True
            last[x] = i
        return False`,
      java: R`
class Solution {
    public boolean containsNearbyDuplicate(int[] nums, int k) {
        Map<Integer, Integer> last = new HashMap<>();    // value -> latest index
        for (int i = 0; i < nums.length; i++) {
            Integer previous = last.put(nums[i], i);     // returns the old index
            if (previous != null && i - previous <= k) return true;
        }
        return false;
    }
}`,
      javascript: R`
var containsNearbyDuplicate = function(nums, k) {
    const last = new Map();                  // value -> latest index
    for (let i = 0; i < nums.length; i++) {
        if (last.has(nums[i]) && i - last.get(nums[i]) <= k) return true;
        last.set(nums[i], i);
    }
    return false;
};`,
    },
  },
  alternative: "Keep a set holding only the last k values: add the new one, remove the oldest. It uses O(min(n, k)) space.",
  edges: ["k = 0: always false.", "One element.", "Three or more copies."],
  mistakes: ["Keeping the first index instead of the latest.", "Using < k instead of ≤ k.", "Forgetting k can exceed the length."],
  takeaway: "Latest index per value, then check the gap.",
  interview: "“I map each value to its latest index; a hit within k returns true. Linear time.”",
  practice: "Rewrite it with the sliding-window set.",
  edgeArgs: [[[1], 1], [[1, 1], 0], [[1, 0, 1, 1], 1]],
  random: rand => [many(rand, rand(1, 10), 0, 4), rand(0, 5)],
},
];
