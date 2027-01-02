import { row, recorder } from "./frames.js";

const R = String.raw;
const cells = (board, hl = []) => board.map((line, i) => row(`row ${i}`, line, {}, hl.filter(([r]) => r === i).map(([, c]) => c)));
const live = (board, r, c) => {
  let total = 0;
  for (let i = Math.max(0, r - 1); i <= Math.min(board.length - 1, r + 1); i++)
    for (let j = Math.max(0, c - 1); j <= Math.min(board[0].length - 1, c + 1); j++)
      if (i !== r || j !== c) total += board[i][j] & 1;
  return total;
};

export default [
{
  id: 289, pattern: "Two states in one cell", related: [73, 48, 54],
  name: "gameOfLife", params: [["board", "int[][]"]], returns: "void",
  intro: {
    learn: "How to update every cell “at the same time” in place by keeping the old and new state in different bits.",
    prerequisites: "2D arrays. Knowing that x & 1 reads the lowest bit helps; it is explained here.",
    time: "About 30 minutes on a first try. This is a guide, not a target.",
  },
  problem: "Each cell is alive (1) or dead (0). Compute the next generation from the number of live cells among its up to eight neighbours, and write it into the same board.",
  understand: [
    ["Which cells are neighbours?", "The eight around a cell: horizontal, vertical and diagonal. Edge cells have fewer."],
    ["When does a live cell survive?", "With 2 or 3 live neighbours. With fewer or more it dies."],
    ["When does a dead cell come alive?", "With exactly 3 live neighbours."],
    ["What does “at the same time” mean?", "Every decision uses the current board, never values already updated."],
    ["What is returned?", "Nothing; the board itself is changed."],
  ],
  examples: [
    { args: [[[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]]], expected: [[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 1, 0]], note: "A “glider” moving one step." },
    { args: [[[1, 1], [1, 0]]], expected: [[1, 1], [1, 1]], note: "The dead corner has exactly 3 live neighbours." },
  ],
  constraints: ["At most 25 × 25 cells.", "Every value is 0 or 1, which leaves all the other bits of the integer free."],
  hints: [
    "If you overwrite a cell, what will its neighbours see?",
    "A cell only needs two bits of information: now and next.",
    "Keep the current state in the lowest bit, put the next state in the second bit, then shift every cell.",
  ],
  question: "Where can the next state wait while neighbours still need the current one?",
  observation: "In the second bit. The values 0 to 3 encode both states, and value & 1 still answers “is it alive now?”.",
  engineer: [
    "Which value do neighbours need: the old or the new one?",
    "How do I avoid reading outside the board?",
    "How can one integer carry two yes/no facts?",
    "Why do I need a second pass?",
  ],
  brute: {
    idea: "Copy the board and count neighbours in the copy.",
    structures: "A full copy of the board.",
    steps: ["Copy the board.", "For each cell, count live neighbours in the copy.", "Write the next state into the original."],
    trace(board) {
      const { frames, add } = recorder();
      const copy = board.map(line => [...line]);
      for (let r = 0; r < board.length; r++) for (let c = 0; c < board[0].length; c++) {
        const n = live(copy, r, c);
        const next = n === 3 || (copy[r][c] === 1 && n === 2) ? 1 : 0;
        board[r][c] = next;
        add("Decide", `(${r}, ${c}) was ${copy[r][c]} with ${n} live neighbours, so it becomes ${next}.`, cells(board, [[r, c]]), { neighbours: n });
      }
      return { frames, result: board };
    },
    works: "All counting uses the unchanged copy.",
    improve: "The copy doubles the memory.",
    time: "O(m × n)", space: "O(m × n)",
    code: {
      cpp: R`
class Solution {
public:
    void gameOfLife(vector<vector<int>>& board) {
        vector<vector<int>> old = board;
        int m = board.size(), n = board[0].size();
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++) {
                int live = 0;
                for (int i = max(0, r - 1); i <= min(m - 1, r + 1); i++)
                    for (int j = max(0, c - 1); j <= min(n - 1, c + 1); j++)
                        if (i != r || j != c) live += old[i][j];
                board[r][c] = (live == 3 || (old[r][c] == 1 && live == 2)) ? 1 : 0;
            }
    }
};`,
      python: R`
class Solution:
    def gameOfLife(self, board: List[List[int]]) -> None:
        old = [line[:] for line in board]
        m, n = len(board), len(board[0])
        for r in range(m):
            for c in range(n):
                live = 0
                for i in range(max(0, r - 1), min(m, r + 2)):
                    for j in range(max(0, c - 1), min(n, c + 2)):
                        if (i, j) != (r, c):
                            live += old[i][j]
                board[r][c] = 1 if live == 3 or (old[r][c] == 1 and live == 2) else 0`,
      java: R`
class Solution {
    public void gameOfLife(int[][] board) {
        int m = board.length, n = board[0].length;
        int[][] old = new int[m][];
        for (int r = 0; r < m; r++) old[r] = board[r].clone();
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++) {
                int live = 0;
                for (int i = Math.max(0, r - 1); i <= Math.min(m - 1, r + 1); i++)
                    for (int j = Math.max(0, c - 1); j <= Math.min(n - 1, c + 1); j++)
                        if (i != r || j != c) live += old[i][j];
                board[r][c] = (live == 3 || (old[r][c] == 1 && live == 2)) ? 1 : 0;
            }
    }
}`,
      javascript: R`
var gameOfLife = function(board) {
    const old = board.map(line => line.slice());
    const m = board.length, n = board[0].length;
    for (let r = 0; r < m; r++)
        for (let c = 0; c < n; c++) {
            let live = 0;
            for (let i = Math.max(0, r - 1); i <= Math.min(m - 1, r + 1); i++)
                for (let j = Math.max(0, c - 1); j <= Math.min(n - 1, c + 1); j++)
                    if (i !== r || j !== c) live += old[i][j];
            board[r][c] = live === 3 || (old[r][c] === 1 && live === 2) ? 1 : 0;
        }
};`,
    },
  },
  optimize: [
    "Bottleneck: the copy exists only to keep old values readable.",
    "Observation: a value is 0 or 1, so the second bit is unused and can hold the next state.",
  ],
  optimized: {
    idea: "First pass: set the second bit of every cell that will be alive. Second pass: shift each value right by one.",
    structures: "None.",
    steps: ["For each cell, count neighbours using value & 1.", "If the cell will be alive, add the second bit (value | 2).", "Shift every cell right by one bit."],
    trace(board) {
      const { frames, add } = recorder();
      for (let r = 0; r < board.length; r++) for (let c = 0; c < board[0].length; c++) {
        const n = live(board, r, c);
        if (n === 3 || ((board[r][c] & 1) === 1 && n === 2)) board[r][c] |= 2;
        add("Mark", `(${r}, ${c}) has ${n} live neighbours. Stored value: ${board[r][c]} (now ${board[r][c] & 1}, next ${board[r][c] >> 1}).`, cells(board, [[r, c]]), { neighbours: n });
      }
      for (const line of board) for (let c = 0; c < line.length; c++) line[c] >>= 1;
      add("Shift", "Drop the old bit. Each cell now holds its next state.", cells(board));
      return { frames, result: board };
    },
    works: "The lowest bit never changes during the first pass, so neighbour counts stay correct.",
    correct: "For every cell the first pass computes the next state from lowest bits only, which are the original board, and stores it in the second bit. The shift then makes that bit the value.",
    time: "O(m × n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    void gameOfLife(vector<vector<int>>& board) {
        int m = board.size(), n = board[0].size();
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++) {
                int live = 0;
                for (int i = max(0, r - 1); i <= min(m - 1, r + 1); i++)
                    for (int j = max(0, c - 1); j <= min(n - 1, c + 1); j++)
                        if (i != r || j != c) live += board[i][j] & 1;   // old state
                if (live == 3 || ((board[r][c] & 1) && live == 2))
                    board[r][c] |= 2;                                    // next state
            }
        for (auto& line : board)
            for (int& value : line) value >>= 1;
    }
};`,
      python: R`
