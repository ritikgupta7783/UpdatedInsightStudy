import { row, recorder } from "./frames.js";

const R = String.raw;

export default [
{
  id: 392, pattern: "Two pointers, same direction", related: [125, 28, 14],
  name: "isSubsequence", params: [["s", "string"], ["t", "string"]], returns: "bool",
  intro: {
    learn: "What a subsequence is, and how two pointers moving the same way can answer it in one pass.",
    prerequisites: "Loops and string indexing. No dynamic programming is needed for the main solution.",
    time: "About 15 to 20 minutes on a first try. This is a guide, not a target.",
  },
  problem: "You get two strings, s and t. Can you make s by deleting zero or more characters from t, without changing the order of the characters that remain?",
  understand: [
    ["What is given?", "s, the text we want to find, and t, the text we search in."],
    ["What must we find?", "true or false."],
    ["What does the output mean?", "true means every character of s appears in t in the same order, possibly with other characters in between."],
    ["Subsequence or substring?", "A substring must be continuous. A subsequence may skip characters. \"ace\" is a subsequence of \"abcde\" but not a substring."],
  ],
  examples: [
    { args: ["abc", "ahbgdc"], expected: true, note: "a, then b, then c appear in that order." },
    { args: ["axc", "ahbgdc"], expected: false, note: "There is no x in t." },
  ],
  constraints: [
    "s has 0 to 100 characters and t has 0 to 10,000: either string may be empty.",
    "Only lowercase English letters, so a table of 26 entries per position is possible for the follow-up.",
  ],
  hints: [
    "Find the first character of s somewhere in t. Where may the second one be?",
    "After matching a character, you never need to look at earlier positions of t again.",
    "Keep one index for s and one for t. The index for t always moves. When does the index for s move?",
  ],
  question: "When a character of t equals the one I am looking for, is it safe to take it at once?",
  observation: "Yes. Taking the earliest match leaves the most text for the remaining characters.",
  engineer: [
    "What should the answer be when s is empty?",
    "What if s is longer than t?",
    "Does the order of characters matter, or only their counts?",
    "Would the method change if I had a billion different s to check against one t?",
  ],
  brute: {
    idea: "Use the general longest common subsequence table: find the longest sequence found in both strings, and check that it is as long as s.",
    structures: "A table with one row per character of s and one column per character of t.",
    steps: ["Make a table of zeros with (length of s + 1) rows and (length of t + 1) columns.", "If the two characters match, take the diagonal value plus 1.", "Otherwise take the larger of the value above and the value to the left.", "Check whether the last cell equals the length of s."],
    trace(s, t) {
      const { frames, add } = recorder();
      let prev = Array(t.length + 1).fill(0);
      add("Start", "With no characters of s, the common length is 0.", [row("t", ["-", ...t]), row("table row", prev)]);
      for (let i = 1; i <= s.length; i++) {
        const cur = [0];
        for (let j = 1; j <= t.length; j++) cur[j] = s[i - 1] === t[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]);
        add(`Row for "${s[i - 1]}"`, `Using the first ${i} characters of s, the longest common subsequence is ${cur[t.length]}.`, [row("t", ["-", ...t]), row("table row", cur, {}, [t.length])], { i });
        prev = cur;
      }
      return { frames, result: prev[t.length] === s.length };
    },
    works: "Each cell answers the question for a shorter pair of strings, so larger answers are built from smaller ones.",
    improve: "It computes much more than asked. We only need to know whether all of s fits, not the best partial match for every pair.",
    time: "O(m × n), where m is the length of s and n of t", space: "O(m × n)",
    code: {
      cpp: R`
class Solution {
public:
    bool isSubsequence(string s, string t) {
        int m = s.size(), n = t.size();
        vector<vector<int>> best(m + 1, vector<int>(n + 1, 0));
        for (int i = 1; i <= m; i++)
            for (int j = 1; j <= n; j++)
                best[i][j] = s[i - 1] == t[j - 1] ? best[i - 1][j - 1] + 1          // match
                                                  : max(best[i - 1][j], best[i][j - 1]);
        return best[m][n] == m;
    }
};`,
      python: R`
class Solution:
    def isSubsequence(self, s: str, t: str) -> bool:
        m, n = len(s), len(t)
        best = [[0] * (n + 1) for _ in range(m + 1)]
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if s[i - 1] == t[j - 1]:                 # match
                    best[i][j] = best[i - 1][j - 1] + 1
                else:
                    best[i][j] = max(best[i - 1][j], best[i][j - 1])
        return best[m][n] == m`,
      java: R`
class Solution {
    public boolean isSubsequence(String s, String t) {
        int m = s.length(), n = t.length();
        int[][] best = new int[m + 1][n + 1];
        for (int i = 1; i <= m; i++)
            for (int j = 1; j <= n; j++)
                best[i][j] = s.charAt(i - 1) == t.charAt(j - 1)
                        ? best[i - 1][j - 1] + 1                        // match
                        : Math.max(best[i - 1][j], best[i][j - 1]);
        return best[m][n] == m;
    }
}`,
      javascript: R`
var isSubsequence = function(s, t) {
    const m = s.length, n = t.length;
    const best = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++)
        for (let j = 1; j <= n; j++)
            best[i][j] = s[i - 1] === t[j - 1]
                ? best[i - 1][j - 1] + 1                     // match
                : Math.max(best[i - 1][j], best[i][j - 1]);
    return best[m][n] === m;
};`,
    },
  },
  optimize: [
    "Bottleneck: the table compares every character of s with every character of t.",
    "Observation: once the earliest match for one character is found, earlier parts of t are useless.",
    "So we only need to remember how many characters of s are matched so far: one integer.",
  ],
  optimized: {
    idea: "Walk through t once. Each time the current character equals the next one needed from s, move forward in s.",
    structures: "None. Two integer positions.",
    steps: ["Set i = 0 for s and j = 0 for t.", "While both have characters left: if s[i] equals t[j], increase i.", "Always increase j.", "Return whether i reached the end of s."],
    trace(s, t) {
      const { frames, add } = recorder();
      let i = 0;
      const rows = j => [row("s", [...s], i < s.length ? { i } : {}, i < s.length ? [i] : []), row("t", [...t], { j }, [j])];
      for (let j = 0; j < t.length && i < s.length; j++) {
        const same = s[i] === t[j];
        add(same ? "Match" : "Skip", same ? `"${t[j]}" is the character we need. Look for the next one.` : `"${t[j]}" is not "${s[i]}". Move on in t.`, rows(j), { matched: i + (same ? 1 : 0) });
        if (same) i++;
      }
      add(i === s.length ? "All found" : "Not found", i === s.length ? "Every character of s was matched in order." : `t ended while "${s[i]}" was still needed.`, [row("s", [...s], {}, Array.from({ length: i }, (_, k) => k)), row("t", [...t])], { matched: i });
      return { frames, result: i === s.length };
    },
    works: "j visits each character of t once. i only advances on a useful match.",
    correct: "Suppose some valid matching uses a later copy of a character. Replacing it with the earliest possible copy keeps the order and leaves at least as much of t afterwards. So greedy matching fails only when no matching exists.",
    time: "O(n), where n is the length of t", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    bool isSubsequence(string s, string t) {
        int i = 0;                                       // next character of s
        for (int j = 0; j < t.size() && i < s.size(); j++)
            if (s[i] == t[j]) i++;                       // earliest match
        return i == s.size();
    }
};`,
      python: R`
class Solution:
    def isSubsequence(self, s: str, t: str) -> bool:
        i = 0                                 # next character of s
        for c in t:
            if i < len(s) and s[i] == c:      # earliest match
                i += 1
        return i == len(s)`,
      java: R`
class Solution {
    public boolean isSubsequence(String s, String t) {
        int i = 0;                                       // next character of s
        for (int j = 0; j < t.length() && i < s.length(); j++)
            if (s.charAt(i) == t.charAt(j)) i++;         // earliest match
        return i == s.length();
    }
}`,
      javascript: R`
var isSubsequence = function(s, t) {
    let i = 0;                                           // next character of s
    for (let j = 0; j < t.length && i < s.length; j++)
        if (s[i] === t[j]) i++;                          // earliest match
    return i === s.length;
};`,
    },
  },
  dryTable: {
    caption: "s = \"abc\", t = \"ahbgdc\".",
    head: ["t index", "Character", "Needed", "Match?", "Matched so far"],
    rows: [["0", "a", "a", "yes", "a"], ["1", "h", "b", "no", "a"], ["2", "b", "b", "yes", "ab"], ["3", "g", "c", "no", "ab"], ["4", "d", "c", "no", "ab"], ["5", "c", "c", "yes", "abc"]],
  },
  alternative: "For many queries against the same t, record the positions of each letter in t once. For each character of s, binary search for its first position after the previous match. Each query then costs O(m log n) instead of O(n).",
  complexity: [
    "One pass over t: at most n steps, each doing one comparison.",
    "Only the index i is stored, so extra space does not grow with the input.",
  ],
  edges: ["Empty s.", "Empty t.", "s longer than t.", "Repeated letters."],
  tests: [
    ["Empty s", ["", "abc"], true],
    ["Both empty", ["", ""], true],
    ["Empty t", ["a", ""], false],
    ["s longer than t", ["abcd", "abc"], false],
    ["Wrong order", ["ba", "ab"], false],
    ["Needs two copies", ["aa", "a"], false],
  ],
  mistakes: [
    "Returning false for an empty s. It needs no characters, so it is always a subsequence.",
    "Reading s[i] after every character is already matched. This happens without an i < length check and causes an index error.",
    "Comparing letter counts. \"ba\" has the same letters as \"ab\" but the order is wrong.",
    "Moving j only when there is a match. Then the loop never ends on the first mismatch.",
    "Treating it like a substring search and restarting s after a mismatch. A subsequence keeps its progress.",
  ],
  takeaway: "Walk t once; advance in s only on a match.",
  interview: "“I keep a pointer into s and scan t. Whenever the characters match, I advance the pointer. Taking the earliest match is safe because it leaves the most text for the rest. O(n) time, O(1) space.”",
  interviewer: {
    testing: "Knowing the difference between subsequence and substring, justifying a greedy choice, and handling empty strings.",
    followUps: [
      "With billions of different s and one fixed t, what would you precompute?",
      "What if t arrives as a stream too large to store? (The two-pointer method still works.)",
      "How would you count in how many ways s appears as a subsequence? (That needs dynamic programming.)",
    ],
  },
  patternGuide: {
    clues: ["Order matters but gaps are allowed.", "You match one sequence against another.", "An earlier match is never worse than a later one."],
    when: "Both sequences can be read left to right without going back.",
    whenNot: "When you need the longest partial match or the number of ways. Greedy matching cannot answer those; use dynamic programming.",
  },
  practice: "For the other two-pointer direction, revisit Valid Palindrome below.",
  revision: [
    ["Core idea", "Match the characters of s greedily while scanning t."],
    ["Pattern", "Two pointers in the same direction."],
    ["Key observation", "The earliest match is always safe."],
    ["Complexity", "O(n) time, O(1) space."],
    ["In interviews", "State that a subsequence may skip characters, then handle empty s."],
  ],
  edgeArgs: [["", "abc"], ["", ""], ["a", ""], ["abcd", "abc"], ["ba", "ab"], ["aa", "a"]],
  random: rand => { const word = n => Array.from({ length: n }, () => "abc"[rand(0, 2)]).join(""); return [word(rand(0, 4)), word(rand(0, 10))]; },
},
];
