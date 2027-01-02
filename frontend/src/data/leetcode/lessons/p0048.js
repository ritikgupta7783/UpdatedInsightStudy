import { row, recorder } from "./frames.js";

const R = String.raw;
const cells = (matrix, hl = [], name = "row") => matrix.map((line, i) => row(`${name} ${i}`, line, {}, hl.filter(([r]) => r === i).map(([, c]) => c)));

export default [
{
  id: 48, pattern: "Transpose, then reflect", related: [54, 73, 189],
  name: "rotate", params: [["matrix", "int[][]"]], returns: "void",
  intro: {
    learn: "How a rotation splits into two simple reflections that can each be done in place.",
    prerequisites: "2D arrays and swapping.",
    time: "About 20 minutes on a first try. This is a guide, not a target.",
  },
  problem: "Turn a square grid 90 degrees clockwise, changing the given grid itself instead of building another one.",
  understand: [
    ["What is given?", "An n × n grid of integers."],
    ["What must we do?", "Rotate it 90° clockwise."],
    ["What is returned?", "Nothing. The judge reads the grid you were given."],
    ["What does in place mean?", "No second n × n grid."],
    ["Where does a cell go?", "The value at row r, column c moves to row c, column n − 1 − r."],
  ],
  examples: [
    { args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [[7, 4, 1], [8, 5, 2], [9, 6, 3]], note: "The first column, read upwards, becomes the first row." },
    { args: [[[1, 2], [3, 4]]], expected: [[3, 1], [4, 2]], note: "Each value moves one corner clockwise." },
  ],
  constraints: ["n is from 1 to 20.", "Values are from -1000 to 1000.", "A second grid is not allowed."],
  hints: [
    "Write down where the first row ends up.",
    "Flip the grid over its main diagonal. Compare the result with the answer.",
    "After that flip, each row only needs to be reversed.",
  ],
  question: "Can one rotation be made from two flips?",
  observation: "Yes. Transposing sends (r, c) to (c, r); reversing that row sends it to (c, n − 1 − r), which is exactly the rotated position.",
  engineer: [
    "Where does each corner go?",
    "Why can I not simply write each value to its target, one after another?",
    "If I swap (r, c) with (c, r) for every r and c, what happens?",
    "How would a counter-clockwise turn differ?",
  ],
  brute: {
    idea: "Make a copy, then write every value from the copy into its rotated position.",
    structures: "A full copy of the grid. This breaks the in-place requirement and is shown only as a starting point.",
    steps: ["Copy the grid.", "For each (r, c), write copy[r][c] into matrix[c][n − 1 − r]."],
    trace(matrix) {
      const { frames, add } = recorder();
      const n = matrix.length, copy = matrix.map(line => [...line]);
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
        matrix[c][n - 1 - r] = copy[r][c];
        add("Write", `${copy[r][c]} from (${r}, ${c}) goes to (${c}, ${n - 1 - r}).`, cells(matrix, [[c, n - 1 - r]]));
      }
      return { frames, result: matrix };
    },
    works: "All reads come from the untouched copy, so nothing is overwritten too early.",
    improve: "It needs n² extra memory, which the problem forbids.",
    time: "O(n²)", space: "O(n²)",
    code: {
      cpp: R`
class Solution {
public:
    void rotate(vector<vector<int>>& matrix) {
        vector<vector<int>> copy = matrix;
        int n = matrix.size();
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++)
                matrix[c][n - 1 - r] = copy[r][c];
    }
};`,
      python: R`
class Solution:
    def rotate(self, matrix: List[List[int]]) -> None:
        copy = [line[:] for line in matrix]
        n = len(matrix)
        for r in range(n):
            for c in range(n):
                matrix[c][n - 1 - r] = copy[r][c]`,
      java: R`
class Solution {
    public void rotate(int[][] matrix) {
        int n = matrix.length;
        int[][] copy = new int[n][];
        for (int r = 0; r < n; r++) copy[r] = matrix[r].clone();
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++)
                matrix[c][n - 1 - r] = copy[r][c];
    }
}`,
      javascript: R`
var rotate = function(matrix) {
    const copy = matrix.map(line => line.slice());
    const n = matrix.length;
    for (let r = 0; r < n; r++)
        for (let c = 0; c < n; c++)
            matrix[c][n - 1 - r] = copy[r][c];
};`,
    },
  },
  optimize: [
    "Bottleneck: the copy.",
    "Observation: a reflection only swaps pairs of cells, and a swap needs one temporary value.",
    "Two reflections in the right order equal one rotation.",
  ],
  optimized: {
    idea: "Swap across the main diagonal, then reverse every row.",
    structures: "None.",
    steps: ["For each r, swap (r, c) with (c, r) for c greater than r.", "Reverse each row."],
    trace(matrix) {
      const { frames, add } = recorder();
      const n = matrix.length;
      add("Start", "The original grid.", cells(matrix));
      for (let r = 0; r < n; r++) for (let c = r + 1; c < n; c++) {
        [matrix[r][c], matrix[c][r]] = [matrix[c][r], matrix[r][c]];
        add("Transpose", `Swap (${r}, ${c}) with (${c}, ${r}).`, cells(matrix, [[r, c], [c, r]]));
      }
      for (let r = 0; r < n; r++) {
        matrix[r].reverse();
        add("Reverse row", `Reverse row ${r}.`, cells(matrix, matrix[r].map((_, c) => [r, c])));
      }
      return { frames, result: matrix };
    },
    works: "Both stages only exchange pairs, so no value is ever lost.",
    correct: "Transposing moves a value from (r, c) to (c, r). Reversing row c moves it to column n − 1 − r. The final position (c, n − 1 − r) is the definition of a clockwise quarter turn.",
    time: "O(n²)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    void rotate(vector<vector<int>>& matrix) {
        int n = matrix.size();
        for (int r = 0; r < n; r++)
            for (int c = r + 1; c < n; c++)          // above the diagonal only
                swap(matrix[r][c], matrix[c][r]);
        for (auto& line : matrix)
            reverse(line.begin(), line.end());
    }
};`,
      python: R`
