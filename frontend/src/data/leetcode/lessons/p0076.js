import { row, recorder } from "./frames.js";

const R = String.raw;
const word = (rand, min, max) => Array.from({ length: rand(min, max) }, () => "abA"[rand(0, 2)]).join("");

export default [
{
  id: 76, pattern: "Shrinkable window with a missing count", related: [3, 30, 209],
  name: "minWindow", params: [["s", "string"], ["t", "string"]], returns: "string",
  intro: {
    learn: "How to know in constant time whether a window contains everything it needs.",
    prerequisites: "Hash maps or count arrays, and the shrinking window from question 209.",
    time: "About 45 minutes on a first try. This is a Hard problem; struggling with it is normal.",
  },
  problem: "Find the shortest substring of s that contains every character of t, including repeats. Return the empty string if there is none.",
  understand: [
    ["What is given?", "Two strings of English letters, s and t."],
    ["What must we find?", "The shortest continuous part of s that covers t."],
    ["What does “covers” mean?", "Each character appears at least as often as in t. Order does not matter, and extra characters are allowed."],
    ["Do capitals matter?", "Yes. \"a\" and \"A\" are different."],
    ["What if several windows are shortest?", "LeetCode states its test cases have a unique answer. The code here keeps the first one found."],
  ],
  examples: [
    { args: ["ADOBECODEBANC", "ABC"], expected: "BANC", note: "\"BANC\" contains A, B and C." },
    { args: ["a", "a"], expected: "a", note: "The whole string." },
    { args: ["a", "aa"], expected: "", note: "t needs two a's; s has one." },
  ],
  constraints: [
    "Both strings have up to 100,000 characters, so examining every substring is impossible in time.",
    "Only English letters, so an array of 128 counters covers every character.",
    "The follow-up asks for O(m + n), where m and n are the lengths of s and t.",
  ],
  hints: [
    "Extend a window to the right until it covers t. Is it the shortest window ending there?",
    "Shrink from the left while it still covers t.",
    "Do not compare two count tables at every step. Keep one number: how many characters are still missing.",
  ],
  question: "How can one character change whether the window is complete, and how would you notice?",
  observation: "Keep need[c] = copies still wanted. Adding a wanted character lowers the missing total; surplus copies make need[c] negative and change nothing.",
  engineer: [
    "What is the smallest piece of information that says “this window is valid”?",
    "What does a negative count mean?",
    "When I remove a character on the left, how do I know whether the window just broke?",
    "What do I return if the window never becomes valid?",
  ],
  brute: {
    idea: "From each start, extend until the window covers t, and keep the shortest.",
    structures: "A fresh table of needed counts for each start.",
    steps: ["For each start, copy the counts of t.", "Read characters to the right, ticking off the ones still needed.", "When nothing is missing, compare the length and move to the next start."],
    trace(s, t) {
      const { frames, add } = recorder();
      let best = "";
      for (let i = 0; i < s.length; i++) {
        const need = {};
        for (const c of t) need[c] = (need[c] || 0) + 1;
        let missing = t.length, j = i;
        while (j < s.length && missing > 0) { if (need[s[j]] > 0) { need[s[j]]--; missing--; } j++; }
        const ok = missing === 0;
        if (ok && (best === "" || j - i < best.length)) best = s.slice(i, j);
        add(ok ? "Covers t" : "Incomplete", ok ? `From ${i}, the shortest cover is "${s.slice(i, j)}".` : `From ${i}, the end of s is reached with ${missing} missing.`, [row("s", [...s], { start: i }, Array.from({ length: j - i }, (_, k) => i + k))], { best: best || "none" });
      }
      return { frames, result: best };
    },
    works: "For every start it finds the shortest end, so the overall shortest is among them.",
    improve: "Moving the start by one throws away everything learned about the window.",
    time: "O(m² + m × n) in the worst case", space: "O(k), for k different characters",
    code: {
      cpp: R`
class Solution {
public:
    string minWindow(string s, string t) {
        string best = "";
        for (int i = 0; i < s.size(); i++) {
            int need[128] = {0};
            for (char c : t) need[c]++;
            int missing = t.size(), j = i;
            while (j < s.size() && missing > 0) {
                if (need[s[j]] > 0) { need[s[j]]--; missing--; }
                j++;
            }
            if (missing == 0 && (best.empty() || j - i < best.size()))
                best = s.substr(i, j - i);               // substr takes a length
        }
        return best;
    }
};`,
      python: R`
class Solution:
    def minWindow(self, s: str, t: str) -> str:
        best = ""
        for i in range(len(s)):
            need = {}
            for c in t:
                need[c] = need.get(c, 0) + 1
            missing, j = len(t), i
            while j < len(s) and missing > 0:
                if need.get(s[j], 0) > 0:
                    need[s[j]] -= 1
                    missing -= 1
                j += 1
            if missing == 0 and (best == "" or j - i < len(best)):
                best = s[i:j]
        return best`,
      java: R`
class Solution {
    public String minWindow(String s, String t) {
        String best = "";
        for (int i = 0; i < s.length(); i++) {
            int[] need = new int[128];
            for (char c : t.toCharArray()) need[c]++;
            int missing = t.length(), j = i;
            while (j < s.length() && missing > 0) {
                if (need[s.charAt(j)] > 0) { need[s.charAt(j)]--; missing--; }
                j++;
            }
            if (missing == 0 && (best.isEmpty() || j - i < best.length()))
                best = s.substring(i, j);
        }
        return best;
    }
}`,
      javascript: R`
var minWindow = function(s, t) {
    let best = "";
    for (let i = 0; i < s.length; i++) {
        const need = {};
        for (const c of t) need[c] = (need[c] || 0) + 1;
        let missing = t.length, j = i;
        while (j < s.length && missing > 0) {
            if (need[s[j]] > 0) { need[s[j]]--; missing--; }
            j++;
        }
        if (missing === 0 && (best === "" || j - i < best.length)) best = s.slice(i, j);
    }
    return best;
};`,
    },
  },
  optimize: [
    "Bottleneck: each start rebuilds the counts and rescans the same characters.",
    "Observation: once a window covers t, the next useful change is to drop characters from its left.",
    "If dropping one makes the window incomplete, only extending to the right can repair it. So neither edge ever moves back.",
  ],
  optimized: {
    idea: "Grow until nothing is missing, then shrink while recording, until something is missing again.",
    structures: "One table of counts still needed (negative means surplus) and one integer, missing.",
    steps: ["Count the characters of t; set missing to the length of t.", "Add s[right]: if need was positive, lower missing. Lower need.", "While missing is 0, record the window if it is the shortest so far.", "Remove s[left]: raise need. If it becomes positive, raise missing. Move left."],
    trace(s, t) {
      const { frames, add } = recorder();
      const need = {};
      for (const c of t) need[c] = (need[c] || 0) + 1;
      let missing = t.length, left = 0, start = 0, length = 0;
      for (let right = 0; right < s.length; right++) {
        const c = s[right];
        if (need[c] > 0) missing--;
        need[c] = (need[c] || 0) - 1;
        const show = () => [row("s", [...s], left <= right ? { left, right } : { right }, Array.from({ length: Math.max(0, right - left + 1) }, (_, k) => left + k))];
        add(missing === 0 ? "Covers t" : "Grow", missing === 0 ? `Adding "${c}" completes the window.` : `Added "${c}". Still missing ${missing}.`, show(), { missing, best: s.slice(start, start + length) || "none" });
        while (missing === 0) {
          if (length === 0 || right - left + 1 < length) { start = left; length = right - left + 1; }
          const d = s[left];
          need[d]++;
          if (need[d] > 0) missing++;
          left++;
          add("Shrink", missing ? `Removed "${d}", which was required. The window is now incomplete.` : `Removed "${d}", a surplus. The window still covers t.`, show(), { missing, best: s.slice(start, start + length) });
        }
      }
      return { frames, result: s.slice(start, start + length) };
    },
    works: "left and right each cross s once.",
    correct: "For each right end, shrinking reaches the latest start that still covers t. A start dropped earlier already had a cover with a smaller right end, so pairing it with a later end could only be longer.",
    time: "O(m + n)", space: "O(k)",
    code: {
      cpp: R`
class Solution {
public:
    string minWindow(string s, string t) {
        int need[128] = {0};
        for (char c : t) need[c]++;
        int missing = t.size(), left = 0, start = 0, length = 0;
        for (int right = 0; right < s.size(); right++) {
            if (need[s[right]]-- > 0) missing--;          // a wanted copy arrived
            while (missing == 0) {
                if (length == 0 || right - left + 1 < length) {
                    start = left;
                    length = right - left + 1;
                }
                if (++need[s[left++]] > 0) missing++;     // a wanted copy left
            }
        }
        return s.substr(start, length);                   // "" when length is 0
    }
};`,
      python: R`
class Solution:
    def minWindow(self, s: str, t: str) -> str:
        need = {}
        for c in t:
            need[c] = need.get(c, 0) + 1
        missing, left, start, length = len(t), 0, 0, 0
        for right, c in enumerate(s):
            if need.get(c, 0) > 0:               # a wanted copy arrived
                missing -= 1
            need[c] = need.get(c, 0) - 1
            while missing == 0:
                if length == 0 or right - left + 1 < length:
                    start, length = left, right - left + 1
                need[s[left]] += 1
                if need[s[left]] > 0:            # a wanted copy left
                    missing += 1
                left += 1
        return s[start:start + length]`,
      java: R`
class Solution {
    public String minWindow(String s, String t) {
        int[] need = new int[128];
        for (char c : t.toCharArray()) need[c]++;
        int missing = t.length(), left = 0, start = 0, length = 0;
        for (int right = 0; right < s.length(); right++) {
            if (need[s.charAt(right)]-- > 0) missing--;          // a wanted copy arrived
            while (missing == 0) {
                if (length == 0 || right - left + 1 < length) {
                    start = left;
                    length = right - left + 1;
                }
                if (++need[s.charAt(left++)] > 0) missing++;     // a wanted copy left
            }
        }
        return s.substring(start, start + length);
    }
}`,
      javascript: R`
var minWindow = function(s, t) {
    const need = {};
    for (const c of t) need[c] = (need[c] || 0) + 1;
    let missing = t.length, left = 0, start = 0, length = 0;
    for (let right = 0; right < s.length; right++) {
        const c = s[right];
        if (need[c] > 0) missing--;                      // a wanted copy arrived
        need[c] = (need[c] || 0) - 1;
        while (missing === 0) {
            if (length === 0 || right - left + 1 < length) {
                start = left;
                length = right - left + 1;
            }
            if (++need[s[left++]] > 0) missing++;        // a wanted copy left
        }
    }
    return s.slice(start, start + length);
};`,
    },
  },
  dryTable: {
    caption: "s = \"ADOBECODEBANC\", t = \"ABC\": the three moments when the window becomes complete.",
    head: ["right", "Window when complete", "After shrinking", "Best"],
    rows: [["5 (C)", "ADOBEC", "ADOBEC (the A at the left is required)", "ADOBEC"], ["10 (A)", "DOBECODEBA", "CODEBA (same length, not recorded)", "ADOBEC"], ["12 (C)", "ODEBANC", "BANC", "BANC"]],
  },
  complexity: [
    "Counting t costs n steps. right moves m times and left at most m times.",
    "The count table has one entry per possible character, so its size does not depend on the input lengths.",
  ],
  edges: ["t longer than s.", "t has repeated characters.", "No window exists.", "The answer is the whole of s."],
  tests: [
    ["t longer than s", ["ab", "abc"], ""],
    ["Repeated need", ["aabbaaa", "aaa"], "aaa"],
    ["Capital is different", ["a", "A"], ""],
    ["Shrink twice", ["aab", "ab"], "ab"],
    ["Surplus is not progress", ["aa", "ab"], ""],
    ["Whole string", ["abc", "cba"], "abc"],
  ],
  mistakes: [
    "Checking only which letters are present, not how many. For s = \"a\", t = \"aa\" that returns \"a\" instead of \"\".",
    "Lowering missing for every character that is in t, even a surplus one. For s = \"aa\", t = \"ab\" that reports a window although there is no b.",
    "Shrinking with if instead of while. For s = \"aab\", t = \"ab\" you return \"aab\" instead of \"ab\".",
    "Mixing up substring functions. C++ substr(start, length) takes a length; Java substring(start, end) takes an end index.",
  ],
  takeaway: "One counter, missing, replaces comparing two frequency tables at every step.",
  interview: "“I store how many of each character I still need, plus a total. I extend right until the total is zero, then shrink from the left while it stays zero, recording the shortest window. Both pointers only move forward: O(m + n).”",
  interviewer: {
    testing: "Maintaining a validity condition in constant time, and getting duplicates and the empty answer right.",
    followUps: [
      "If t is much smaller than s, how could you skip characters that are not in t?",
      "How would the method change if the characters of t had to appear in order? (That is a different problem, about subsequences.)",
      "What changes for full Unicode input? (Use a hash map instead of a 128-entry array.)",
    ],
  },
  patternGuide: {
    clues: ["Shortest substring that contains a required collection.", "Adding characters never makes a complete window incomplete."],
    when: "You can update “is the window complete?” with constant work per character.",
    whenNot: "When order inside the window matters, or extra characters make a window invalid (then the window size is usually fixed).",
  },
  practice: "Compare with Longest Substring Without Repeating Characters: there you shrink to become valid, here you shrink while still valid.",
  revision: [
    ["Core idea", "Grow until complete, shrink while complete."],
    ["Pattern", "Sliding window with a missing count."],
    ["Key observation", "Surplus copies go negative and are harmless."],
    ["Complexity", "O(m + n) time."],
    ["In interviews", "Define need and missing in words before coding."],
  ],
  edgeArgs: [["ab", "abc"], ["aabbaaa", "aaa"], ["a", "A"], ["aab", "ab"], ["aa", "ab"], ["abc", "cba"]],
  random: rand => [word(rand, 1, 14), word(rand, 1, 4)],
},
];
