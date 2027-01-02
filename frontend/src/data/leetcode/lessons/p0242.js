import { row, recorder } from "./frames.js";

const R = String.raw;
const word = (rand, alphabet, min, max) => Array.from({ length: rand(min, max) }, () => alphabet[rand(0, alphabet.length - 1)]).join("");

export default [
{
  id: 242, pattern: "Frequency counting", related: [383, 205, 3],
  name: "isAnagram", params: [["s", "string"], ["t", "string"]], returns: "bool",
  intro: { learn: "How to compare two collections when order does not matter but quantity does.", prerequisites: "Loops, arrays or dictionaries, and sorting.", time: "About 10 minutes on a first try. This is a guide, not a target." },
  problem: "Is t a rearrangement of s, using exactly the same letters the same number of times?",
  understand: [["What is given?", "Two strings of lowercase letters."], ["What must we find?", "Whether they are anagrams."], ["Does order matter?", "No."], ["Do counts matter?", "Yes. \"aab\" and \"abb\" use the same letters but are not anagrams."]],
  examples: [
    { args: ["anagram", "nagaram"], expected: true, note: "Same letters, same counts." },
    { args: ["rat", "car"], expected: false, note: "t has a c and no t." },
  ],
  constraints: ["Both strings have 1 to 50,000 characters.", "Lowercase English letters only.", "Follow-up: how would Unicode input change your solution?"],
  hints: ["Can two anagrams have different lengths?", "What do two anagrams look like after sorting?", "Can you avoid sorting by counting?"],
  question: "What description of a string stays the same when its letters are shuffled?",
  observation: "Its letter counts. Sorted order is another such description, but costs more to compute.",
  engineer: ["What can I reject immediately?", "What is identical for every rearrangement of a word?", "Do I need two tables, or can one go up and then down?", "Is 26 really enough? Check the constraints and the follow-up."],
  brute: {
    idea: "Sort both strings and compare them.",
    structures: "Sorted copies of the strings.",
    steps: ["Sort s and t.", "Return whether the results are equal."],
    trace(s, t) {
      const { frames, add } = recorder();
      const a = [...s].sort(), b = [...t].sort();
      add("Start", "The two original strings.", [row("s", [...s]), row("t", [...t])]);
      add("Sort", "Sorting removes the effect of order.", [row("sorted s", a), row("sorted t", b)]);
      const same = a.join("") === b.join("");
      add(same ? "Equal" : "Different", same ? "The sorted strings match." : "The sorted strings differ.", [row("sorted s", a), row("sorted t", b)]);
      return { frames, result: same };
    },
    works: "Two strings with the same letters sort to the same text.",
    improve: "Sorting arranges the letters in order, which is more than the question needs.",
    time: "O(n log n)", space: "O(n) for the sorted copies",
    code: {
      cpp: R`
class Solution {
public:
    bool isAnagram(string s, string t) {
        sort(s.begin(), s.end());
        sort(t.begin(), t.end());
        return s == t;
    }
};`,
      python: R`
class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        return sorted(s) == sorted(t)`,
      java: R`
class Solution {
    public boolean isAnagram(String s, String t) {
        char[] a = s.toCharArray(), b = t.toCharArray();
        Arrays.sort(a);
        Arrays.sort(b);
        return Arrays.equals(a, b);
    }
}`,
      javascript: R`
var isAnagram = function(s, t) {
    return [...s].sort().join("") === [...t].sort().join("");
};`,
    },
  },
  optimize: ["Bottleneck: the O(n log n) sort.", "Observation: only the count of each letter matters, and counting takes one pass."],
  optimized: {
    idea: "Reject different lengths, count up with s and count down with t.",
    structures: "One table of counts.",
    steps: ["If the lengths differ, return false.", "Add one for each letter of s.", "Subtract one for each letter of t; if a count is already zero, return false.", "Otherwise return true."],
    trace(s, t) {
      const { frames, add } = recorder();
      if (s.length !== t.length) { add("Lengths differ", `${s.length} and ${t.length} letters.`, [row("s", [...s]), row("t", [...t])]); return { frames, result: false }; }
      const count = new Map();
      for (const c of s) count.set(c, (count.get(c) || 0) + 1);
      const show = () => [row("letter", [...count.keys()]), row("count", [...count.values()])];
      add("Count s", "Counts after reading s.", show());
      for (const c of t) {
        if (!count.get(c)) { add("Too many", `t has an extra "${c}".`, show()); return { frames, result: false }; }
        count.set(c, count.get(c) - 1);
        add("Subtract", `Take one "${c}" away.`, show());
      }
      return { frames, result: true };
    },
    works: "With equal lengths, never going below zero means every count ends at exactly zero.",
    correct: "The n letters of t each remove one of the n counts made from s. If none fails, all counts are used up, so both strings contain the same letters the same number of times.",
    time: "O(n)", space: "O(1) for lowercase letters",
    code: {
      cpp: R`
class Solution {
public:
    bool isAnagram(string s, string t) {
        if (s.size() != t.size()) return false;
        int count[26] = {0};
        for (char c : s) count[c - 'a']++;
        for (char c : t)
            if (--count[c - 'a'] < 0) return false;     // t has an extra letter
        return true;
    }
};`,
      python: R`
class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        count = {}
        for c in s:
            count[c] = count.get(c, 0) + 1
        for c in t:
            if count.get(c, 0) == 0:     # t has an extra letter
                return False
            count[c] -= 1
        return True`,
      java: R`
class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] count = new int[26];
        for (char c : s.toCharArray()) count[c - 'a']++;
        for (char c : t.toCharArray())
            if (--count[c - 'a'] < 0) return false;     // t has an extra letter
        return true;
    }
}`,
      javascript: R`
var isAnagram = function(s, t) {
    if (s.length !== t.length) return false;
    const count = {};
    for (const c of s) count[c] = (count[c] || 0) + 1;
    for (const c of t) {
        if (!count[c]) return false;                 // t has an extra letter
        count[c]--;
    }
    return true;
};`,
    },
  },
  dryTable: { caption: "s = \"aab\", t = \"aba\".", head: ["Step", "a", "b"], rows: [["count s", "2", "1"], ["t: a", "1", "1"], ["t: b", "1", "0"], ["t: a", "0", "0"]] },
  alternative: "For the Unicode follow-up, use a hash map instead of 26 counters. Also decide what one “character” means: some symbols occupy more than one code unit in Java and JavaScript, so iterate by code point.",
  complexity: ["Two passes of n steps each.", "The table size is fixed by the alphabet."],
  edges: ["Different lengths.", "Identical strings.", "Same letters, different counts."],
  tests: [["Identical", ["a", "a"], true], ["s longer", ["ab", "a"], false], ["Same set, wrong counts", ["aab", "abb"], false], ["Equal code sums", ["ad", "bc"], false]],
  mistakes: ["Dropping the length check while only subtracting for t. (\"ab\", \"a\") then returns true.", "Comparing sets of letters. \"aab\" and \"abb\" have the same set.", "Comparing sums of character codes. \"ad\" and \"bc\" have equal sums.", "Assuming 26 counters work for the Unicode follow-up."],
  takeaway: "Shuffling changes order, never counts.",
  interview: "“Different lengths means false. Otherwise I count letters of s and subtract letters of t; a negative count means they differ. O(n) time.”",
  interviewer: { testing: "Picking counting over sorting and being able to compare the two honestly.", followUps: ["Handle Unicode input.", "Find all anagrams of t inside a longer string. (A fixed-size window of counts.)", "Group a list of words into anagram sets."] },
  patternGuide: { clues: ["“Rearrangement”, “permutation” or “same letters”.", "Order is irrelevant."], when: "Two collections are equal if their counts match.", whenNot: "When position or order is part of the question." },
  practice: "Group Anagrams, next, turns this comparison into a lookup key.",
  revision: [["Core idea", "Equal counts."], ["Pattern", "Frequency counting."], ["Key observation", "Check lengths first."], ["Complexity", "O(n) time, O(1) space."], ["In interviews", "Raise the Unicode question yourself."]],
  edgeArgs: [["a", "a"], ["ab", "a"], ["aab", "abb"], ["ad", "bc"]],
  random: rand => { const n = rand(1, 5); return [word(rand, "ab", n, n), word(rand, "ab", rand(0, 3) ? n : n + 1, n + 1)]; },
},
];
