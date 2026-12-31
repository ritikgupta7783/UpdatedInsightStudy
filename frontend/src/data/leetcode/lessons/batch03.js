import { row, recorder } from "./frames.js";

const R = String.raw;
const many = (rand, n, low, high) => Array.from({ length: n }, () => rand(low, high));
const word = (rand, alphabet, min, max) => Array.from({ length: rand(min, max) }, () => alphabet[rand(0, alphabet.length - 1)]).join("");

export default [
// ───────────────────────── 151 Reverse Words
{
  id: 151, pattern: "Two pointers on text", related: [58, 189],
  name: "reverseWords", params: [["s", "string"]], returns: "string",
  problem: "Return the words of the text in reverse order, joined by single spaces. Remove extra spaces at the ends and between words. The letters inside each word stay in order.",
  examples: [
    { args: ["the sky is blue"], expected: "blue is sky the", note: "Only the order of the words changes." },
    { args: ["  hello   world "], expected: "world hello", note: "Extra spaces disappear." },
  ],
  constraints: ["Length up to 10,000.", "Letters, digits and spaces only.", "There is at least one word."],
  hints: ["First find the words.", "Where does the last word of the text go?", "Read from the end and collect words as you meet them."],
  question: "If we read from the back, in what order do we meet the words?",
  observation: "Reading from the back gives the words in exactly the order the answer needs.",
  brute: {
    idea: "Split into words, then add each new word to the front of the answer.",
    steps: ["Split at spaces and drop empty pieces.", "For each word, put it before the answer built so far."],
    trace(s) {
      const { frames, add } = recorder();
      const words = s.split(" ").filter(Boolean);
      let out = "";
      words.forEach((w, i) => { out = out ? `${w} ${out}` : w; add("Prepend", `Put "${w}" in front.`, [row("words", words, { i }, [i])], { answer: out }); });
      return { frames, result: out };
    },
    works: "Each new word goes in front, so later words appear earlier.",
    improve: "Every prepend copies the whole answer again.", time: "O(n²)", space: "O(n)",
    code: {
      cpp: R`
class Solution {
public:
    string reverseWords(string s) {
        stringstream stream(s);
        string word, answer;
        while (stream >> word)                               // >> skips extra spaces
            answer = answer.empty() ? word : word + " " + answer;
        return answer;
    }
};`,
      python: R`
class Solution:
    def reverseWords(self, s: str) -> str:
        answer = ""
        for word in s.split():            # split() skips extra spaces
            answer = word + " " + answer if answer else word
        return answer`,
      java: R`
class Solution {
    public String reverseWords(String s) {
        String answer = "";
        for (String word : s.trim().split("\\s+"))
            answer = answer.isEmpty() ? word : word + " " + answer;   // prepend
        return answer;
    }
}`,
      javascript: R`
var reverseWords = function(s) {
    let answer = "";
    for (const word of s.trim().split(/\s+/))
        answer = answer ? word + " " + answer : word;    // prepend
    return answer;
};`,
    },
  },
  optimized: {
    idea: "Scan from right to left. Cut out each word and append it to the answer.",
    steps: ["Skip spaces.", "Mark the end of a word.", "Move left to its start.", "Append the word, with one space before it if needed."],
    trace(s) {
      const { frames, add } = recorder();
      const parts = [];
      let i = s.length - 1;
      while (i >= 0) {
        while (i >= 0 && s[i] === " ") i--;
        if (i < 0) break;
        const end = i;
        while (i >= 0 && s[i] !== " ") i--;
        const w = s.slice(i + 1, end + 1);
        parts.push(w);
        add("Take word", `Indexes ${i + 1} to ${end} hold "${w}". Append it.`, [row("s", [...s], { start: i + 1, ...(end !== i + 1 && { end }) }, Array.from({ length: end - i }, (_, k) => i + 1 + k)), row("answer words", parts, {}, [parts.length - 1])]);
      }
      return { frames, result: parts.join(" ") };
    },
    works: "Each character is visited once, and words are only appended at the end.",
    correct: "The scan finds words from last to first, skipping every space, and writes exactly one space between them.",
    time: "O(n)", space: "O(n) for the answer",
    code: {
      cpp: R`
class Solution {
public:
    string reverseWords(string s) {
        string answer;
        int i = s.size() - 1;
        while (i >= 0) {
            while (i >= 0 && s[i] == ' ') i--;          // skip spaces
            if (i < 0) break;
            int end = i;
            while (i >= 0 && s[i] != ' ') i--;          // find word start
            if (!answer.empty()) answer += ' ';
            answer += s.substr(i + 1, end - i);
        }
        return answer;
    }
};`,
      python: R`
class Solution:
    def reverseWords(self, s: str) -> str:
        parts = []
        i = len(s) - 1
        while i >= 0:
            while i >= 0 and s[i] == " ":     # skip spaces
                i -= 1
            if i < 0:
                break
            end = i
            while i >= 0 and s[i] != " ":     # find word start
                i -= 1
            parts.append(s[i + 1:end + 1])
        return " ".join(parts)`,
      java: R`
class Solution {
    public String reverseWords(String s) {
        StringBuilder answer = new StringBuilder();
        int i = s.length() - 1;
        while (i >= 0) {
            while (i >= 0 && s.charAt(i) == ' ') i--;    // skip spaces
            if (i < 0) break;
            int end = i;
            while (i >= 0 && s.charAt(i) != ' ') i--;    // find word start
            if (answer.length() > 0) answer.append(' ');
            answer.append(s, i + 1, end + 1);
        }
        return answer.toString();
    }
}`,
      javascript: R`
var reverseWords = function(s) {
    const parts = [];
    let i = s.length - 1;
    while (i >= 0) {
        while (i >= 0 && s[i] === " ") i--;        // skip spaces
        if (i < 0) break;
        const end = i;
        while (i >= 0 && s[i] !== " ") i--;        // find word start
        parts.push(s.slice(i + 1, end + 1));
    }
    return parts.join(" ");
};`,
    },
  },
  alternative: "In languages with changeable strings, such as C++, reverse the whole string and then reverse each word. This can use O(1) extra space.",
  edges: ["One word with spaces around it.", "Many spaces between words.", "Single-letter words."],
  mistakes: ["Keeping double spaces.", "Reversing the letters inside words.", "Leaving a space at the end."],
  takeaway: "Read from the back, collect whole words.",
  interview: "“I scan from the end, extract each word and append it with single spaces. It is linear and handles extra spaces naturally.”",
  practice: "Try the in-place version in C++ with two reversals.",
  edgeArgs: [["a"], ["  a  b  "]],
  random: rand => [`${word(rand, "ab ", 0, 10)}${word(rand, "xy", 1, 2)}${word(rand, " ", 0, 2)}`],
},
// ───────────────────────── 6 Zigzag Conversion
{
  id: 6, pattern: "Simulation", related: [151, 12],
  name: "convert", params: [["s", "string"], ["numRows", "int"]], returns: "string",
  problem: "Write the text down and up in a zigzag over numRows rows. Then read the rows from top to bottom and return the result.",
  examples: [
    { args: ["PAYPALISHIRING", 3], expected: "PAHNAPLSIIGYIR", note: "Row 0: PAHN. Row 1: APLSIIG. Row 2: YIR." },
    { args: ["ABCDE", 4], expected: "ABCED", note: "Rows: A, B, C+E, D." },
  ],
  constraints: ["Length up to 1,000, rows up to 1,000.", "numRows can be 1, which means there is no zigzag."],
  hints: ["Follow the row number of each character.", "The row goes 0, 1, 2, then back 1, 0, 1 …", "Keep a direction and flip it at the top and bottom."],
  question: "Do we need a 2D grid to know the answer?",
  observation: "Column positions never matter for the output. Only the order of characters inside each row matters.",
  brute: {
    idea: "Draw the zigzag in a real grid, then read the grid row by row.",
    steps: ["Make numRows rows and len(s) columns of empty cells.", "Place characters going down, then diagonally up.", "Read all filled cells row by row."],
    trace(s, numRows) {
      const { frames, add } = recorder();
      if (numRows === 1) { add("One row", "With one row the text does not change.", [row("row 0", [...s])]); return { frames, result: s }; }
      const grid = Array.from({ length: numRows }, () => Array(s.length).fill(""));
      let r = 0, c = 0, dir = 1;
      [...s].forEach(ch => {
        grid[r][c] = ch;
        add("Place", `Put "${ch}" in row ${r}, column ${c}.`, grid.map((line, k) => row(`row ${k}`, line.slice(0, c + 1).map(x => x || " "), {}, k === r ? [c] : [])));
        if (r === 0) dir = 1; else if (r === numRows - 1) dir = -1;
        r += dir;
        if (dir === -1) c++;
      });
      return { frames, result: grid.map(line => line.join("")).join("") };
    },
    works: "The grid copies the picture in the problem exactly.",
    improve: "Most grid cells stay empty.", time: "O(numRows × n)", space: "O(numRows × n)",
    code: {
      cpp: R`
class Solution {
public:
    string convert(string s, int numRows) {
        if (numRows == 1) return s;
        vector<string> grid(numRows, string(s.size(), 0));
        int row = 0, col = 0, step = 1;
        for (char c : s) {
            grid[row][col] = c;
            if (row == 0) step = 1; else if (row == numRows - 1) step = -1;
            row += step;
            if (step == -1) col++;              // moving diagonally up
        }
        string answer;
        for (const string& line : grid)
            for (char c : line) if (c) answer += c;
        return answer;
    }
};`,
      python: R`
class Solution:
    def convert(self, s: str, numRows: int) -> str:
        if numRows == 1:
            return s
        grid = [[""] * len(s) for _ in range(numRows)]
        row, col, step = 0, 0, 1
        for c in s:
            grid[row][col] = c
            if row == 0:
                step = 1
            elif row == numRows - 1:
                step = -1
            row += step
            if step == -1:            # moving diagonally up
                col += 1
        return "".join("".join(line) for line in grid)`,
      java: R`
class Solution {
    public String convert(String s, int numRows) {
        if (numRows == 1) return s;
        char[][] grid = new char[numRows][s.length()];
        int row = 0, col = 0, step = 1;
        for (char c : s.toCharArray()) {
            grid[row][col] = c;
            if (row == 0) step = 1; else if (row == numRows - 1) step = -1;
            row += step;
            if (step == -1) col++;              // moving diagonally up
        }
        StringBuilder answer = new StringBuilder();
        for (char[] line : grid)
            for (char c : line) if (c != 0) answer.append(c);
        return answer.toString();
    }
}`,
      javascript: R`
var convert = function(s, numRows) {
    if (numRows === 1) return s;
    const grid = Array.from({ length: numRows }, () => new Array(s.length).fill(""));
    let row = 0, col = 0, step = 1;
    for (const c of s) {
        grid[row][col] = c;
        if (row === 0) step = 1; else if (row === numRows - 1) step = -1;
        row += step;
        if (step === -1) col++;                 // moving diagonally up
    }
    return grid.map(line => line.join("")).join("");
};`,
    },
  },
  optimized: {
    idea: "Keep one string per row and append each character to the current row.",
    steps: ["If numRows is 1, return s.", "Append the character to the current row.", "Flip direction at the first and last row.", "Join the rows."],
    trace(s, numRows) {
      const { frames, add } = recorder();
      if (numRows === 1) { add("One row", "With one row the text does not change.", [row("row 0", [...s])]); return { frames, result: s }; }
      const rows = Array.from({ length: numRows }, () => "");
      let r = 0, dir = 1;
      [...s].forEach((ch, i) => {
        rows[r] += ch;
        add("Append", `"${ch}" joins row ${r}.`, [row("s", [...s], { i }, [i]), ...rows.map((line, k) => row(`row ${k}`, [...line], {}, k === r ? [line.length - 1] : []))]);
        if (r === 0) dir = 1; else if (r === numRows - 1) dir = -1;
        r += dir;
      });
      return { frames, result: rows.join("") };
    },
    works: "The row strings keep exactly the information the output needs.",
    correct: "Characters are visited in text order and sent to the same row as in the drawing, so each row is in the right order.",
    time: "O(n + numRows)", space: "O(n + numRows)",
    code: {
      cpp: R`
class Solution {
public:
    string convert(string s, int numRows) {
        if (numRows == 1) return s;
        vector<string> rows(numRows);
        int row = 0, step = 1;
        for (char c : s) {
            rows[row] += c;
            if (row == 0) step = 1;                     // turn downwards
            else if (row == numRows - 1) step = -1;     // turn upwards
            row += step;
        }
        string answer;
        for (const string& line : rows) answer += line;
        return answer;
    }
};`,
      python: R`
class Solution:
    def convert(self, s: str, numRows: int) -> str:
        if numRows == 1:
            return s
        rows = [""] * numRows
        row, step = 0, 1
        for c in s:
            rows[row] += c
            if row == 0:                  # turn downwards
                step = 1
            elif row == numRows - 1:      # turn upwards
                step = -1
            row += step
        return "".join(rows)`,
      java: R`
class Solution {
    public String convert(String s, int numRows) {
        if (numRows == 1) return s;
        StringBuilder[] rows = new StringBuilder[numRows];
        for (int i = 0; i < numRows; i++) rows[i] = new StringBuilder();
        int row = 0, step = 1;
        for (char c : s.toCharArray()) {
            rows[row].append(c);
            if (row == 0) step = 1;                     // turn downwards
            else if (row == numRows - 1) step = -1;     // turn upwards
            row += step;
        }
        StringBuilder answer = new StringBuilder();
        for (StringBuilder line : rows) answer.append(line);
        return answer.toString();
    }
}`,
      javascript: R`
var convert = function(s, numRows) {
    if (numRows === 1) return s;
    const rows = new Array(numRows).fill("");
    let row = 0, step = 1;
    for (const c of s) {
        rows[row] += c;
        if (row === 0) step = 1;                        // turn downwards
        else if (row === numRows - 1) step = -1;        // turn upwards
        row += step;
    }
    return rows.join("");
};`,
    },
  },
  edges: ["numRows = 1.", "numRows at least the text length: unchanged.", "Two rows: alternate characters."],
  mistakes: ["Not handling one row, which breaks the direction logic.", "Building columns you never need.", "Flipping direction one step late."],
  takeaway: "One string per row, bounce the row index.",
  interview: "“I simulate only the row index, appending each character to its row and reversing direction at the edges, then join the rows.”",
  practice: "Can you compute each row's indexes with the cycle length 2 × numRows − 2?",
  edgeArgs: [["A", 1], ["AB", 1], ["ABC", 5]],
  random: rand => [word(rand, "ABCDE", 1, 12), rand(1, 5)],
},
// ───────────────────────── 28 First Occurrence
{
  id: 28, pattern: "String matching (KMP)", related: [14, 3],
  name: "strStr", params: [["haystack", "string"], ["needle", "string"]], returns: "int",
  problem: "Return the first index where needle appears inside haystack, or -1 if it never does.",
  examples: [
    { args: ["sadbutsad", "sad"], expected: 0, note: "“sad” appears at 0 and 6; return the first." },
    { args: ["leetcode", "leeto"], expected: -1, note: "No position matches all five letters." },
  ],
  constraints: ["Both lengths are from 1 to 10,000.", "Lowercase English letters only.", "Trying every start can reach about 25 million comparisons; KMP avoids the repeats."],
  hints: ["Try each start position.", "After a mismatch, did the matched letters teach us anything?", "Find the longest beginning of needle that is also an ending of the matched part."],
  question: "After a partial match fails, must we start over?",
  observation: "The letters already matched are known. If their ending is also a beginning of needle, we can continue from there.",
  brute: {
    idea: "Try every start in haystack and compare letter by letter.",
    steps: ["For each start, compare needle with haystack.", "Stop at the first mismatch.", "If all letters match, return the start."],
    trace(haystack, needle) {
      const { frames, add } = recorder();
      for (let i = 0; i + needle.length <= haystack.length; i++) {
        let j = 0;
        while (j < needle.length && haystack[i + j] === needle[j]) j++;
        const found = j === needle.length;
        add(found ? "Found" : "Mismatch", found ? `All letters match from index ${i}.` : `Start ${i}: ${j} letters matched, then "${haystack[i + j]}" ≠ "${needle[j]}".`, [row("haystack", [...haystack], { start: i }, Array.from({ length: j }, (_, k) => i + k)), row("needle", [...needle], {}, Array.from({ length: j }, (_, k) => k))]);
        if (found) return { frames, result: i };
      }
      add("Done", "No start works, so return -1.", [row("haystack", [...haystack])]);
      return { frames, result: -1 };
    },
    works: "Every possible start is checked in order, so the first success is the answer.",
    improve: "After a mismatch it forgets everything it learned.", time: "O(n × m)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int strStr(string haystack, string needle) {
        int n = haystack.size(), m = needle.size();
        for (int i = 0; i + m <= n; i++) {
            int j = 0;
            while (j < m && haystack[i + j] == needle[j]) j++;
            if (j == m) return i;           // first full match
        }
        return -1;
    }
};`,
      python: R`
class Solution:
    def strStr(self, haystack: str, needle: str) -> int:
        n, m = len(haystack), len(needle)
        for i in range(n - m + 1):
            j = 0
            while j < m and haystack[i + j] == needle[j]:
                j += 1
            if j == m:                # first full match
                return i
        return -1`,
      java: R`
class Solution {
    public int strStr(String haystack, String needle) {
        int n = haystack.length(), m = needle.length();
        for (int i = 0; i + m <= n; i++) {
            int j = 0;
            while (j < m && haystack.charAt(i + j) == needle.charAt(j)) j++;
            if (j == m) return i;           // first full match
        }
        return -1;
    }
}`,
      javascript: R`
var strStr = function(haystack, needle) {
    for (let i = 0; i + needle.length <= haystack.length; i++) {
        let j = 0;
        while (j < needle.length && haystack[i + j] === needle[j]) j++;
        if (j === needle.length) return i;      // first full match
    }
    return -1;
};`,
    },
  },
  optimized: {
    idea: "KMP. Build a table telling, for each prefix of needle, the longest beginning that is also its ending. Use it to avoid moving back in haystack.",
    steps: ["Build lps (longest prefix that is also suffix) for needle.", "Scan haystack once with j = letters matched.", "On a mismatch set j = lps[j − 1].", "When j equals the needle length, return the start."],
    trace(haystack, needle) {
      const { frames, add } = recorder();
      const m = needle.length, lps = Array(m).fill(0);
      for (let i = 1, k = 0; i < m; i++) {
        while (k > 0 && needle[i] !== needle[k]) k = lps[k - 1];
        if (needle[i] === needle[k]) k++;
        lps[i] = k;
        add("Build table", `For "${needle.slice(0, i + 1)}" the longest beginning that is also its ending has length ${k}.`, [row("needle", [...needle], { i }, [i]), row("lps", lps, { i }, [i])]);
      }
      let j = 0;
      for (let i = 0; i < haystack.length; i++) {
        while (j > 0 && haystack[i] !== needle[j]) { j = lps[j - 1]; add("Fall back", `Mismatch at haystack index ${i}. Keep ${j} matched letters; do not move back in haystack.`, [row("haystack", [...haystack], { i }, [i]), row("needle", [...needle], { j }, [j])]); }
        const same = haystack[i] === needle[j];
        if (same) j++;
        add(same ? "Match" : "No match", same ? `"${haystack[i]}" matches. ${j} letters matched.` : `"${haystack[i]}" does not start needle. Move on.`, [row("haystack", [...haystack], { i }, [i]), row("needle", [...needle], j < m ? { j } : {}, Array.from({ length: j }, (_, k) => k))]);
        if (j === m) return { frames, result: i - m + 1 };
      }
      add("Done", "Haystack is finished without a full match: -1.", [row("haystack", [...haystack])]);
      return { frames, result: -1 };
    },
    works: "lps is computed by matching needle against itself. The haystack pointer only moves forward.",
    correct: "lps[j−1] is the longest part of the current match that can still begin a match, so no possible start is skipped.",
    time: "O(n + m)", space: "O(m)",
    code: {
      cpp: R`
class Solution {
public:
    int strStr(string haystack, string needle) {
        int m = needle.size();
        vector<int> lps(m, 0);                       // prefix that is also suffix
        for (int i = 1, k = 0; i < m; i++) {
            while (k > 0 && needle[i] != needle[k]) k = lps[k - 1];
            if (needle[i] == needle[k]) k++;
            lps[i] = k;
        }
        for (int i = 0, j = 0; i < haystack.size(); i++) {
            while (j > 0 && haystack[i] != needle[j]) j = lps[j - 1];   // reuse work
            if (haystack[i] == needle[j]) j++;
            if (j == m) return i - m + 1;
        }
        return -1;
    }
};`,
      python: R`
class Solution:
    def strStr(self, haystack: str, needle: str) -> int:
        m = len(needle)
        lps = [0] * m                     # prefix that is also suffix
        k = 0
        for i in range(1, m):
            while k > 0 and needle[i] != needle[k]:
                k = lps[k - 1]
            if needle[i] == needle[k]:
                k += 1
            lps[i] = k
        j = 0
        for i, c in enumerate(haystack):
            while j > 0 and c != needle[j]:   # reuse work
                j = lps[j - 1]
            if c == needle[j]:
                j += 1
            if j == m:
                return i - m + 1
        return -1`,
      java: R`
class Solution {
    public int strStr(String haystack, String needle) {
        int m = needle.length();
        int[] lps = new int[m];                      // prefix that is also suffix
        for (int i = 1, k = 0; i < m; i++) {
            while (k > 0 && needle.charAt(i) != needle.charAt(k)) k = lps[k - 1];
            if (needle.charAt(i) == needle.charAt(k)) k++;
            lps[i] = k;
        }
        for (int i = 0, j = 0; i < haystack.length(); i++) {
            while (j > 0 && haystack.charAt(i) != needle.charAt(j)) j = lps[j - 1];  // reuse work
            if (haystack.charAt(i) == needle.charAt(j)) j++;
            if (j == m) return i - m + 1;
        }
        return -1;
    }
}`,
      javascript: R`
var strStr = function(haystack, needle) {
    const m = needle.length;
    const lps = new Array(m).fill(0);               // prefix that is also suffix
    for (let i = 1, k = 0; i < m; i++) {
        while (k > 0 && needle[i] !== needle[k]) k = lps[k - 1];
        if (needle[i] === needle[k]) k++;
        lps[i] = k;
    }
    for (let i = 0, j = 0; i < haystack.length; i++) {
        while (j > 0 && haystack[i] !== needle[j]) j = lps[j - 1];   // reuse work
        if (haystack[i] === needle[j]) j++;
        if (j === m) return i - m + 1;
    }
    return -1;
};`,
    },
  },
  alternative: "Built-in functions such as find or indexOf are fine in real projects, but interviewers usually want you to show the matching yourself.",
  edges: ["Needle longer than haystack: -1.", "Needle equals haystack: 0.", "Repeated letters such as aaaab."],
  mistakes: ["Looping to n instead of n − m in brute force.", "Resetting j to 0 after every mismatch in KMP.", "Returning the end index instead of the start."],
  takeaway: "lps tells how much of the match to keep.",
  interview: "“Brute force is O(nm). KMP precomputes the longest proper prefix-suffix so the text pointer never moves back, giving O(n+m).”",
  practice: "Find every occurrence, not only the first.",
  edgeArgs: [["a", "a"], ["a", "aa"], ["aaaaab", "aaab"], ["mississippi", "issip"]],
  random: rand => [word(rand, "ab", 1, 14), word(rand, "ab", 1, 5)],
},
// ───────────────────────── 11 Container With Most Water
{
  id: 11, pattern: "Two pointers", related: [42, 167],
  name: "maxArea", params: [["height", "int[]"]], returns: "int",
  problem: "Each number is a vertical line. Choose two lines to make a container with the floor. It holds (distance between them) × (shorter height). Return the largest amount.",
  examples: [
    { args: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49, note: "Lines of height 8 and 7 are 7 apart: 7 × 7 = 49." },
    { args: [[1, 1]], expected: 1, note: "Width 1 × height 1." },
  ],
  constraints: ["Up to 100,000 lines: all pairs is about 5 billion, too slow.", "Heights up to 10,000. The largest area still fits in a 32-bit integer."],
  hints: ["Start with the widest container.", "Which line limits the amount of water?", "Moving the taller line can never help. Move the shorter one."],
  question: "If we make the container narrower, what must improve?",
  observation: "Width only gets smaller as pointers move inward, so only a taller short side can help.",
  brute: {
    idea: "Try every pair of lines.",
    steps: ["Choose a left line.", "Try every line to its right.", "Keep the largest area."],
    trace(height) {
      const { frames, add } = recorder();
      let best = 0;
      for (let i = 0; i < height.length; i++) for (let j = i + 1; j < height.length; j++) {
        const area = (j - i) * Math.min(height[i], height[j]);
        best = Math.max(best, area);
        add("Try pair", `Width ${j - i} × height ${Math.min(height[i], height[j])} = ${area}.`, [row("height", height, { i, j }, [i, j])], { best });
      }
      return { frames, result: best };
    },
    works: "All pairs are measured, so the maximum cannot be missed.",
    improve: "Most pairs cannot possibly beat the best.", time: "O(n²)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int maxArea(vector<int>& height) {
        int best = 0, n = height.size();
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)         // every pair
                best = max(best, (j - i) * min(height[i], height[j]));
        return best;
    }
};`,
      python: R`
class Solution:
    def maxArea(self, height: List[int]) -> int:
        best = 0
        for i in range(len(height)):
            for j in range(i + 1, len(height)):   # every pair
                best = max(best, (j - i) * min(height[i], height[j]))
        return best`,
      java: R`
class Solution {
    public int maxArea(int[] height) {
        int best = 0, n = height.length;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)         // every pair
                best = Math.max(best, (j - i) * Math.min(height[i], height[j]));
        return best;
    }
}`,
      javascript: R`
var maxArea = function(height) {
    let best = 0;
    for (let i = 0; i < height.length; i++)
        for (let j = i + 1; j < height.length; j++)     // every pair
            best = Math.max(best, (j - i) * Math.min(height[i], height[j]));
    return best;
};`,
    },
  },
  optimized: {
    idea: "Start at both ends and always move the shorter line inward.",
    steps: ["Set left and right at the ends.", "Measure the area.", "Move the pointer with the shorter line.", "Stop when they meet."],
    trace(height) {
      const { frames, add } = recorder();
      let l = 0, r = height.length - 1, best = 0;
      while (l < r) {
        const area = (r - l) * Math.min(height[l], height[r]);
        best = Math.max(best, area);
        const moveLeft = height[l] <= height[r];
        add("Measure", `Area ${area}. The ${moveLeft ? "left" : "right"} line is not taller, so move it.`, [row("height", height, { l, r }, [l, r])], { area, best });
        if (moveLeft) l++; else r--;
      }
      return { frames, result: best };
    },
    works: "Each step throws away one line for good, so there are at most n − 1 steps.",
    correct: "Any other container using the shorter line is narrower and no taller than the current one, so that line can never give a better area.",
    time: "O(n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int maxArea(vector<int>& height) {
        int l = 0, r = height.size() - 1, best = 0;
        while (l < r) {
            best = max(best, (r - l) * min(height[l], height[r]));
            if (height[l] <= height[r]) l++;     // drop the shorter line
            else r--;
        }
        return best;
    }
};`,
      python: R`
