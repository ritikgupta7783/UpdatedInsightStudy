import { row, recorder } from "./frames.js";

const R = String.raw;
const word = (rand, alphabet, min, max) => Array.from({ length: rand(min, max) }, () => alphabet[rand(0, alphabet.length - 1)]).join("");

export default [
{
  id: 3, pattern: "Variable-size sliding window",
  name: "lengthOfLongestSubstring", params: [["s", "string"]], returns: "int",
  problem: "Find the length of the longest run of neighbouring characters in which no character repeats.",
  examples: [
    { args: ["abcabcbb"], expected: 3, note: "“abc” has length 3." },
    { args: ["pwwkew"], expected: 3, note: "“wke”. Note “pwke” is not allowed because it skips a letter." },
  ],
  hints: ["A substring must be continuous.", "Grow a window to the right until a letter repeats.", "Jump the left edge past the earlier copy of that letter."],
  question: "When a repeat appears, how far must the window's start move?",
  observation: "Just past the previous copy of the repeated character. Nothing to the left of that can be extended.",
  brute: {
    idea: "From each start, extend to the right until a character repeats.",
    structures: "A set of the characters in the current run.",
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
    structures: "A map from each character to the last index where it appeared.",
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
  takeaway: "Sliding window + last seen index.",
  interview: "“I keep a window with unique characters and a map of last positions, so the left edge jumps past a repeat. One pass.”",
  practice: "Return the substring itself, not just its length.",
  edgeArgs: [[""], [" "], ["abba"], ["bbbbb"], ["dvdf"], ["tmmzuxt"]],
  random: rand => [word(rand, "abc d", 0, 12)],
  intro: {"learn": "How to keep a window that is always valid, and why its left edge must never move backwards.", "prerequisites": "Strings, loops and a hash map. Question 209 introduces the growing and shrinking window.", "time": "About 25 minutes on a first try. This is a guide, not a target."},
  understand: [["What is given?", "One string s. It may be empty and may contain letters, digits, symbols and spaces."], ["What must we find?", "The length of the longest substring with no repeated character."], ["Substring or subsequence?", "A substring is continuous. In \"pwwkew\", \"wke\" counts but \"pwke\" does not."], ["What does the output mean?", "A number, not the substring itself."], ["Do case and spaces matter?", "Yes. \"a\" and \"A\" are different characters, and a space is a character like any other."]],
  constraints: ["Up to 100,000 characters, so re-reading the string from every start is wasteful and checking each substring separately is far too slow.", "The characters are not limited to lowercase letters, so a table of 26 entries is not enough."],
  engineer: ["When a repeat appears, which starting positions are now useless?", "What do I need to remember about a character: that I saw it, or where?", "Can an old position of a character still be stored after it has left the window?", "Try \"abba\" by hand. Where is the left edge after the last character?"],
  optimize: ["Bottleneck: after a repeat, brute force starts again one position later and re-reads characters it has already checked.", "Observation: every start up to the earlier copy of the repeated character would hit the same repeat.", "So the left edge can jump straight past that copy, if we remember where each character was last seen."],
  dryTable: {"caption": "s = \"abcabcbb\".", "head": ["right", "Character", "Last seen", "left", "Window", "Best"], "rows": [["0", "a", "never", "0", "a", "1"], ["1", "b", "never", "0", "ab", "2"], ["2", "c", "never", "0", "abc", "3"], ["3", "a", "0", "1", "bca", "3"], ["4", "b", "1", "2", "cab", "3"], ["5", "c", "2", "3", "abc", "3"], ["6", "b", "4", "5", "cb", "3"], ["7", "b", "6", "7", "b", "3"]]},
  complexity: ["right visits each character once, and each step is one map lookup and one update (constant time on average).", "The map holds one entry per different character, so it is limited by the size of the character set, not by n."],
  edges: ["Empty string: 0.", "All characters the same: 1.", "All different: the whole length.", "An old copy outside the window, as in \"abba\"."],
  tests: [["Empty", [""], 0], ["One space", [" "], 1], ["Old copy outside window", ["abba"], 2], ["Restart trap", ["dvdf"], 3], ["Longer case", ["tmmzuxt"], 5], ["Upper and lower case", ["aAbB"], 4]],
  mistakes: ["Setting left = last[c] + 1 without checking that the old copy is inside the window. On \"abba\" the left edge moves backwards at the final \"a\" and you get 3 instead of 2.", "Starting an empty window at the repeated character. On \"dvdf\" that throws away the \"v\" and gives 2 instead of 3.", "Writing the length as right − left. On \" \" (one space) you get 0 instead of 1.", "Using an array of 26 counters. The input can contain spaces, digits and symbols."],
  interviewer: {"testing": "Whether you can state what the window guarantees and keep that true in every case, especially when a stored position is out of date.", "followUps": ["Return the substring itself. (Remember the left edge whenever best improves.)", "Allow at most two different characters instead of no repeats. What must the map store now?", "The input is ASCII only. Can you replace the map with an array of 128 positions?"]},
  patternGuide: {"clues": ["The answer is a continuous part of a string or array.", "You want the longest part that satisfies a rule.", "Once a part breaks the rule, extending it cannot fix it."], "when": "You can tell from a small amount of state how far the left edge has to move.", "whenNot": "When characters may be skipped (a subsequence), or when adding more elements can make an invalid window valid again."},
  revision: [["Core idea", "Grow on the right; jump left past an earlier copy."], ["Pattern", "Variable-size sliding window with last-seen positions."], ["Key observation", "left only ever moves forward."], ["Complexity", "O(n) time on average."], ["In interviews", "Bring up \"abba\" yourself and show why your check handles it."]],
  related: [209, 76, 30],
},
];
