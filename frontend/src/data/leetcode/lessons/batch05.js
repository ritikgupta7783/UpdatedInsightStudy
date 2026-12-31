import { row, recorder } from "./frames.js";

const R = String.raw;
const many = (rand, n, low, high) => Array.from({ length: n }, () => rand(low, high));
const text = list => list.map(([a, b]) => `[${a},${b}]`);
const interval = (rand, span = 12) => { const a = rand(0, span); return [a, a + rand(0, 4)]; };
const byStart = (a, b) => a[0] - b[0] || a[1] - b[1];
const disjoint = rand => { let at = rand(0, 3); return Array.from({ length: rand(0, 4) }, () => { const s = at + rand(1, 3), e = s + rand(0, 3); at = e; return [s, e]; }); };
const PAIR = { ")": "(", "]": "[", "}": "{" };

export default [
// ───────────────────────── 228 Summary Ranges
{
  id: 228, pattern: "Scan runs", related: [128, 56],
  name: "summaryRanges", params: [["nums", "int[]"]], returns: "string[]",
  problem: "You get a sorted list of different integers. Describe it as the fewest ranges. Write a range of several numbers as \"a->b\" and a single number as \"a\".",
  examples: [
    { args: [[0, 1, 2, 4, 5, 7]], expected: ["0->2", "4->5", "7"], note: "A gap ends each range." },
    { args: [[0, 2, 3, 4, 6, 8, 9]], expected: ["0", "2->4", "6", "8->9"], note: "Single numbers have no arrow." },
  ],
  constraints: ["At most 20 numbers.", "Values use the full 32-bit range, so avoid b − a, which can overflow.", "Sorted and unique."],
  hints: ["When does a range end?", "Compare each number with the next one.", "Remember where the current range started."],
  question: "What tells us a run is over?",
  observation: "The next number is not exactly one more than the current number.",
  brute: {
    idea: "First collect every run as a list, then format the lists.",
    steps: ["Add each number to the last group if it follows it.", "Otherwise start a new group.", "Turn each group into text."],
    trace(nums) {
      const { frames, add } = recorder();
      const groups = [];
      add("Start", "No groups yet.", [row("nums", nums)]);
      nums.forEach((x, i) => {
        const g = groups[groups.length - 1];
        const join = g && g[g.length - 1] === x - 1;
        if (join) g.push(x); else groups.push([x]);
        add(join ? "Join" : "New group", `${x} ${join ? "follows the last number." : "starts a group."}`, [row("nums", nums, { i }, [i]), row("current group", groups[groups.length - 1])]);
      });
      return { frames, result: groups.map(g => (g.length > 1 ? `${g[0]}->${g[g.length - 1]}` : `${g[0]}`)) };
    },
    works: "Grouping and formatting are two separate, easy jobs.",
    improve: "Storing every member is unnecessary; only the two ends matter.", time: "O(n)", space: "O(n)",
    code: {
      cpp: R`
class Solution {
public:
    vector<string> summaryRanges(vector<int>& nums) {
        vector<vector<int>> groups;
        for (int x : nums) {
            if (!groups.empty() && groups.back().back() == x - 1LL) groups.back().push_back(x);
            else groups.push_back({x});
        }
        vector<string> answer;
        for (auto& g : groups)
            answer.push_back(g.size() > 1 ? to_string(g.front()) + "->" + to_string(g.back())
                                          : to_string(g.front()));
        return answer;
    }
};`,
      python: R`
class Solution:
    def summaryRanges(self, nums: List[int]) -> List[str]:
        groups = []
        for x in nums:
            if groups and groups[-1][-1] == x - 1:
                groups[-1].append(x)
            else:
                groups.append([x])
        return [f"{g[0]}->{g[-1]}" if len(g) > 1 else str(g[0]) for g in groups]`,
      java: R`
class Solution {
    public List<String> summaryRanges(int[] nums) {
        List<List<Integer>> groups = new ArrayList<>();
        for (int x : nums) {
            List<Integer> g = groups.isEmpty() ? null : groups.get(groups.size() - 1);
            if (g != null && g.get(g.size() - 1) == x - 1L) g.add(x);
            else groups.add(new ArrayList<>(List.of(x)));
        }
        List<String> answer = new ArrayList<>();
        for (List<Integer> g : groups)
            answer.add(g.size() > 1 ? g.get(0) + "->" + g.get(g.size() - 1) : String.valueOf(g.get(0)));
        return answer;
    }
}`,
      javascript: R`
var summaryRanges = function(nums) {
    const groups = [];
    for (const x of nums) {
        const g = groups[groups.length - 1];
        if (g && g[g.length - 1] === x - 1) g.push(x);
        else groups.push([x]);
    }
    return groups.map(g => g.length > 1 ? g[0] + "->" + g[g.length - 1] : String(g[0]));
};`,
    },
  },
  optimized: {
    idea: "Keep the start of the current run and extend the end while numbers are consecutive.",
    steps: ["Remember the start index.", "Move forward while the next value is one more.", "Write the range.", "Continue after it."],
    trace(nums) {
      const { frames, add } = recorder();
      const out = [];
      add("Start", "No ranges yet.", [row("nums", nums)]);
      for (let i = 0; i < nums.length; i++) {
        const start = i;
        while (i + 1 < nums.length && nums[i + 1] === nums[i] + 1) i++;
        out.push(start === i ? `${nums[i]}` : `${nums[start]}->${nums[i]}`);
        add("Write range", `The run from index ${start} to ${i} becomes "${out[out.length - 1]}".`, [row("nums", nums, { start, ...(i !== start && { end: i }) }, Array.from({ length: i - start + 1 }, (_, k) => start + k)), row("answer", out, {}, [out.length - 1])]);
      }
      return { frames, result: out };
    },
    works: "Only two indexes are needed for each run.",
    correct: "The inner loop stops exactly at a gap or the end, so each range is as long as possible and ranges never overlap.",
    time: "O(n)", space: "O(1) besides the output",
    code: {
      cpp: R`
class Solution {
public:
    vector<string> summaryRanges(vector<int>& nums) {
        vector<string> answer;
        for (int i = 0; i < nums.size(); i++) {
            int start = i;
            while (i + 1 < nums.size() && nums[i + 1] == nums[i] + 1LL) i++;   // extend
            answer.push_back(start == i ? to_string(nums[i])
                                        : to_string(nums[start]) + "->" + to_string(nums[i]));
        }
        return answer;
    }
};`,
      python: R`
class Solution:
    def summaryRanges(self, nums: List[int]) -> List[str]:
        answer = []
        i = 0
        while i < len(nums):
            start = i
            while i + 1 < len(nums) and nums[i + 1] == nums[i] + 1:   # extend
                i += 1
            answer.append(str(nums[i]) if start == i else f"{nums[start]}->{nums[i]}")
            i += 1
        return answer`,
      java: R`
class Solution {
    public List<String> summaryRanges(int[] nums) {
        List<String> answer = new ArrayList<>();
        for (int i = 0; i < nums.length; i++) {
            int start = i;
            while (i + 1 < nums.length && nums[i + 1] == nums[i] + 1L) i++;   // extend
            answer.add(start == i ? String.valueOf(nums[i]) : nums[start] + "->" + nums[i]);
        }
        return answer;
    }
}`,
      javascript: R`
var summaryRanges = function(nums) {
    const answer = [];
    for (let i = 0; i < nums.length; i++) {
        const start = i;
        while (i + 1 < nums.length && nums[i + 1] === nums[i] + 1) i++;   // extend
        answer.push(start === i ? String(nums[i]) : nums[start] + "->" + nums[i]);
    }
    return answer;
};`,
    },
  },
  edges: ["Empty list.", "One number.", "The smallest and largest 32-bit values."],
  mistakes: ["Subtracting far-apart values and overflowing.", "Forgetting the last range.", "Writing \"5->5\" for a single number."],
  takeaway: "Remember the start, stretch to the gap.",
  interview: "“I scan once, extending each run while the next number is consecutive, then format its two ends.”",
  practice: "Return the missing ranges between the numbers instead.",
  edgeArgs: [[[]], [[-2147483648, 2147483647]], [[5]]],
  random: rand => [[...new Set(many(rand, rand(0, 10), -5, 12))].sort((a, b) => a - b)],
},
// ───────────────────────── 56 Merge Intervals
{
  id: 56, pattern: "Sort by start", related: [57, 452],
  name: "merge", params: [["intervals", "int[][]"]], returns: "int[][]",
  problem: "Each pair [start, end] is an interval. Join all intervals that overlap or touch, and return the result.",
  examples: [
    { args: [[[1, 3], [2, 6], [8, 10], [15, 18]]], expected: [[1, 6], [8, 10], [15, 18]], note: "[1,3] and [2,6] overlap." },
    { args: [[[1, 4], [4, 5]]], expected: [[1, 5]], note: "Touching at 4 counts as overlapping." },
  ],
  constraints: ["Up to 10,000 intervals: sorting is ideal.", "0 ≤ start ≤ end ≤ 10,000."],
  hints: ["What order would put overlapping intervals together?", "Sort by start.", "Compare the next start with the current merged end."],
  question: "After sorting by start, which interval can the next one overlap?",
  observation: "Only the last merged interval. Anything earlier already ended before it began.",
  brute: {
    idea: "Join any overlapping pair, and repeat until none overlap.",
    steps: ["Find two overlapping intervals.", "Replace them with one.", "Start again until no pair overlaps.", "Sort for output."],
    trace(intervals) {
      const { frames, add } = recorder();
      const list = intervals.map(x => [...x]);
      add("Start", "Look for any overlapping pair.", [row("intervals", text(list))]);
      for (let changed = true; changed; ) {
        changed = false;
        for (let i = 0; i < list.length && !changed; i++) for (let j = i + 1; j < list.length; j++) {
          if (list[i][0] <= list[j][1] && list[j][0] <= list[i][1]) {
            list[i] = [Math.min(list[i][0], list[j][0]), Math.max(list[i][1], list[j][1])];
            list.splice(j, 1);
            add("Join", `Two overlapping intervals become [${list[i]}].`, [row("intervals", text(list), {}, [i])]);
            changed = true;
            break;
          }
        }
      }
      list.sort(byStart);
      add("Done", "No pair overlaps.", [row("intervals", text(list))]);
      return { frames, result: list };
    },
    works: "Each join removes one interval, so the process must end.",
    improve: "It rescans all pairs after every join.", time: "O(n³) worst case", space: "O(n)",
    code: {
      cpp: R`
class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        auto list = intervals;
        bool changed = true;
        while (changed) {
            changed = false;
            for (int i = 0; i < list.size() && !changed; i++)
                for (int j = i + 1; j < list.size(); j++)
                    if (list[i][0] <= list[j][1] && list[j][0] <= list[i][1]) {   // overlap
                        list[i] = {min(list[i][0], list[j][0]), max(list[i][1], list[j][1])};
                        list.erase(list.begin() + j);
                        changed = true;
                        break;
                    }
        }
        sort(list.begin(), list.end());
        return list;
    }
};`,
      python: R`
class Solution:
    def merge(self, intervals: List[List[int]]) -> List[List[int]]:
        items = [x[:] for x in intervals]
        changed = True
        while changed:
            changed = False
            for i in range(len(items)):
                for j in range(i + 1, len(items)):
                    a, b = items[i], items[j]
                    if a[0] <= b[1] and b[0] <= a[1]:          # overlap
                        items[i] = [min(a[0], b[0]), max(a[1], b[1])]
                        del items[j]
                        changed = True
                        break
                if changed:
                    break
        return sorted(items)`,
      java: R`
class Solution {
    public int[][] merge(int[][] intervals) {
        List<int[]> list = new ArrayList<>(Arrays.asList(intervals));
        boolean changed = true;
        while (changed) {
            changed = false;
            for (int i = 0; i < list.size() && !changed; i++)
                for (int j = i + 1; j < list.size(); j++) {
                    int[] a = list.get(i), b = list.get(j);
                    if (a[0] <= b[1] && b[0] <= a[1]) {        // overlap
                        list.set(i, new int[]{Math.min(a[0], b[0]), Math.max(a[1], b[1])});
                        list.remove(j);
                        changed = true;
                        break;
                    }
                }
        }
        list.sort((a, b) -> Integer.compare(a[0], b[0]));
        return list.toArray(new int[0][]);
    }
}`,
      javascript: R`
var merge = function(intervals) {
    const list = intervals.map(x => [...x]);
    let changed = true;
    while (changed) {
        changed = false;
        for (let i = 0; i < list.length && !changed; i++)
            for (let j = i + 1; j < list.length; j++) {
                const a = list[i], b = list[j];
                if (a[0] <= b[1] && b[0] <= a[1]) {        // overlap
                    list[i] = [Math.min(a[0], b[0]), Math.max(a[1], b[1])];
                    list.splice(j, 1);
                    changed = true;
                    break;
                }
            }
    }
    return list.sort((a, b) => a[0] - b[0]);
};`,
    },
  },
  optimized: {
    idea: "Sort by start, then extend the last merged interval or add a new one.",
    steps: ["Sort by start.", "If the next start ≤ last end, set last end to the larger end.", "Otherwise append the interval."],
    trace(intervals) {
      const { frames, add } = recorder();
      const list = intervals.map(x => [...x]).sort(byStart);
      const out = [];
      add("Sort", "Intervals are ordered by start.", [row("sorted", text(list))]);
      list.forEach(([s, e], i) => {
        const last = out[out.length - 1];
        const join = last && s <= last[1];
        if (join) last[1] = Math.max(last[1], e); else out.push([s, e]);
        add(join ? "Extend" : "Append", join ? `[${s},${e}] starts inside the last interval, which becomes [${last}].` : `[${s},${e}] starts after the last end, so add it.`, [row("sorted", text(list), { i }, [i]), row("merged", text(out), {}, [out.length - 1])]);
      });
      return { frames, result: out };
    },
    works: "One pass after sorting is enough.",
    correct: "Starts only grow, so a gap before the next start can never be filled by a later interval.",
    time: "O(n log n)", space: "O(n) for the output and sorting",
    code: {
      cpp: R`
class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        sort(intervals.begin(), intervals.end());          // by start
        vector<vector<int>> answer;
        for (auto& x : intervals) {
            if (!answer.empty() && x[0] <= answer.back()[1])
                answer.back()[1] = max(answer.back()[1], x[1]);   // overlap: extend
            else
                answer.push_back(x);
        }
        return answer;
    }
};`,
      python: R`
class Solution:
    def merge(self, intervals: List[List[int]]) -> List[List[int]]:
        answer = []
        for start, end in sorted(intervals):          # by start
            if answer and start <= answer[-1][1]:
                answer[-1][1] = max(answer[-1][1], end)   # overlap: extend
            else:
                answer.append([start, end])
        return answer`,
      java: R`
class Solution {
    public int[][] merge(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));   // by start
        List<int[]> answer = new ArrayList<>();
        for (int[] x : intervals) {
            int[] last = answer.isEmpty() ? null : answer.get(answer.size() - 1);
            if (last != null && x[0] <= last[1]) last[1] = Math.max(last[1], x[1]);  // extend
            else answer.add(x);
        }
        return answer.toArray(new int[0][]);
    }
}`,
      javascript: R`
var merge = function(intervals) {
    intervals.sort((a, b) => a[0] - b[0]);              // by start
    const answer = [];
    for (const [start, end] of intervals) {
        const last = answer[answer.length - 1];
        if (last && start <= last[1]) last[1] = Math.max(last[1], end);   // extend
        else answer.push([start, end]);
    }
    return answer;
};`,
    },
  },
  edges: ["One interval.", "One interval inside another.", "Touching ends."],
  mistakes: ["Using < instead of ≤.", "Replacing the end without taking the maximum.", "Not sorting first."],
  takeaway: "Sort by start, extend or append.",
  interview: "“After sorting by start, each interval either overlaps the last merged one or begins a new block. O(n log n).”",
  practice: "Count how many meeting rooms the intervals would need.",
  edgeArgs: [[[[1, 1]]], [[[1, 10], [2, 3]]]],
  random: rand => [Array.from({ length: rand(1, 6) }, () => interval(rand))],
},
// ───────────────────────── 57 Insert Interval
{
  id: 57, pattern: "Three-part scan", related: [56, 452],
  name: "insert", params: [["intervals", "int[][]"], ["newInterval", "int[]"]], returns: "int[][]",
  problem: "You have intervals sorted by start that do not overlap. Add a new interval and keep the list sorted and free of overlaps.",
  examples: [
    { args: [[[1, 3], [6, 9]], [2, 5]], expected: [[1, 5], [6, 9]], note: "[2,5] overlaps [1,3]." },
    { args: [[[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]], expected: [[1, 2], [3, 10], [12, 16]], note: "Three intervals are absorbed." },
  ],
  constraints: ["Up to 10,000 intervals.", "The input is already sorted and non-overlapping: do not sort again.", "The list may be empty."],
  hints: ["Which intervals end before the new one starts?", "Which ones overlap it?", "Copy the first group, merge the second, copy the rest."],
  question: "How can the existing order save work?",
  observation: "The list splits into three neighbouring parts: before, overlapping, and after.",
  brute: {
    idea: "Add the new interval, sort, and run the normal merge.",
    steps: ["Append newInterval.", "Sort by start.", "Merge overlapping intervals."],
    trace(intervals, newInterval) {
      const { frames, add } = recorder();
      const list = [...intervals, newInterval].map(x => [...x]).sort(byStart);
      const out = [];
      add("Sort", "The new interval is placed by its start.", [row("sorted", text(list))]);
      list.forEach(([s, e], i) => {
        const last = out[out.length - 1];
        const join = last && s <= last[1];
        if (join) last[1] = Math.max(last[1], e); else out.push([s, e]);
        add(join ? "Extend" : "Append", `Process [${s},${e}].`, [row("sorted", text(list), { i }, [i]), row("merged", text(out), {}, [out.length - 1])]);
      });
      return { frames, result: out };
    },
    works: "It reuses the solution of problem 56.",
    improve: "Sorting an almost sorted list wastes its order.", time: "O(n log n)", space: "O(n)",
    code: {
      cpp: R`
class Solution {
public:
    vector<vector<int>> insert(vector<vector<int>>& intervals, vector<int>& newInterval) {
        auto all = intervals;
        all.push_back(newInterval);
        sort(all.begin(), all.end());
        vector<vector<int>> answer;
        for (auto& x : all) {
            if (!answer.empty() && x[0] <= answer.back()[1])
                answer.back()[1] = max(answer.back()[1], x[1]);
            else
                answer.push_back(x);
        }
        return answer;
    }
};`,
      python: R`
class Solution:
    def insert(self, intervals: List[List[int]], newInterval: List[int]) -> List[List[int]]:
        answer = []
        for start, end in sorted(intervals + [newInterval]):
            if answer and start <= answer[-1][1]:
                answer[-1][1] = max(answer[-1][1], end)
            else:
                answer.append([start, end])
        return answer`,
      java: R`
class Solution {
    public int[][] insert(int[][] intervals, int[] newInterval) {
        List<int[]> all = new ArrayList<>(Arrays.asList(intervals));
        all.add(newInterval);
        all.sort((a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> answer = new ArrayList<>();
        for (int[] x : all) {
            int[] last = answer.isEmpty() ? null : answer.get(answer.size() - 1);
            if (last != null && x[0] <= last[1]) last[1] = Math.max(last[1], x[1]);
            else answer.add(x);
        }
        return answer.toArray(new int[0][]);
    }
}`,
      javascript: R`
var insert = function(intervals, newInterval) {
    const all = [...intervals, newInterval].sort((a, b) => a[0] - b[0]);
    const answer = [];
    for (const [start, end] of all) {
        const last = answer[answer.length - 1];
        if (last && start <= last[1]) last[1] = Math.max(last[1], end);
        else answer.push([start, end]);
    }
    return answer;
};`,
    },
  },
  optimized: {
    idea: "Copy intervals that end before the new one, merge those that overlap, then copy the rest.",
    steps: ["Copy while end < new start.", "While start ≤ new end, widen the new interval.", "Append the new interval.", "Copy the remaining ones."],
    trace(intervals, newInterval) {
      const { frames, add } = recorder();
      const out = [];
      let [s, e] = newInterval, i = 0;
      const rows = () => [row("intervals", text(intervals), i < intervals.length ? { i } : {}, i < intervals.length ? [i] : []), row("answer", text(out))];
      add("Start", `Insert [${s},${e}].`, rows());
      while (i < intervals.length && intervals[i][1] < s) { out.push(intervals[i]); add("Before", `[${intervals[i]}] ends before the new one starts. Copy it.`, rows()); i++; }
      while (i < intervals.length && intervals[i][0] <= e) { s = Math.min(s, intervals[i][0]); e = Math.max(e, intervals[i][1]); add("Absorb", `[${intervals[i]}] overlaps. The new interval becomes [${s},${e}].`, rows()); i++; }
      out.push([s, e]);
      add("Place", `Append [${s},${e}].`, rows());
      while (i < intervals.length) { out.push(intervals[i]); add("After", `[${intervals[i]}] comes later. Copy it.`, rows()); i++; }
      return { frames, result: out };
    },
    works: "Each interval is read once.",
    correct: "Before the merge, intervals end too early to overlap. After it, they start past the final new end.",
    time: "O(n)", space: "O(n) for the output",
    code: {
      cpp: R`
class Solution {
public:
    vector<vector<int>> insert(vector<vector<int>>& intervals, vector<int>& newInterval) {
        vector<vector<int>> answer;
        int i = 0, n = intervals.size();
        while (i < n && intervals[i][1] < newInterval[0]) answer.push_back(intervals[i++]);
        while (i < n && intervals[i][0] <= newInterval[1]) {          // overlapping
            newInterval[0] = min(newInterval[0], intervals[i][0]);
            newInterval[1] = max(newInterval[1], intervals[i][1]);
            i++;
        }
        answer.push_back(newInterval);
        while (i < n) answer.push_back(intervals[i++]);
        return answer;
    }
};`,
      python: R`
class Solution:
    def insert(self, intervals: List[List[int]], newInterval: List[int]) -> List[List[int]]:
        answer = []
        i, n = 0, len(intervals)
        start, end = newInterval
        while i < n and intervals[i][1] < start:
            answer.append(intervals[i])
            i += 1
        while i < n and intervals[i][0] <= end:      # overlapping
            start = min(start, intervals[i][0])
            end = max(end, intervals[i][1])
            i += 1
        answer.append([start, end])
        return answer + intervals[i:]`,
      java: R`
class Solution {
    public int[][] insert(int[][] intervals, int[] newInterval) {
        List<int[]> answer = new ArrayList<>();
        int i = 0, n = intervals.length;
        while (i < n && intervals[i][1] < newInterval[0]) answer.add(intervals[i++]);
        while (i < n && intervals[i][0] <= newInterval[1]) {          // overlapping
            newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
            newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
            i++;
        }
        answer.add(newInterval);
        while (i < n) answer.add(intervals[i++]);
        return answer.toArray(new int[0][]);
    }
}`,
      javascript: R`
var insert = function(intervals, newInterval) {
    const answer = [];
    let i = 0;
    let [start, end] = newInterval;
    while (i < intervals.length && intervals[i][1] < start) answer.push(intervals[i++]);
    while (i < intervals.length && intervals[i][0] <= end) {      // overlapping
        start = Math.min(start, intervals[i][0]);
        end = Math.max(end, intervals[i][1]);
        i++;
    }
    answer.push([start, end]);
    return answer.concat(intervals.slice(i));
};`,
    },
  },
  edges: ["Empty list.", "New interval before or after everything.", "New interval covers everything."],
  mistakes: ["Forgetting to append the new interval when the list ends.", "Using ≤ in the “before” test and missing touching intervals.", "Sorting an already sorted list."],
  takeaway: "Before, overlap, after.",
  interview: "“Because the list is sorted and disjoint, I handle it in three consecutive phases in linear time.”",
  practice: "Also support removing a range from the list.",
  edgeArgs: [[[], [5, 7]], [[[1, 5]], [0, 0]], [[[1, 5]], [6, 8]]],
  random: rand => [disjoint(rand), interval(rand, 15)],
},
// ───────────────────────── 452 Arrows and Balloons
{
  id: 452, pattern: "Greedy by end", related: [56, 57],
  name: "findMinArrowShots", params: [["points", "int[][]"]], returns: "int",
  problem: "Each balloon covers [start, end] on a line. An arrow shot at position x bursts every balloon with start ≤ x ≤ end. Return the fewest arrows needed.",
  examples: [
    { args: [[[10, 16], [2, 8], [1, 6], [7, 12]]], expected: 2, note: "Shoot at 6 and at 12." },
    { args: [[[1, 2], [3, 4], [5, 6], [7, 8]]], expected: 4, note: "No two balloons overlap." },
  ],
  constraints: ["Up to 100,000 balloons: sort once.", "Coordinates span the full 32-bit range, so never sort by a − b."],
  hints: ["Think about the balloon that ends first.", "It must be hit somewhere. Which point helps the most others?", "Shoot at its right end."],
  question: "Where should the first arrow go?",
  observation: "At the smallest right end: it still hits that balloon and reaches as far right as possible.",
  brute: {
    idea: "Repeatedly take the remaining balloon that ends first, shoot there, and remove all it hits.",
    steps: ["Find the smallest end among balloons left.", "Shoot there.", "Remove balloons that contain that point.", "Repeat."],
    trace(points) {
      const { frames, add } = recorder();
      let left = points.map(x => [...x]), arrows = 0;
      add("Start", "All balloons remain.", [row("balloons", text(left))], { arrows });
      while (left.length) {
        const x = Math.min(...left.map(p => p[1]));
        const before = left.length;
        left = left.filter(([s]) => s > x);
        arrows++;
        add("Shoot", `Shoot at ${x}. It bursts ${before - left.length}.`, [row("balloons left", text(left))], { arrows });
      }
      return { frames, result: arrows };
    },
    works: "Every balloon not yet burst ends at or after x, so it is hit exactly when its start is ≤ x.",
    improve: "Each arrow scans all remaining balloons.", time: "O(n²)", space: "O(n)",
    code: {
      cpp: R`
class Solution {
public:
    int findMinArrowShots(vector<vector<int>>& points) {
        auto left = points;
        int arrows = 0;
        while (!left.empty()) {
            int x = left[0][1];
            for (auto& p : left) x = min(x, p[1]);          // earliest end
            vector<vector<int>> rest;
            for (auto& p : left) if (p[0] > x) rest.push_back(p);
            left = rest;
            arrows++;
        }
        return arrows;
    }
};`,
      python: R`
class Solution:
    def findMinArrowShots(self, points: List[List[int]]) -> int:
        left, arrows = points, 0
        while left:
            x = min(end for _, end in left)        # earliest end
            left = [p for p in left if p[0] > x]
            arrows += 1
        return arrows`,
      java: R`
class Solution {
    public int findMinArrowShots(int[][] points) {
        List<int[]> left = new ArrayList<>(Arrays.asList(points));
        int arrows = 0;
        while (!left.isEmpty()) {
            int x = left.get(0)[1];
            for (int[] p : left) x = Math.min(x, p[1]);     // earliest end
            final int shot = x;
            left.removeIf(p -> p[0] <= shot);
            arrows++;
        }
        return arrows;
    }
}`,
      javascript: R`
var findMinArrowShots = function(points) {
    let left = points, arrows = 0;
    while (left.length) {
        const x = left.reduce((m, p) => Math.min(m, p[1]), Infinity);   // earliest end
        left = left.filter(p => p[0] > x);
        arrows++;
    }
    return arrows;
};`,
    },
  },
  optimized: {
    idea: "Sort by end. Fire a new arrow only when a balloon starts after the current arrow.",
    steps: ["Sort by end.", "Shoot at the first end.", "Skip balloons whose start ≤ that point.", "Otherwise shoot at this balloon's end."],
    trace(points) {
      const { frames, add } = recorder();
      const list = points.map(x => [...x]).sort((a, b) => a[1] - b[1]);
      let arrows = 0, x = null;
      add("Sort", "Balloons are ordered by right end.", [row("sorted", text(list))], { arrows });
      list.forEach(([s, e], i) => {
        const fire = x === null || s > x;
        if (fire) { x = e; arrows++; }
        add(fire ? "New arrow" : "Already burst", fire ? `[${s},${e}] is not hit yet. Shoot at ${e}.` : `[${s},${e}] starts at or before ${x}, so the same arrow hits it.`, [row("sorted", text(list), { i }, [i])], { arrowAt: x, arrows });
      });
      return { frames, result: arrows };
    },
    works: "Sorting by end means the earliest-ending balloon is always next.",
    correct: "Any solution must hit the first-ending balloon at some point ≤ its end. Moving that arrow to the end loses no hits, so the greedy choice is safe.",
    time: "O(n log n)", space: "O(1) besides sorting",
    code: {
      cpp: R`
class Solution {
public:
    int findMinArrowShots(vector<vector<int>>& points) {
        sort(points.begin(), points.end(),
             [](const vector<int>& a, const vector<int>& b) { return a[1] < b[1]; });
        int arrows = 1, x = points[0][1];
        for (auto& p : points)
            if (p[0] > x) {             // not reached by the last arrow
                arrows++;
                x = p[1];
            }
        return arrows;
    }
};`,
      python: R`
class Solution:
    def findMinArrowShots(self, points: List[List[int]]) -> int:
        points.sort(key=lambda p: p[1])
        arrows, x = 1, points[0][1]
        for start, end in points:
            if start > x:          # not reached by the last arrow
                arrows += 1
                x = end
        return arrows`,
      java: R`
class Solution {
    public int findMinArrowShots(int[][] points) {
        Arrays.sort(points, (a, b) -> Integer.compare(a[1], b[1]));   // no overflow
        int arrows = 1, x = points[0][1];
        for (int[] p : points)
            if (p[0] > x) {             // not reached by the last arrow
                arrows++;
                x = p[1];
            }
        return arrows;
    }
}`,
      javascript: R`
var findMinArrowShots = function(points) {
    points.sort((a, b) => a[1] - b[1]);
    let arrows = 1, x = points[0][1];
    for (const [start, end] of points)
        if (start > x) {             // not reached by the last arrow
            arrows++;
            x = end;
        }
    return arrows;
};`,
    },
  },
  edges: ["One balloon: 1.", "All share one point: 1.", "Touching ends can share an arrow."],
  mistakes: ["Using ≥ instead of > for a new arrow.", "Sorting with a − b in Java or C++ and overflowing.", "Sorting by start but keeping the end logic."],
  takeaway: "Sort by end, shoot at the end.",
  interview: "“It is interval scheduling: sort by right end and place an arrow only when the next start is beyond the last arrow.”",
  practice: "Solve Non-overlapping Intervals (435) with the same order.",
  edgeArgs: [[[[1, 2], [2, 3]]], [[[-2147483648, 2147483647]]], [[[-2147483646, -2147483645], [2147483646, 2147483647]]]],
  random: rand => [Array.from({ length: rand(1, 7) }, () => interval(rand))],
},
// ───────────────────────── 20 Valid Parentheses
{
  id: 20, pattern: "Stack", related: [71, 150],
  name: "isValid", params: [["s", "string"]], returns: "bool",
  problem: "The text holds only brackets: ( ) [ ] { }. It is valid if every bracket is closed by the same type, in the right order.",
  examples: [
    { args: ["{[()]}"], expected: true, note: "Pairs are nested correctly." },
    { args: ["([)]"], expected: false, note: "The closing order is wrong." },
  ],
  constraints: ["Length up to 10,000.", "Only the six bracket characters appear."],
  hints: ["Which opening bracket must close first?", "The most recent one.", "A stack gives you the most recent item."],
  question: "When a closing bracket arrives, what must it match?",
  observation: "The latest opening bracket that is still open: last in, first out.",
  brute: {
    idea: "Keep deleting neighbouring pairs such as () until nothing changes.",
    steps: ["Look for (), [] or {}.", "Delete it.", "Repeat.", "Valid if the text becomes empty."],
    trace(s) {
      const { frames, add } = recorder();
      add("Start", "Look for an adjacent pair.", [row("s", [...s])]);
      for (let m = s.match(/\(\)|\[\]|\{\}/); m; m = s.match(/\(\)|\[\]|\{\}/)) {
        add("Delete pair", `Remove ${m[0]} at index ${m.index}.`, [row("s", [...s], {}, [m.index, m.index + 1])]);
        s = s.slice(0, m.index) + s.slice(m.index + 2);
      }
      add(s === "" ? "Valid" : "Invalid", s === "" ? "Everything was matched." : "No pair is left, but characters remain.", [row("s", [...s])]);
      return { frames, result: s === "" };
    },
    works: "A valid string always has an innermost adjacent pair.",
    improve: "Each deletion rebuilds the string.", time: "O(n²)", space: "O(n)",
    code: {
      cpp: R`
class Solution {
public:
    bool isValid(string s) {
        bool changed = true;
        while (changed) {
            changed = false;
            for (string pair : {"()", "[]", "{}"}) {
                size_t at = s.find(pair);
                if (at != string::npos) { s.erase(at, 2); changed = true; }
            }
        }
        return s.empty();
    }
};`,
      python: R`
class Solution:
    def isValid(self, s: str) -> bool:
        while "()" in s or "[]" in s or "{}" in s:
            s = s.replace("()", "").replace("[]", "").replace("{}", "")
        return s == ""`,
      java: R`
class Solution {
    public boolean isValid(String s) {
        int before;
        do {
            before = s.length();
            s = s.replace("()", "").replace("[]", "").replace("{}", "");
        } while (s.length() < before);
        return s.isEmpty();
    }
}`,
      javascript: R`
var isValid = function(s) {
    let before;
    do {
        before = s.length;
        s = s.replace("()", "").replace("[]", "").replace("{}", "");
    } while (s.length < before);
    return s === "";
};`,
    },
  },
  optimized: {
    idea: "Push opening brackets on a stack; each closing bracket must match the top.",
    steps: ["Opening: push.", "Closing: the top must be its partner.", "At the end the stack must be empty."],
    trace(s) {
      const { frames, add } = recorder();
      const stack = [];
      for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (!PAIR[c]) { stack.push(c); add("Push", `"${c}" waits for its partner.`, [row("s", [...s], { i }, [i]), row("stack (top at right)", stack, {}, [stack.length - 1])]); continue; }
        const top = stack.pop();
        const ok = top === PAIR[c];
        add(ok ? "Match" : "Mismatch", ok ? `"${c}" closes "${top}".` : `"${c}" needs "${PAIR[c]}", but the top is ${top ? `"${top}"` : "empty"}.`, [row("s", [...s], { i }, [i]), row("stack (top at right)", stack)]);
        if (!ok) return { frames, result: false };
      }
      add(stack.length ? "Unclosed" : "Valid", stack.length ? "Some brackets were never closed." : "The stack is empty.", [row("stack (top at right)", stack)]);
      return { frames, result: stack.length === 0 };
    },
    works: "The stack remembers open brackets in the order they must close.",
    correct: "A closing bracket can only legally close the latest open one. Checking that each time, and that nothing remains, covers every way to be invalid.",
    time: "O(n)", space: "O(n)",
    code: {
      cpp: R`
class Solution {
public:
    bool isValid(string s) {
        stack<char> open;
        for (char c : s) {
            if (c == '(' || c == '[' || c == '{') { open.push(c); continue; }
            char need = c == ')' ? '(' : c == ']' ? '[' : '{';
            if (open.empty() || open.top() != need) return false;
            open.pop();
        }
        return open.empty();          // nothing left unclosed
    }
};`,
      python: R`
class Solution:
    def isValid(self, s: str) -> bool:
        pair = {")": "(", "]": "[", "}": "{"}
        stack = []
        for c in s:
            if c not in pair:
                stack.append(c)             # opening bracket
            elif not stack or stack.pop() != pair[c]:
                return False
        return not stack                    # nothing left unclosed`,
      java: R`
class Solution {
    public boolean isValid(String s) {
        Deque<Character> open = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '[' || c == '{') { open.push(c); continue; }
            char need = c == ')' ? '(' : c == ']' ? '[' : '{';
            if (open.isEmpty() || open.pop() != need) return false;
        }
        return open.isEmpty();          // nothing left unclosed
    }
}`,
      javascript: R`
var isValid = function(s) {
    const pair = { ")": "(", "]": "[", "}": "{" };
    const stack = [];
    for (const c of s) {
        if (!pair[c]) stack.push(c);                   // opening bracket
        else if (stack.pop() !== pair[c]) return false;
    }
    return stack.length === 0;                         // nothing left unclosed
};`,
    },
  },
  edges: ["A single bracket.", "Starts with a closing bracket.", "Only opening brackets."],
  mistakes: ["Only counting each type.", "Reading the top of an empty stack.", "Forgetting the final empty check."],
  takeaway: "Latest opened, first closed: use a stack.",
  interview: "“I push opening brackets and match each closing one against the top; the stack must end empty. O(n).”",
  practice: "Find the length of the longest valid part (problem 32).",
  edgeArgs: [["("], [")"], ["(("], ["()[]{}"]],
  random: rand => { const open = "([{", close = ")]}"; const build = d => { if (d > 3 || rand(0, 2) === 0) return ""; const k = rand(0, 2); return open[k] + build(d + 1) + close[k] + build(d + 1); }; let s = build(0) || "()"; if (rand(0, 1)) { const i = rand(0, s.length - 1); s = s.slice(0, i) + (open + close)[rand(0, 5)] + s.slice(i + 1); } return [s]; },
},
];