class Solution:
    def gameOfLife(self, board: List[List[int]]) -> None:
        m, n = len(board), len(board[0])
        for r in range(m):
            for c in range(n):
                live = 0
                for i in range(max(0, r - 1), min(m, r + 2)):
                    for j in range(max(0, c - 1), min(n, c + 2)):
                        if (i, j) != (r, c):
                            live += board[i][j] & 1        # old state
                if live == 3 or (board[r][c] & 1 and live == 2):
                    board[r][c] |= 2                       # next state
        for r in range(m):
            for c in range(n):
                board[r][c] >>= 1`,
      java: R`
class Solution {
    public void gameOfLife(int[][] board) {
        int m = board.length, n = board[0].length;
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++) {
                int live = 0;
                for (int i = Math.max(0, r - 1); i <= Math.min(m - 1, r + 1); i++)
                    for (int j = Math.max(0, c - 1); j <= Math.min(n - 1, c + 1); j++)
                        if (i != r || j != c) live += board[i][j] & 1;   // old state
                if (live == 3 || ((board[r][c] & 1) == 1 && live == 2))
                    board[r][c] |= 2;                                    // next state
            }
        for (int[] line : board)
            for (int c = 0; c < n; c++) line[c] >>= 1;
    }
}`,
      javascript: R`
