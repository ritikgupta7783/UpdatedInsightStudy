import { row, recorder } from "./frames.js";

const R = String.raw;
const many = (rand, n, low, high) => Array.from({ length: n }, () => rand(low, high));
const range = (from, to) => Array.from({ length: Math.max(0, to - from) }, (_, k) => from + k);
const grid = text => text.split("/").map(line => [...line]);

export default [
// ───────────────────────── 15 3Sum
{
  id: 15, pattern: "Sort + two pointers", related: [167, 11],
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
    improve: "Three nested loops are far too slow for 3,000 numbers.", time: "O(n³ log n)", space: "O(number of answers)",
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
  edges: ["All zeros: one triple [0,0,0].", "All positive or all negative: empty.", "Many repeated values."],
  mistakes: ["Returning the same triple twice.", "Using one position twice.", "Forgetting to move pointers after a hit."],
  takeaway: "Sort, fix one, two pointers, skip repeats.",
  interview: "“I sort, fix each first value and solve the remaining pair with two pointers, skipping duplicates. O(n²).”",
  practice: "Change it to find the triple closest to a target.",
  edgeArgs: [[[0, 0, 0, 0]], [[1, 2, -2, -1]], [[-2, 0, 0, 2, 2]]],
  random: rand => [many(rand, rand(3, 10), -4, 4)],
},
// ───────────────────────── 36 Valid Sudoku
{
  id: 36, pattern: "Hash sets", related: [54, 73],
  name: "isValidSudoku", params: [["board", "char[][]"]], returns: "bool",
  problem: "A 9×9 board holds digits and dots (empty cells). Check that no digit repeats in any row, any column or any of the nine 3×3 boxes. You do not need to solve the puzzle.",
  examples: [
    { args: [grid("53..7..../6..195.../.98....6./8...6...3/4..8.3..1/7...2...6/.6....28./...419..5/....8..79")], expected: true, note: "No rule is broken, even though cells are still empty." },
    { args: [grid("83..7..../6..195.../.98....6./8...6...3/4..8.3..1/7...2...6/.6....28./...419..5/....8..79")], expected: false, note: "Two 8s share a column and the top-left box." },
  ],
  constraints: ["The board is always 9×9, so there are only 81 cells.", "Each cell is '1' to '9' or '.'."],
  hints: ["Which three groups does a cell belong to?", "Remember what each group has already seen.", "The box number is (row / 3) × 3 + col / 3, using whole-number division."],
  question: "How can one pass check rows, columns and boxes together?",
  observation: "Each filled cell belongs to exactly one row, one column and one box. Keep a set for each of the 27 groups.",
  brute: {
    idea: "For each filled cell, search its row, column and box for another copy.",
    steps: ["Pick a filled cell.", "Compare it with the other cells of its row and column.", "Compare it with the other cells of its box."],
    trace(board) {
      const { frames, add } = recorder();
      for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
        const v = board[r][c];
        if (v === ".") continue;
        let clash = false;
        for (let k = 0; k < 9; k++) {
          const br = r - (r % 3) + Math.floor(k / 3), bc = c - (c % 3) + (k % 3);
          if ((k !== c && board[r][k] === v) || (k !== r && board[k][c] === v) || ((br !== r || bc !== c) && board[br][bc] === v)) clash = true;
        }
        add(clash ? "Duplicate" : "Check", `Cell (${r}, ${c}) holds ${v}. ${clash ? "Another copy exists in its row, column or box." : "No other copy found."}`, [row(`row ${r}`, board[r], { c }, [c]), row(`column ${c}`, board.map(line => line[c]), { r }, [r])]);
        if (clash) return { frames, result: false };
      }
      return { frames, result: true };
    },
    works: "Every filled cell is compared with all cells that could conflict with it.",
    improve: "The same rows and boxes are searched many times.", time: "O(81 × 27), constant for a 9×9 board", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    bool isValidSudoku(vector<vector<char>>& board) {
        for (int r = 0; r < 9; r++)
            for (int c = 0; c < 9; c++) {
                char v = board[r][c];
                if (v == '.') continue;
                for (int k = 0; k < 9; k++) {
                    int br = r - r % 3 + k / 3, bc = c - c % 3 + k % 3;   // k-th box cell
                    if (k != c && board[r][k] == v) return false;
                    if (k != r && board[k][c] == v) return false;
                    if ((br != r || bc != c) && board[br][bc] == v) return false;
                }
            }
        return true;
    }
};`,
      python: R`
class Solution:
    def isValidSudoku(self, board: List[List[str]]) -> bool:
        for r in range(9):
            for c in range(9):
                v = board[r][c]
                if v == ".":
                    continue
                for k in range(9):
                    br, bc = r - r % 3 + k // 3, c - c % 3 + k % 3   # k-th box cell
                    if k != c and board[r][k] == v:
                        return False
                    if k != r and board[k][c] == v:
                        return False
                    if (br, bc) != (r, c) and board[br][bc] == v:
                        return False
        return True`,
      java: R`
class Solution {
    public boolean isValidSudoku(char[][] board) {
        for (int r = 0; r < 9; r++)
            for (int c = 0; c < 9; c++) {
                char v = board[r][c];
                if (v == '.') continue;
                for (int k = 0; k < 9; k++) {
                    int br = r - r % 3 + k / 3, bc = c - c % 3 + k % 3;   // k-th box cell
                    if (k != c && board[r][k] == v) return false;
                    if (k != r && board[k][c] == v) return false;
                    if ((br != r || bc != c) && board[br][bc] == v) return false;
                }
            }
        return true;
    }
}`,
      javascript: R`
var isValidSudoku = function(board) {
    for (let r = 0; r < 9; r++)
        for (let c = 0; c < 9; c++) {
            const v = board[r][c];
            if (v === ".") continue;
            for (let k = 0; k < 9; k++) {
                const br = r - (r % 3) + Math.floor(k / 3), bc = c - (c % 3) + (k % 3);
                if (k !== c && board[r][k] === v) return false;
                if (k !== r && board[k][c] === v) return false;
                if ((br !== r || bc !== c) && board[br][bc] === v) return false;
            }
        }
    return true;
};`,
    },
  },
  optimized: {
    idea: "Visit each cell once and record the digit in its row, column and box sets.",
    steps: ["Make 27 empty sets.", "Skip dots.", "If the digit is already in one of its three sets, return false.", "Otherwise add it to all three."],
    trace(board) {
      const { frames, add } = recorder();
      const rows = [], cols = [], boxes = [];
      for (let i = 0; i < 9; i++) { rows.push(new Set()); cols.push(new Set()); boxes.push(new Set()); }
      for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
        const v = board[r][c];
        if (v === ".") continue;
        const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
        const clash = rows[r].has(v) || cols[c].has(v) || boxes[b].has(v);
        if (!clash) { rows[r].add(v); cols[c].add(v); boxes[b].add(v); }
        add(clash ? "Duplicate" : "Remember", clash ? `${v} at (${r}, ${c}) was already seen in row ${r}, column ${c} or box ${b}.` : `Add ${v} to row ${r}, column ${c} and box ${b}.`, [row(`row ${r}`, board[r], { c }, [c]), row(`seen in box ${b}`, [...boxes[b]])], { r, c, box: b });
        if (clash) return { frames, result: false };
      }
      if (!frames.length) add("Empty board", "There is nothing to break a rule.", [row("row 0", board[0])]);
      return { frames, result: true };
    },
    works: "A set answers “seen before?” in constant time.",
    correct: "A rule is broken exactly when a digit is met a second time in the same row, column or box, and the second copy finds the first in that set.",
    time: "O(81), constant", space: "O(81), constant",
    code: {
      cpp: R`
class Solution {
public:
    bool isValidSudoku(vector<vector<char>>& board) {
        bool rows[9][9] = {}, cols[9][9] = {}, boxes[9][9] = {};
        for (int r = 0; r < 9; r++)
            for (int c = 0; c < 9; c++) {
                if (board[r][c] == '.') continue;
                int d = board[r][c] - '1', b = r / 3 * 3 + c / 3;   // box number
                if (rows[r][d] || cols[c][d] || boxes[b][d]) return false;
                rows[r][d] = cols[c][d] = boxes[b][d] = true;
            }
        return true;
    }
};`,
      python: R`
class Solution:
    def isValidSudoku(self, board: List[List[str]]) -> bool:
        seen = set()
        for r in range(9):
            for c in range(9):
                v = board[r][c]
                if v == ".":
                    continue
                keys = {("row", r, v), ("col", c, v), ("box", r // 3, c // 3, v)}
                if keys & seen:            # already in one of the three groups
                    return False
                seen |= keys
        return True`,
      java: R`
class Solution {
    public boolean isValidSudoku(char[][] board) {
        boolean[][] rows = new boolean[9][9], cols = new boolean[9][9], boxes = new boolean[9][9];
        for (int r = 0; r < 9; r++)
            for (int c = 0; c < 9; c++) {
                if (board[r][c] == '.') continue;
                int d = board[r][c] - '1', b = r / 3 * 3 + c / 3;   // box number
                if (rows[r][d] || cols[c][d] || boxes[b][d]) return false;
                rows[r][d] = cols[c][d] = boxes[b][d] = true;
            }
        return true;
    }
}`,
      javascript: R`
var isValidSudoku = function(board) {
    const seen = new Set();
    for (let r = 0; r < 9; r++)
        for (let c = 0; c < 9; c++) {
            const v = board[r][c];
            if (v === ".") continue;
            const box = Math.floor(r / 3) * 3 + Math.floor(c / 3);
            const keys = ["r" + r + v, "c" + c + v, "b" + box + v];
            if (keys.some(key => seen.has(key))) return false;
            keys.forEach(key => seen.add(key));
        }
    return true;
};`,
    },
  },
  edges: ["An empty board is valid.", "Duplicate only inside a box.", "A valid board that cannot actually be solved is still “valid” here."],
  mistakes: ["Trying to solve the puzzle.", "Treating dots as duplicates.", "Using the wrong box formula."],
  takeaway: "One pass, three sets per cell.",
  interview: "“I track seen digits per row, column and box, with box index r/3*3 + c/3. The board size is fixed, so it is constant time.”",
  practice: "Read problem 37, Sudoku Solver, to see how backtracking builds on this check.",
  edgeArgs: [[grid("........./........./........./........./........./........./........./........./.........")]],
  random: rand => [Array.from({ length: 9 }, () => Array.from({ length: 9 }, () => (rand(1, 12) === 1 ? String(rand(1, 9)) : ".")))],
},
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
