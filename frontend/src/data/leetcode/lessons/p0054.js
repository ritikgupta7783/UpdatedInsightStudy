import { row, recorder } from "./frames.js";

const R = String.raw;
const cells = (matrix, hl) => matrix.map((line, i) => row(`row ${i}`, line, {}, hl.filter(([r]) => r === i).map(([, c]) => c)));

export default [
{
  id: 54, pattern: "Shrinking boundaries", related: [48, 73, 36],
  name: "spiralOrder", params: [["matrix", "int[][]"]], returns: "int[]",
  intro: {
    learn: "How to walk a grid layer by layer with four boundaries, and why the last row or column needs care.",
    prerequisites: "2D arrays and loops.",
    time: "About 25 minutes on a first try. This is a guide, not a target.",
  },
  problem: "Read every number of an m × n grid in a clockwise spiral, starting at the top left.",
  understand: [
    ["What is given?", "A rectangular grid with m rows and n columns. It need not be square."],
    ["What must we return?", "A list of all m × n values in spiral order."],
    ["Which way does the spiral go?", "Right along the top, down the right side, left along the bottom, up the left side, then the same inside."],
    ["Can values repeat?", "Yes, so a value cannot tell you whether its cell was visited."],
  ],
  examples: [
    { args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [1, 2, 3, 6, 9, 8, 7, 4, 5], note: "Outer ring, then the centre." },
    { args: [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]], expected: [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7], note: "The inner layer is a single row." },
  ],
  constraints: ["At most 10 rows and 10 columns, so speed is not the difficulty. Correct boundaries are.", "Values are between -100 and 100."],
  hints: [
    "Draw the outer ring. What is left after you remove it?",
    "Keep four numbers: the top, bottom, left and right limits of the part not yet read.",
    "After reading the top row, move top down. Before reading the bottom row, check that a row is still left.",
  ],
  question: "After one side has been read, which boundary can move?",
  observation: "Exactly the boundary of that side. The unread part is always a smaller rectangle.",
  engineer: [
    "What remains after the outer ring of a 3 × 4 grid?",
    "What happens to a grid with only one row?",
    "How will I know when to stop?",
    "Which of the four sides can be empty after the first two are read?",
  ],
  brute: {
    idea: "Walk one cell at a time, turning right whenever the next cell is outside the grid or already visited.",
    structures: "A visited grid of the same size, and the current direction.",
    steps: ["Start at the top left, moving right.", "Take the value and mark the cell.", "If the next cell is outside or visited, turn clockwise.", "Repeat m × n times."],
    trace(matrix) {
      const { frames, add } = recorder();
      const m = matrix.length, n = matrix[0].length, seen = new Set(), out = [], path = [];
      const moves = [[0, 1], [1, 0], [0, -1], [-1, 0]];
      let r = 0, c = 0, d = 0;
      for (let k = 0; k < m * n; k++) {
        out.push(matrix[r][c]); seen.add(`${r},${c}`); path.push([r, c]);
        add("Read", `Take ${matrix[r][c]} at (${r}, ${c}).`, cells(matrix, path), { taken: out.length });
        const nr = r + moves[d][0], nc = c + moves[d][1];
        if (nr < 0 || nr >= m || nc < 0 || nc >= n || seen.has(`${nr},${nc}`)) d = (d + 1) % 4;
        r += moves[d][0]; c += moves[d][1];
      }
      return { frames, result: out };
    },
    works: "It imitates exactly how you would trace the spiral with a finger.",
    improve: "It is already O(m × n) in time. The only waste is the visited grid.",
    time: "O(m × n)", space: "O(m × n) besides the output",
    code: {
      cpp: R`
class Solution {
public:
    vector<int> spiralOrder(vector<vector<int>>& matrix) {
        int m = matrix.size(), n = matrix[0].size();
        vector<vector<bool>> seen(m, vector<bool>(n, false));
        int dr[] = {0, 1, 0, -1}, dc[] = {1, 0, -1, 0};     // right, down, left, up
        vector<int> out;
        for (int k = 0, r = 0, c = 0, d = 0; k < m * n; k++) {
            out.push_back(matrix[r][c]);
            seen[r][c] = true;
            int nr = r + dr[d], nc = c + dc[d];
            if (nr < 0 || nr >= m || nc < 0 || nc >= n || seen[nr][nc]) d = (d + 1) % 4;
            r += dr[d];
            c += dc[d];
        }
        return out;
    }
};`,
      python: R`
class Solution:
    def spiralOrder(self, matrix: List[List[int]]) -> List[int]:
        m, n = len(matrix), len(matrix[0])
        moves = [(0, 1), (1, 0), (0, -1), (-1, 0)]    # right, down, left, up
        seen, out = set(), []
        r = c = d = 0
        for _ in range(m * n):
            out.append(matrix[r][c])
            seen.add((r, c))
            nr, nc = r + moves[d][0], c + moves[d][1]
            if not (0 <= nr < m and 0 <= nc < n) or (nr, nc) in seen:
                d = (d + 1) % 4
            r, c = r + moves[d][0], c + moves[d][1]
        return out`,
      java: R`
class Solution {
    public List<Integer> spiralOrder(int[][] matrix) {
        int m = matrix.length, n = matrix[0].length;
        boolean[][] seen = new boolean[m][n];
        int[] dr = {0, 1, 0, -1}, dc = {1, 0, -1, 0};       // right, down, left, up
        List<Integer> out = new ArrayList<>();
        for (int k = 0, r = 0, c = 0, d = 0; k < m * n; k++) {
            out.add(matrix[r][c]);
            seen[r][c] = true;
            int nr = r + dr[d], nc = c + dc[d];
            if (nr < 0 || nr >= m || nc < 0 || nc >= n || seen[nr][nc]) d = (d + 1) % 4;
            r += dr[d];
            c += dc[d];
        }
        return out;
    }
}`,
      javascript: R`
var spiralOrder = function(matrix) {
    const m = matrix.length, n = matrix[0].length;
    const moves = [[0, 1], [1, 0], [0, -1], [-1, 0]];       // right, down, left, up
    const seen = new Set(), out = [];
    for (let k = 0, r = 0, c = 0, d = 0; k < m * n; k++) {
        out.push(matrix[r][c]);
        seen.add(r + "," + c);
        const nr = r + moves[d][0], nc = c + moves[d][1];
        if (nr < 0 || nr >= m || nc < 0 || nc >= n || seen.has(nr + "," + nc)) d = (d + 1) % 4;
        r += moves[d][0];
        c += moves[d][1];
    }
    return out;
};`,
    },
  },
  optimize: [
    "Bottleneck: we store a mark for every cell.",
    "Observation: the visited cells always form complete outer sides, so four numbers describe them all.",
  ],
  optimized: {
    idea: "Read the four sides of the unread rectangle, moving each boundary inward after its side.",
    structures: "Four boundaries: top, bottom, left, right.",
    steps: ["Read the top row left to right; top moves down.", "Read the right column top to bottom; right moves left.", "If a row is left, read the bottom row right to left; bottom moves up.", "If a column is left, read the left column bottom to top; left moves right.", "Repeat while the rectangle is not empty."],
    trace(matrix) {
      const { frames, add } = recorder();
      let top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;
      const out = [], path = [];
      const take = (side, list) => { for (const [r, c] of list) { out.push(matrix[r][c]); path.push([r, c]); } add(side, `Read ${list.map(([r, c]) => matrix[r][c]).join(", ")}.`, cells(matrix, path), { top, bottom, left, right }); };
      const range = (a, b) => Array.from({ length: Math.abs(b - a) + 1 }, (_, k) => (a <= b ? a + k : a - k));
      while (top <= bottom && left <= right) {
        take("Top row", range(left, right).map(c => [top, c])); top++;
        if (top <= bottom) take("Right column", range(top, bottom).map(r => [r, right])); right--;
        if (top <= bottom && left <= right) { take("Bottom row", range(right, left).map(c => [bottom, c])); bottom--; }
        if (left <= right && top <= bottom) { take("Left column", range(bottom, top).map(r => [r, left])); left++; }
      }
      return { frames, result: out };
    },
    works: "Each cell belongs to exactly one side of one layer.",
    correct: "Each step removes a complete side from the unread rectangle, so nothing is skipped. The two checks stop a single remaining row or column from being read a second time in the opposite direction.",
    time: "O(m × n)", space: "O(1) besides the output",
    code: {
      cpp: R`
class Solution {
public:
    vector<int> spiralOrder(vector<vector<int>>& matrix) {
        int top = 0, bottom = matrix.size() - 1, left = 0, right = matrix[0].size() - 1;
        vector<int> out;
        while (top <= bottom && left <= right) {
            for (int c = left; c <= right; c++) out.push_back(matrix[top][c]);
            top++;
            for (int r = top; r <= bottom; r++) out.push_back(matrix[r][right]);
            right--;
            if (top <= bottom && left <= right) {          // a row is still left
                for (int c = right; c >= left; c--) out.push_back(matrix[bottom][c]);
                bottom--;
            }
            if (left <= right && top <= bottom) {          // a column is still left
                for (int r = bottom; r >= top; r--) out.push_back(matrix[r][left]);
                left++;
            }
        }
        return out;
    }
};`,
      python: R`
class Solution:
    def spiralOrder(self, matrix: List[List[int]]) -> List[int]:
        top, bottom, left, right = 0, len(matrix) - 1, 0, len(matrix[0]) - 1
        out = []
        while top <= bottom and left <= right:
            out.extend(matrix[top][c] for c in range(left, right + 1))
            top += 1
            out.extend(matrix[r][right] for r in range(top, bottom + 1))
            right -= 1
            if top <= bottom and left <= right:          # a row is still left
                out.extend(matrix[bottom][c] for c in range(right, left - 1, -1))
                bottom -= 1
            if left <= right and top <= bottom:          # a column is still left
                out.extend(matrix[r][left] for r in range(bottom, top - 1, -1))
                left += 1
        return out`,
      java: R`
class Solution {
    public List<Integer> spiralOrder(int[][] matrix) {
        int top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;
        List<Integer> out = new ArrayList<>();
        while (top <= bottom && left <= right) {
            for (int c = left; c <= right; c++) out.add(matrix[top][c]);
            top++;
            for (int r = top; r <= bottom; r++) out.add(matrix[r][right]);
            right--;
            if (top <= bottom && left <= right) {          // a row is still left
                for (int c = right; c >= left; c--) out.add(matrix[bottom][c]);
                bottom--;
            }
            if (left <= right && top <= bottom) {          // a column is still left
                for (int r = bottom; r >= top; r--) out.add(matrix[r][left]);
                left++;
            }
        }
        return out;
    }
}`,
      javascript: R`
var spiralOrder = function(matrix) {
    let top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;
    const out = [];
    while (top <= bottom && left <= right) {
        for (let c = left; c <= right; c++) out.push(matrix[top][c]);
        top++;
        for (let r = top; r <= bottom; r++) out.push(matrix[r][right]);
        right--;
        if (top <= bottom && left <= right) {              // a row is still left
            for (let c = right; c >= left; c--) out.push(matrix[bottom][c]);
            bottom--;
        }
        if (left <= right && top <= bottom) {              // a column is still left
            for (let r = bottom; r >= top; r--) out.push(matrix[r][left]);
            left++;
        }
    }
    return out;
};`,
    },
  },
  dryTable: {
    caption: "The 3 × 4 example.",
    head: ["Side", "Values read", "Boundary that moves"],
    rows: [["top row", "1 2 3 4", "top → 1"], ["right column", "8 12", "right → 2"], ["bottom row", "11 10 9", "bottom → 1"], ["left column", "5", "left → 1"], ["top row", "6 7", "top → 2, so the walk ends"]],
  },
  complexity: ["Each of the m × n cells is read exactly once.", "Apart from the answer, only four boundaries are stored."],
  edges: ["One row.", "One column.", "One cell.", "More columns than rows, and the reverse."],
  tests: [
    ["One cell", [[[7]]], [7]],
    ["One row", [[[1, 2, 3]]], [1, 2, 3]],
    ["One column", [[[1], [2], [3]]], [1, 2, 3]],
    ["2 × 2", [[[1, 2], [3, 4]]], [1, 2, 4, 3]],
    ["Tall grid", [[[1, 2], [3, 4], [5, 6]]], [1, 2, 4, 6, 5, 3]],
  ],
  mistakes: [
    "Reading the bottom row without checking that one is left. [[1,2,3]] gives [1,2,3,2,1].",
    "Reading the left column without checking that one is left. [[1],[2],[3]] gives [1,2,3,3,2].",
    "Assuming the grid is square and using one size for both directions.",
    "Detecting visited cells by changing their values. Any number from -100 to 100 may be real data.",
  ],
  takeaway: "Four boundaries; move one after each side; recheck before the way back.",
  interview: "“I keep the unread rectangle as four boundaries and read top, right, bottom, left, shrinking after each. Before the bottom and left sides I check that the rectangle is still non-empty. O(mn) time, O(1) extra space.”",
  interviewer: {
    testing: "Boundary handling on non-square grids, and whether you test a single row or column yourself.",
    followUps: ["Fill an n × n grid with 1 to n² in spiral order.", "Read the spiral counter-clockwise.", "Find the k-th value of the spiral without building the whole list."],
  },
  patternGuide: {
    clues: ["A grid must be visited ring by ring.", "The unvisited area stays rectangular."],
    when: "A few boundaries can describe everything already processed.",
    whenNot: "When the visit order leaves irregular shapes, for example when obstacles are present. Then keep a visited structure.",
  },
  practice: "Rotate Image, next in the list, also works ring by ring or by reflection.",
  revision: [["Core idea", "Peel the grid one side at a time."], ["Pattern", "Shrinking boundaries."], ["Key observation", "A lone row or column must be read only once."], ["Complexity", "O(mn) time, O(1) extra."], ["In interviews", "Trace a 1 × 3 grid out loud."]],
  edgeArgs: [[[[7]]], [[[1, 2, 3]]], [[[1], [2], [3]]], [[[1, 2], [3, 4], [5, 6]]]],
  random: rand => { const m = rand(1, 5), n = rand(1, 5); return [Array.from({ length: m }, () => Array.from({ length: n }, () => rand(-9, 9)))]; },
},
];