class Solution:
    def maxArea(self, height: List[int]) -> int:
        l, r, best = 0, len(height) - 1, 0
        while l < r:
            best = max(best, (r - l) * min(height[l], height[r]))
            if height[l] <= height[r]:     # drop the shorter line
                l += 1
            else:
                r -= 1
        return best`,
      java: R`
class Solution {
    public int maxArea(int[] height) {
        int l = 0, r = height.length - 1, best = 0;
        while (l < r) {
            best = Math.max(best, (r - l) * Math.min(height[l], height[r]));
            if (height[l] <= height[r]) l++;     // drop the shorter line
            else r--;
        }
        return best;
    }
}`,
      javascript: R`
var maxArea = function(height) {
    let l = 0, r = height.length - 1, best = 0;
    while (l < r) {
        best = Math.max(best, (r - l) * Math.min(height[l], height[r]));
        if (height[l] <= height[r]) l++;         // drop the shorter line
        else r--;
    }
    return best;
};`,
    },
  },
  edges: ["Exactly two lines.", "Lines of height 0.", "All heights equal: the two ends win."],
  mistakes: ["Moving the taller pointer.", "Using the taller height for the area.", "Confusing this with Trapping Rain Water, which adds water above every index."],
  takeaway: "Widest first, then drop the shorter side.",
  interview: "“The shorter line limits the area, and every other pair with it is narrower, so I can safely discard it. That gives O(n).”",
  practice: "Compare with problem 42, Trapping Rain Water.",
  edgeArgs: [[[0, 0]], [[4, 3, 2, 1, 4]]],
  random: rand => [many(rand, rand(2, 12), 0, 9)],
},
// ───────────────────────── 3 Longest Substring Without Repeating
{
  id: 3, pattern: "Sliding window", related: [209, 219],
  name: "lengthOfLongestSubstring", params: [["s", "string"]], returns: "int",
  problem: "Find the length of the longest run of neighbouring characters in which no character repeats.",
  examples: [
    { args: ["abcabcbb"], expected: 3, note: "“abc” has length 3." },
    { args: ["pwwkew"], expected: 3, note: "“wke”. Note “pwke” is not allowed because it skips a letter." },
  ],
  constraints: ["Length up to 50,000.", "Letters, digits, symbols and spaces can appear.", "The string can be empty."],
  hints: ["A substring must be continuous.", "Grow a window to the right until a letter repeats.", "Jump the left edge past the earlier copy of that letter."],
  question: "When a repeat appears, how far must the window's start move?",
  observation: "Just past the previous copy of the repeated character. Nothing to the left of that can be extended.",
  brute: {
    idea: "From each start, extend to the right until a character repeats.",
    steps: ["Choose a start.", "Keep a set of seen characters.", "Extend until a repeat.", "Record the longest length."],
    trace(s) {
      const { frames, add } = recorder();
      let best = 0;
      for (let i = 0; i < s.length; i++) {
        const seen = new Set();
        let j = i;
        while (j < s.length && !seen.has(s[j])) seen.add(s[j++]);
        best = Math.max(best, j - i);
        add("From start", `Starting at ${i}, the run "${s.slice(i, j)}" has length ${j - i}.`, [row("s", [...s], { start: i }, Array.from({ length: j - i }, (_, k) => i + k))], { best });
      }
      return { frames: frames.length ? frames : [{ action: "Empty", note: "An empty string has length 0.", rows: [row("s", [])], vars: {} }], result: best };
    },
    works: "Every start is tried, and each run is stretched as far as it can go.",
    improve: "Neighbouring starts re-read almost the same characters.", time: "O(n × k), where k is the number of different characters", space: "O(k)",
    code: {
      cpp: R`