class Solution:
    def rotate(self, matrix: List[List[int]]) -> None:
        n = len(matrix)
        for r in range(n):
            for c in range(r + 1, n):                # above the diagonal only
                matrix[r][c], matrix[c][r] = matrix[c][r], matrix[r][c]
        for line in matrix:
            line.reverse()`,
      java: R`
class Solution {
    public void rotate(int[][] matrix) {
        int n = matrix.length;
        for (int r = 0; r < n; r++)
            for (int c = r + 1; c < n; c++) {        // above the diagonal only
                int t = matrix[r][c];
                matrix[r][c] = matrix[c][r];
                matrix[c][r] = t;
            }
        for (int[] line : matrix)
            for (int i = 0, j = n - 1; i < j; i++, j--) {
                int t = line[i];
                line[i] = line[j];
                line[j] = t;
            }
    }
}`,
      javascript: R`
var rotate = function(matrix) {
    const n = matrix.length;
    for (let r = 0; r < n; r++)
        for (let c = r + 1; c < n; c++)              // above the diagonal only
            [matrix[r][c], matrix[c][r]] = [matrix[c][r], matrix[r][c]];
    for (const line of matrix) line.reverse();
};`,
    },
  },
  dryTable: {
    caption: "A 3 × 3 grid, row by row.",
    head: ["Stage", "Row 0", "Row 1", "Row 2"],
    rows: [["Original", "1 2 3", "4 5 6", "7 8 9"], ["Transposed", "1 4 7", "2 5 8", "3 6 9"], ["Rows reversed", "7 4 1", "8 5 2", "9 6 3"]],
  },
  alternative: "You can also rotate ring by ring, moving four values at a time with one temporary variable. It is the same O(n²) with more index arithmetic.",
  complexity: ["The transpose makes n(n − 1) / 2 swaps and the reversals about n² / 2, so O(n²).", "One temporary value is enough for each swap."],
  edges: ["1 × 1.", "Even and odd sizes.", "Repeated or negative values."],
  tests: [
    ["1 × 1", [[[5]]], [[5]]],
    ["2 × 2", [[[1, 2], [3, 4]]], [[3, 1], [4, 2]]],
    ["All equal", [[[2, 2], [2, 2]]], [[2, 2], [2, 2]]],
    ["Negative values", [[[-1, -2], [-3, -4]]], [[-3, -1], [-4, -2]]],
  ],
  mistakes: [
    "Letting c start at 0 in the transpose. Each pair is swapped twice, so [[1,2],[3,4]] ends as [[2,1],[4,3]]: only mirrored.",
    "Reversing the order of the rows instead of each row. That turns counter-clockwise and gives [[2,4],[1,3]].",
    "In Python, assigning a new list to the name matrix. The caller still holds the old, unchanged grid.",
    "Returning a new grid. The function's return value is ignored.",
  ],
  takeaway: "Clockwise = transpose, then reverse each row.",
  interview: "“A clockwise turn sends (r, c) to (c, n − 1 − r). Transposing and then reversing each row does exactly that, using only swaps.”",
  interviewer: {
    testing: "Whether you can derive the index mapping and respect the in-place rule.",
    followUps: ["Rotate counter-clockwise. (Transpose, then reverse the order of the rows.)", "Rotate by 180 degrees.", "Do it in a single pass by cycling four cells."],
  },
  patternGuide: {
    clues: ["A geometric transformation of a square grid.", "Constant extra space is required."],
    when: "The transformation can be composed from reflections.",
    whenNot: "For a non-square grid: its shape changes, so it cannot be rotated inside the same storage layout.",
  },
  practice: "Rotate Array uses the same idea in one dimension: a rotation made of reversals.",
  revision: [["Core idea", "Two reflections make a rotation."], ["Pattern", "Transpose and reverse."], ["Key observation", "(r, c) → (c, n − 1 − r)."], ["Complexity", "O(n²) time, O(1) space."], ["In interviews", "Check one corner to prove the direction."]],
  edgeArgs: [[[[5]]], [[[1, 2], [3, 4]]], [[[-1, -2], [-3, -4]]]],
  random: rand => { const n = rand(1, 5); return [Array.from({ length: n }, () => Array.from({ length: n }, () => rand(-9, 9)))]; },
},
];