var gameOfLife = function(board) {
    const m = board.length, n = board[0].length;
    for (let r = 0; r < m; r++)
        for (let c = 0; c < n; c++) {
            let live = 0;
            for (let i = Math.max(0, r - 1); i <= Math.min(m - 1, r + 1); i++)
                for (let j = Math.max(0, c - 1); j <= Math.min(n - 1, c + 1); j++)
                    if (i !== r || j !== c) live += board[i][j] & 1;     // old state
            if (live === 3 || ((board[r][c] & 1) === 1 && live === 2))
                board[r][c] |= 2;                                        // next state
        }
    for (const line of board)
        for (let c = 0; c < n; c++) line[c] >>= 1;
};`,
    },
  },
  dryTable: {
    caption: "What each stored value means during the first pass.",
    head: ["Stored value", "Now (value & 1)", "Next (value >> 1)"],
    rows: [["0", "dead", "dead"], ["1", "alive", "dead"], ["2", "dead", "alive"], ["3", "alive", "alive"]],
  },
  alternative: "For a huge, mostly empty board (the follow-up about an infinite board), store only the coordinates of live cells and count neighbour hits in a map. Work then grows with the number of live cells, not with the area.",
  complexity: ["Each cell looks at no more than eight neighbours, a constant, so two passes are O(m × n).", "No extra grid is used."],
  edges: ["A single cell (it always dies or stays dead).", "Cells on the border.", "All dead.", "All alive."],
  tests: [
    ["Single live cell", [[[1]]], [[0]]],
    ["All dead", [[[0, 0], [0, 0]]], [[0, 0], [0, 0]]],
    ["Stable block", [[[1, 1], [1, 1]]], [[1, 1], [1, 1]]],
    ["Blinker", [[[0, 0, 0], [1, 1, 1], [0, 0, 0]]], [[0, 1, 0], [0, 1, 0], [0, 1, 0]]],
    ["One row", [[[1, 1, 1]]], [[0, 1, 0]]],
  ],
  mistakes: [
    "Writing the new state straight over the old one. For the row [[1,1,1]] the result is [[0,0,0]] instead of [[0,1,0]].",
    "Counting board[i][j] instead of board[i][j] & 1. A neighbour already marked for the future adds 2 or 3.",
    "Counting the cell itself. In a 2 × 2 block every cell then sees 4 and dies.",
    "Letting indices go to −1 in Python. It silently reads the opposite edge instead of failing.",
  ],
  takeaway: "Old state in bit 0, new state in bit 1, shift at the end.",
  interview: "“The update must be simultaneous. Values are only 0 or 1, so I write the next state into the second bit, count neighbours with & 1, and shift everything at the end. O(mn) time, O(1) space.”",
  interviewer: {
    testing: "Recognising the simultaneity trap, clean boundary handling and a sensible in-place encoding.",
    followUps: ["How would you handle a practically infinite board?", "What if the edges wrap around?", "How would you process a board too large for memory? (Keep only three rows at a time.)"],
  },
  patternGuide: {
    clues: ["All cells change at once, based on neighbours.", "Values use very few bits."],
    when: "The value range leaves room to encode a second state.",
    whenNot: "When cells already use the whole integer range, as in Set Matrix Zeroes. Then another place is needed for the marks.",
  },
  practice: "Set Matrix Zeroes solves a related in-place problem where spare bits are not available.",
  revision: [["Core idea", "Two generations in one integer."], ["Pattern", "In-place state encoding."], ["Key observation", "value & 1 is always the old state."], ["Complexity", "O(mn) time, O(1) space."], ["In interviews", "State the simultaneity problem first."]],
  edgeArgs: [[[[1]]], [[[1, 1], [1, 1]]], [[[1, 1, 1]]], [[[0, 0, 0], [1, 1, 1], [0, 0, 0]]]],
  random: rand => { const m = rand(1, 5), n = rand(1, 5); return [Array.from({ length: m }, () => Array.from({ length: n }, () => rand(0, 1)))]; },
},
];