class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        int best = 0, n = s.size();
        for (int i = 0; i < n; i++) {
            set<char> seen;
            int j = i;
            while (j < n && !seen.count(s[j])) seen.insert(s[j++]);  // grow
            best = max(best, j - i);
        }
        return best;
    }
};`,
      python: R`
class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        best = 0
        for i in range(len(s)):
            seen = set()
            j = i
            while j < len(s) and s[j] not in seen:   # grow
                seen.add(s[j])
                j += 1
            best = max(best, j - i)
        return best`,
      java: R`
class Solution {
    public int lengthOfLongestSubstring(String s) {
        int best = 0, n = s.length();
        for (int i = 0; i < n; i++) {
            Set<Character> seen = new HashSet<>();
            int j = i;
            while (j < n && seen.add(s.charAt(j))) j++;   // add() is false on a repeat
            best = Math.max(best, j - i);
        }
        return best;
    }
}`,
      javascript: R`
var lengthOfLongestSubstring = function(s) {
    let best = 0;
    for (let i = 0; i < s.length; i++) {
        const seen = new Set();
        let j = i;
        while (j < s.length && !seen.has(s[j])) seen.add(s[j++]);   // grow
        best = Math.max(best, j - i);
    }
    return best;
};`,
    },
  },
  optimized: {
    idea: "Slide a window. Remember the last index of each character and move the left edge past a repeat.",
    steps: ["left = 0.", "For each right index, look up where this character was last seen.", "If that is inside the window, set left to the position after it.", "Save the new index and update the best length."],
    trace(s) {
      const { frames, add } = recorder();
      const last = new Map();
      let left = 0, best = 0;
      [...s].forEach((c, right) => {
        const repeat = last.has(c) && last.get(c) >= left;
        if (repeat) left = last.get(c) + 1;
        last.set(c, right);
        best = Math.max(best, right - left + 1);
        add(repeat ? "Shrink" : "Grow", repeat ? `"${c}" was already inside the window. Move left to ${left}.` : `"${c}" is new in the window.`, [row("s", [...s], { left, ...(right !== left && { right }) }, Array.from({ length: right - left + 1 }, (_, k) => left + k))], { length: right - left + 1, best });
      });
      return { frames: frames.length ? frames : [{ action: "Empty", note: "An empty string has length 0.", rows: [row("s", [])], vars: {} }], result: best };
    },
    works: "The window never contains a repeated character. left only moves forward.",
    correct: "For each right end, left is the smallest start with no repeat, so the longest valid substring ending there is measured.",
    time: "O(n) on average", space: "O(k)",
    code: {
      cpp: R`
