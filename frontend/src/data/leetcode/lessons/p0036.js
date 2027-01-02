import { row, recorder } from "./frames.js";

const R = String.raw;
const grid = text => text.split("/").map(line => [...line]);

export default [
{
  id: 36, pattern: "Hash sets",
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
    structures: "None.",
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
    structures: "27 groups of seen digits (sets or boolean tables).",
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
  takeaway: "One pass, three sets per cell.",
  interview: "“I track seen digits per row, column and box, with box index r/3*3 + c/3. The board size is fixed, so it is constant time.”",
  practice: "Read problem 37, Sudoku Solver, to see how backtracking builds on this check.",
  edgeArgs: [[grid("........./........./........./........./........./........./........./........./.........")]],
  random: rand => [Array.from({ length: 9 }, () => Array.from({ length: 9 }, () => (rand(1, 12) === 1 ? String(rand(1, 9)) : ".")))],
  intro: {"learn": "How to check three overlapping rules in one pass, and how to turn a cell position into a box number.", "prerequisites": "2D arrays and sets.", "time": "About 20 to 25 minutes on a first try. This is a guide, not a target."},
  understand: [["What is given?", "A 9×9 board of characters: digits '1' to '9', or '.' for an empty cell."], ["What must we find?", "Whether the filled cells break any rule."], ["Which rules?", "No digit may repeat in a row, in a column, or in one of the nine 3×3 boxes."], ["Does valid mean solvable?", "No. A board can break no rule and still have no solution."], ["What do dots mean?", "Nothing. They are never duplicates."]],
  engineer: ["To how many groups does one cell belong?", "Given row 4 and column 7, which box is that?", "What is the key that makes “5 in row 2” different from “5 in column 2”?", "Would the method change for an n² × n² board?"],
  optimize: ["Bottleneck: brute force searches the same row, column and box again for every cell in them.", "Observation: each filled cell needs only one question per group: has this digit been seen there?", "Keeping that memory answers it immediately."],
  dryTable: {"caption": "Finding the box number with (row // 3) × 3 + col // 3.", "head": ["Cell (row, col)", "row // 3", "col // 3", "Box"], "rows": [["(0, 0)", "0", "0", "0"], ["(0, 4)", "0", "1", "1"], ["(4, 0)", "1", "0", "3"], ["(4, 4)", "1", "1", "4"], ["(5, 8)", "1", "2", "5"], ["(8, 8)", "2", "2", "8"]]},
  complexity: ["The board always has 81 cells, so time and memory are constant.", "For a general N×N Sudoku the same method takes O(N²) time and O(N²) space."],
  edges: ["A completely empty board.", "A duplicate that exists only inside a box.", "The same digit in different rows, columns and boxes, which is fine."],
  mistakes: ["Computing the box as row // 3 + col // 3. Boxes 1 and 3 get the same number, so a 5 at (0, 3) and a 5 at (3, 0) are wrongly reported.", "Using row % 3 and col % 3. That is the position inside a box, not which box; 5s at (0, 0) and (3, 3) are wrongly reported.", "Treating dots like digits. Almost any unfinished board then looks invalid.", "Trying to solve the puzzle. Only the filled cells are checked."],
  interviewer: {"testing": "Choosing a clear key for each rule and getting the box arithmetic right.", "followUps": ["Can you use 27 integers as bit masks instead of sets?", "How would you check an N²×N² board?", "How does this check become part of a Sudoku solver?"]},
  patternGuide: {"clues": ["“No repeats” within several groups.", "Each item belongs to groups you can compute from its position."], "when": "You can name every group an item belongs to and check them as you go.", "whenNot": "When the question is whether a solution exists. That needs search, such as backtracking."},
  revision: [["Core idea", "Remember digits per row, column and box."], ["Pattern", "Hash sets."], ["Key observation", "box = (row // 3) × 3 + col // 3."], ["Complexity", "Constant for 9×9."], ["In interviews", "Say that valid is not the same as solvable."]],
  tests: [["Empty board", [grid("........./........./........./........./........./........./........./........./.........")], true], ["Same digit in boxes 1 and 3", [grid("...5...../........./........./5......../........./........./........./........./.........")], true], ["Same digit in boxes 0 and 4", [grid("5......../........./........./...5...../........./........./........./........./.........")], true], ["Duplicate only in a box", [grid("5......../.5......./........./........./........./........./........./........./.........")], false]],
  related: [54, 73, 48],
},
];
