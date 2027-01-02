import { row, recorder } from "./frames.js";

const R = String.raw;
const cells = (matrix, hl = []) => matrix.map((line, i) => row(`row ${i}`, line, {}, hl.filter(([r]) => r === i).map(([, c]) => c)));

export default [
{
  id: 73, pattern: "Using the grid as its own notes", related: [289, 48, 54],
  name: "setZeroes", params: [["matrix", "int[][]"]], returns: "void",
  intro: {
    learn: "How to store bookkeeping inside the input itself without destroying what you still need.",
    prerequisites: "2D arrays. Comfort with the idea of marking first and changing later.",
    time: "About 30 minutes on a first try. This is a guide, not a target.",
  },
  problem: "If a cell holds 0, set its whole row and whole column to 0. Change the grid you are given.",
  understand: [
    ["What is given?", "An m × n grid of integers."],
    ["What must we do?", "Zero every row and column that contained a 0 at the start."],
    ["What about zeros we write ourselves?", "They must not cause further rows or columns to be cleared."],
    ["What is returned?", "Nothing; the grid is changed in place."],
    ["What is the follow-up?", "Use only constant extra space."],
  ],
  examples: [
    { args: [[[1, 1, 1], [1, 0, 1], [1, 1, 1]]], expected: [[1, 0, 1], [0, 0, 0], [1, 0, 1]], note: "One zero clears the middle row and column." },
    { args: [[[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]]], expected: [[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]], note: "Two zeros in the first row." },
  ],
  constraints: ["Up to 200 rows and 200 columns.", "Values use the whole 32-bit range, so there is no spare number to use as a temporary mark."],
  hints: [
    "First find out which rows and columns must be cleared, and only then write.",
    "That takes one yes/no per row and one per column. Where could those live?",
    "The first row and first column can hold them. Remember separately whether they had a zero of their own.",
  ],
  question: "Which cells will be cleared anyway if their row or column needs it?",
  observation: "matrix[r][0] is cleared whenever row r is, and matrix[0][c] whenever column c is. Writing a 0 there records the decision at no extra cost.",
  engineer: [
    "What goes wrong if I clear as soon as I see a zero?",
    "Can I use a special value as a marker here? What do the constraints say?",
    "matrix[0][0] belongs to both the first row and the first column. How will I keep them apart?",
    "In which order must the final clearing happen?",
  ],
  brute: {
    idea: "Keep a copy of the original grid, and clear rows and columns in the real one according to the copy.",
    structures: "A full copy of the grid.",
    steps: ["Copy the grid.", "For every 0 in the copy, write 0 across that row and down that column of the original."],
    trace(matrix) {
      const { frames, add } = recorder();
      const copy = matrix.map(line => [...line]), m = matrix.length, n = matrix[0].length;
      add("Start", "Zeros are looked up in an untouched copy.", cells(matrix));
      for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (copy[r][c] === 0) {
        for (let k = 0; k < n; k++) matrix[r][k] = 0;
        for (let k = 0; k < m; k++) matrix[k][c] = 0;
        add("Clear", `The original has a 0 at (${r}, ${c}). Clear row ${r} and column ${c}.`, cells(matrix, [[r, c]]));
      }
      return { frames, result: matrix };
    },
    works: "Decisions come only from original values, so new zeros cannot spread.",
    improve: "It uses m × n extra memory and may clear the same line many times.",
    time: "O(m × n × (m + n))", space: "O(m × n)",
    code: {
      cpp: R`
class Solution {
public:
    void setZeroes(vector<vector<int>>& matrix) {
        vector<vector<int>> copy = matrix;
        int m = matrix.size(), n = matrix[0].size();
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
                if (copy[r][c] == 0) {
                    for (int k = 0; k < n; k++) matrix[r][k] = 0;
                    for (int k = 0; k < m; k++) matrix[k][c] = 0;
                }
    }
};`,
      python: R`
class Solution:
    def setZeroes(self, matrix: List[List[int]]) -> None:
        copy = [line[:] for line in matrix]
        m, n = len(matrix), len(matrix[0])
        for r in range(m):
            for c in range(n):
                if copy[r][c] == 0:
                    for k in range(n):
                        matrix[r][k] = 0
                    for k in range(m):
                        matrix[k][c] = 0`,
      java: R`
class Solution {
    public void setZeroes(int[][] matrix) {
        int m = matrix.length, n = matrix[0].length;
        int[][] copy = new int[m][];
        for (int r = 0; r < m; r++) copy[r] = matrix[r].clone();
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
                if (copy[r][c] == 0) {
                    for (int k = 0; k < n; k++) matrix[r][k] = 0;
                    for (int k = 0; k < m; k++) matrix[k][c] = 0;
                }
    }
}`,
      javascript: R`
var setZeroes = function(matrix) {
    const copy = matrix.map(line => line.slice());
    const m = matrix.length, n = matrix[0].length;
    for (let r = 0; r < m; r++)
        for (let c = 0; c < n; c++)
            if (copy[r][c] === 0) {
                for (let k = 0; k < n; k++) matrix[r][k] = 0;
                for (let k = 0; k < m; k++) matrix[k][c] = 0;
            }
};`,
    },
  },
  optimize: [
    "Bottleneck: the copy stores far more than we need.",
    "First improvement: remember only which rows and which columns had a zero. That is O(m + n).",
    "Second improvement: keep those marks in the first row and column, with two booleans for the first row and column themselves.",
  ],
  optimized: {
    idea: "Mark in the first row and column, clear the inner cells from the marks, and handle the first row and column last.",
    structures: "Two booleans.",
    steps: ["Record whether the first row, and whether the first column, contains a 0.", "For every inner 0, set matrix[r][0] and matrix[0][c] to 0.", "Clear each inner cell whose row mark or column mark is 0.", "Finally clear the first row and column if their booleans say so."],
    trace(matrix) {
      const { frames, add } = recorder();
      const m = matrix.length, n = matrix[0].length;
      const firstRow = matrix[0].includes(0), firstCol = matrix.some(line => line[0] === 0);
      add("Remember", `First row had a zero: ${firstRow ? "yes" : "no"}. First column: ${firstCol ? "yes" : "no"}.`, cells(matrix));
      for (let r = 1; r < m; r++) for (let c = 1; c < n; c++) if (matrix[r][c] === 0) {
        matrix[r][0] = 0; matrix[0][c] = 0;
        add("Mark", `Zero at (${r}, ${c}): mark row ${r} and column ${c}.`, cells(matrix, [[r, 0], [0, c]]));
      }
      for (let r = 1; r < m; r++) for (let c = 1; c < n; c++) if (matrix[r][0] === 0 || matrix[0][c] === 0) matrix[r][c] = 0;
      add("Apply", "Every inner cell with a marked row or column is now 0.", cells(matrix));
      if (firstRow) { matrix[0].fill(0); add("First row", "It had its own zero, so clear it.", cells(matrix)); }
      if (firstCol) { for (const line of matrix) line[0] = 0; add("First column", "It had its own zero, so clear it.", cells(matrix)); }
      return { frames, result: matrix };
    },
    works: "A mark is only written into a cell that is going to become 0 anyway.",
    correct: "An inner cell is cleared exactly when its row or column held an original zero, which its mark records. The first row and column are decided by booleans taken before any mark was written, and are cleared only after the marks have been read.",
    time: "O(m × n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    void setZeroes(vector<vector<int>>& matrix) {
        int m = matrix.size(), n = matrix[0].size();
        bool firstRow = false, firstCol = false;
        for (int c = 0; c < n; c++) if (matrix[0][c] == 0) firstRow = true;
        for (int r = 0; r < m; r++) if (matrix[r][0] == 0) firstCol = true;
        for (int r = 1; r < m; r++)                  // write the marks
            for (int c = 1; c < n; c++)
                if (matrix[r][c] == 0) matrix[r][0] = matrix[0][c] = 0;
        for (int r = 1; r < m; r++)                  // apply the marks
            for (int c = 1; c < n; c++)
                if (matrix[r][0] == 0 || matrix[0][c] == 0) matrix[r][c] = 0;
        if (firstRow) for (int c = 0; c < n; c++) matrix[0][c] = 0;
        if (firstCol) for (int r = 0; r < m; r++) matrix[r][0] = 0;
    }
};`,
      python: R`
class Solution:
    def setZeroes(self, matrix: List[List[int]]) -> None:
        m, n = len(matrix), len(matrix[0])
        first_row = 0 in matrix[0]
        first_col = any(line[0] == 0 for line in matrix)
        for r in range(1, m):                        # write the marks
            for c in range(1, n):
                if matrix[r][c] == 0:
                    matrix[r][0] = matrix[0][c] = 0
        for r in range(1, m):                        # apply the marks
            for c in range(1, n):
                if matrix[r][0] == 0 or matrix[0][c] == 0:
                    matrix[r][c] = 0
        if first_row:
            for c in range(n):
                matrix[0][c] = 0
        if first_col:
            for r in range(m):
                matrix[r][0] = 0`,
      java: R`
class Solution {
    public void setZeroes(int[][] matrix) {
        int m = matrix.length, n = matrix[0].length;
        boolean firstRow = false, firstCol = false;
        for (int c = 0; c < n; c++) if (matrix[0][c] == 0) firstRow = true;
        for (int r = 0; r < m; r++) if (matrix[r][0] == 0) firstCol = true;
        for (int r = 1; r < m; r++)                  // write the marks
            for (int c = 1; c < n; c++)
                if (matrix[r][c] == 0) { matrix[r][0] = 0; matrix[0][c] = 0; }
        for (int r = 1; r < m; r++)                  // apply the marks
            for (int c = 1; c < n; c++)
                if (matrix[r][0] == 0 || matrix[0][c] == 0) matrix[r][c] = 0;
        if (firstRow) for (int c = 0; c < n; c++) matrix[0][c] = 0;
        if (firstCol) for (int r = 0; r < m; r++) matrix[r][0] = 0;
    }
}`,
      javascript: R`
var setZeroes = function(matrix) {
    const m = matrix.length, n = matrix[0].length;
    const firstRow = matrix[0].includes(0);
    const firstCol = matrix.some(line => line[0] === 0);
    for (let r = 1; r < m; r++)                      // write the marks
        for (let c = 1; c < n; c++)
            if (matrix[r][c] === 0) matrix[r][0] = matrix[0][c] = 0;
    for (let r = 1; r < m; r++)                      // apply the marks
        for (let c = 1; c < n; c++)
            if (matrix[r][0] === 0 || matrix[0][c] === 0) matrix[r][c] = 0;
    if (firstRow) matrix[0].fill(0);
    if (firstCol) for (const line of matrix) line[0] = 0;
};`,
    },
  },
  dryTable: {
    caption: "matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]].",
    head: ["Stage", "Row 0", "Row 1", "Row 2"],
    rows: [["Original (first row: yes, first column: yes)", "0 1 2 0", "3 4 5 2", "1 3 1 5"], ["Marks (no inner zeros)", "0 1 2 0", "3 4 5 2", "1 3 1 5"], ["Apply marks", "0 1 2 0", "3 4 5 0", "1 3 1 0"], ["Clear first row", "0 0 0 0", "3 4 5 0", "1 3 1 0"], ["Clear first column", "0 0 0 0", "0 4 5 0", "0 3 1 0"]],
  },
  complexity: ["The grid is scanned a fixed number of times.", "Only two booleans are added."],
  edges: ["A zero in the first row or first column.", "No zeros at all.", "All zeros.", "A single row or column."],
  tests: [
    ["No zeros", [[[1, 2], [3, 4]]], [[1, 2], [3, 4]]],
    ["Zero in first row only", [[[1, 0], [1, 1]]], [[0, 0], [1, 0]]],
    ["Zero in first column only", [[[1, 1], [0, 1]]], [[0, 1], [0, 0]]],
    ["Single row", [[[1, 0, 3]]], [[0, 0, 0]]],
    ["Single column", [[[1], [0]]], [[0], [0]]],
  ],
  mistakes: [
    "Clearing as soon as a zero is found. The new zeros are read as original ones and spread; usually far too much is cleared.",
    "Using matrix[0][0] for both the first row and the first column. [[1,0],[1,1]] becomes all zeros.",
    "Clearing the first row before applying the marks. This wipes the column marks: in [[1,0,1],[1,1,1]] the bottom-right 1 is wrongly cleared.",
    "Using a special number such as -1 as a marker. It can be a real value in the input.",
  ],
  takeaway: "Decide first, write later; borrow the first row and column for the decisions.",
  interview: "“I use the first row and column as markers, with two booleans for their own zeros. I mark, apply to the inner cells, then handle the first row and column last. O(mn) time, O(1) space.”",
  interviewer: {
    testing: "Moving from a simple solution to a constant-space one without breaking it, which is mostly about order of operations.",
    followUps: ["Show the O(m + n) version first.", "Can you manage with one boolean instead of two?", "Why is a special marker value unsafe here?"],
  },
  patternGuide: {
    clues: ["In-place change where early writes would mislead later reads.", "Decisions are per row or per column."],
    when: "Some cells are going to be overwritten anyway and can carry information first.",
    whenNot: "When the input must stay unchanged, or no cell is safe to reuse.",
  },
  practice: "Game of Life also stores extra information inside the grid, in spare bits.",
  revision: [["Core idea", "First row and column hold the marks."], ["Pattern", "In-place bookkeeping."], ["Key observation", "A marked cell was going to be zero anyway."], ["Complexity", "O(mn) time, O(1) space."], ["In interviews", "Say why the first row and column are handled last."]],
  edgeArgs: [[[[1, 0], [1, 1]]], [[[1, 1], [0, 1]]], [[[1, 0, 3]]], [[[1], [0]]], [[[1, 0, 1], [1, 1, 1]]]],
  random: rand => { const m = rand(1, 5), n = rand(1, 5); return [Array.from({ length: m }, () => Array.from({ length: n }, () => rand(0, 6)))]; },
},
];