class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        unordered_map<char, int> last;            // character -> last index
        int left = 0, best = 0;
        for (int right = 0; right < s.size(); right++) {
            auto it = last.find(s[right]);
            if (it != last.end() && it->second >= left)
                left = it->second + 1;            // jump past the earlier copy
            last[s[right]] = right;
            best = max(best, right - left + 1);
        }
        return best;
    }
};`,
      python: R`
class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        last = {}                       # character -> last index
        left = best = 0
        for right, c in enumerate(s):
            if c in last and last[c] >= left:
                left = last[c] + 1      # jump past the earlier copy
            last[c] = right
            best = max(best, right - left + 1)
        return best`,
      java: R`
class Solution {
    public int lengthOfLongestSubstring(String s) {
        Map<Character, Integer> last = new HashMap<>();   // character -> last index
        int left = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            if (last.containsKey(c) && last.get(c) >= left)
                left = last.get(c) + 1;                    // jump past the earlier copy
            last.put(c, right);
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}`,
      javascript: R`
var lengthOfLongestSubstring = function(s) {
    const last = new Map();                  // character -> last index
    let left = 0, best = 0;
    for (let right = 0; right < s.length; right++) {
        const c = s[right];
        if (last.has(c) && last.get(c) >= left)
            left = last.get(c) + 1;          // jump past the earlier copy
        last.set(c, right);
        best = Math.max(best, right - left + 1);
    }
    return best;
};`,
    },
  },
  edges: ["Empty string: 0.", "All characters the same: 1.", "All different: the whole length.", "“abba”: left must never move backwards."],
  mistakes: ["Moving left backwards to an old copy outside the window.", "Counting a subsequence instead of a substring.", "Forgetting the +1 in the window length."],
  takeaway: "Sliding window + last seen index.",
  interview: "“I keep a window with unique characters and a map of last positions, so the left edge jumps past a repeat. One pass.”",
  practice: "Return the substring itself, not just its length.",
  edgeArgs: [[""], [" "], ["abba"], ["bbbbb"]],
  random: rand => [word(rand, "abc d", 0, 12)],
},
];
