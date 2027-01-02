import { row, recorder } from "./frames.js";

const R = String.raw;
const word = (rand, alphabet, min, max) => Array.from({ length: rand(min, max) }, () => alphabet[rand(0, alphabet.length - 1)]).join("");

export default [
{
  id: 383, pattern: "Counting supply and demand", related: [242, 3, 76],
  name: "canConstruct", params: [["ransomNote", "string"], ["magazine", "string"]], returns: "bool",
  intro: { learn: "How counting what you have lets you answer “is there enough?” in one pass.", prerequisites: "Loops and a dictionary or an array of counters.", time: "About 10 to 15 minutes on a first try. This is a guide, not a target." },
  problem: "Can the text ransomNote be built by cutting letters out of magazine? Each letter of the magazine can be used only once.",
  understand: [["What is given?", "Two strings of lowercase letters."], ["What must we find?", "true if the magazine has enough copies of every letter the note needs."], ["Does order matter?", "No. Letters can be cut from anywhere and rearranged."], ["Can one magazine letter be used twice?", "No."]],
  examples: [
    { args: ["aa", "aab"], expected: true, note: "Two a's are needed and two are available." },
    { args: ["aa", "ab"], expected: false, note: "Only one a." },
    { args: ["a", "b"], expected: false, note: "No a at all." },
  ],
  constraints: ["Both strings have 1 to 100,000 characters, so searching the magazine again for each letter can reach 10 billion steps.", "Only 26 different letters, so an array of 26 counters is enough."],
  hints: ["What matters about the magazine: the order of its letters, or how many of each?", "Count the magazine once.", "Spend one count for each letter of the note. What does running out mean?"],
  question: "What is the only information about the magazine you actually need?",
  observation: "How many of each letter it has. Everything else can be forgotten.",
  engineer: ["What is the supply and what is the demand?", "Can I stop early when the note is longer than the magazine?", "What happens for a letter the magazine never had?", "Would my storage grow if the strings were longer?"],
  brute: {
    idea: "For each letter of the note, find it in the magazine and cross it out.",
    structures: "A list copy of the magazine so letters can be removed.",
    steps: ["Copy the magazine into a list.", "For each note letter, search the list.", "If missing, return false; otherwise remove that one copy."],
    trace(ransomNote, magazine) {
      const { frames, add } = recorder();
      const left = [...magazine];
      for (const c of ransomNote) {
        const at = left.indexOf(c);
        add(at < 0 ? "Missing" : "Cross out", at < 0 ? `No "${c}" remains.` : `Use the "${c}" at position ${at}.`, [row("magazine left", left, {}, at < 0 ? [] : [at])], { need: c });
        if (at < 0) return { frames, result: false };
        left.splice(at, 1);
      }
      return { frames, result: true };
    },
    works: "Removing a used letter stops it from being counted twice.",
    improve: "Every search and removal walks through the magazine again.",
    time: "O(n × m)", space: "O(m)",
    code: {
      cpp: R`
class Solution {
public:
    bool canConstruct(string ransomNote, string magazine) {
        for (char c : ransomNote) {
            size_t at = magazine.find(c);
            if (at == string::npos) return false;
            magazine.erase(at, 1);               // this copy is used up
        }
        return true;
    }
};`,
      python: R`
class Solution:
    def canConstruct(self, ransomNote: str, magazine: str) -> bool:
        left = list(magazine)
        for c in ransomNote:
            if c not in left:
                return False
            left.remove(c)              # this copy is used up
        return True`,
      java: R`
class Solution {
    public boolean canConstruct(String ransomNote, String magazine) {
        StringBuilder left = new StringBuilder(magazine);
        for (char c : ransomNote.toCharArray()) {
            int at = left.indexOf(String.valueOf(c));
            if (at < 0) return false;
            left.deleteCharAt(at);               // this copy is used up
        }
        return true;
    }
}`,
      javascript: R`
var canConstruct = function(ransomNote, magazine) {
    const left = [...magazine];
    for (const c of ransomNote) {
        const at = left.indexOf(c);
        if (at < 0) return false;
        left.splice(at, 1);                      // this copy is used up
    }
    return true;
};`,
    },
  },
  optimize: ["Bottleneck: searching the magazine again for every letter.", "Observation: copies of the same letter are interchangeable, so a count per letter replaces the list."],
  optimized: {
    idea: "Count the magazine, then subtract for each letter of the note.",
    structures: "26 counters.",
    steps: ["Add one to a counter for every magazine letter.", "For every note letter, subtract one.", "If a counter drops below zero, return false."],
    trace(ransomNote, magazine) {
      const { frames, add } = recorder();
      const count = new Map();
      for (const c of magazine) count.set(c, (count.get(c) || 0) + 1);
      const show = c => [row("letter", [...count.keys()], {}, [...count.keys()].indexOf(c) < 0 ? [] : [[...count.keys()].indexOf(c)]), row("copies left", [...count.values()])];
      add("Count", "These are the letters the magazine offers.", show());
      for (const c of ransomNote) {
        const have = count.get(c) || 0;
        if (have === 0) { add("Missing", `No "${c}" remains.`, show(c), { need: c }); return { frames, result: false }; }
        count.set(c, have - 1);
        add("Use", `Use one "${c}".`, show(c), { need: c });
      }
      return { frames, result: true };
    },
    works: "Each letter of both strings is handled once.",
    correct: "A counter goes below zero exactly when the note needs more copies of a letter than the magazine has.",
    time: "O(n + m)", space: "O(1): 26 counters",
    code: {
      cpp: R`
class Solution {
public:
    bool canConstruct(string ransomNote, string magazine) {
        int count[26] = {0};
        for (char c : magazine) count[c - 'a']++;        // supply
        for (char c : ransomNote)
            if (--count[c - 'a'] < 0) return false;      // demand exceeds it
        return true;
    }
};`,
      python: R`
class Solution:
    def canConstruct(self, ransomNote: str, magazine: str) -> bool:
        count = {}
        for c in magazine:                      # supply
            count[c] = count.get(c, 0) + 1
        for c in ransomNote:                    # demand
            if count.get(c, 0) == 0:
                return False
            count[c] -= 1
        return True`,
      java: R`
class Solution {
    public boolean canConstruct(String ransomNote, String magazine) {
        int[] count = new int[26];
        for (char c : magazine.toCharArray()) count[c - 'a']++;      // supply
        for (char c : ransomNote.toCharArray())
            if (--count[c - 'a'] < 0) return false;                  // demand exceeds it
        return true;
    }
}`,
      javascript: R`
var canConstruct = function(ransomNote, magazine) {
    const count = {};
    for (const c of magazine) count[c] = (count[c] || 0) + 1;    // supply
    for (const c of ransomNote) {                                // demand
        if (!count[c]) return false;
        count[c]--;
    }
    return true;
};`,
    },
  },
  dryTable: { caption: "ransomNote = \"aa\", magazine = \"aab\".", head: ["Step", "a left", "b left", "Result so far"], rows: [["count magazine", "2", "1", "—"], ["use a", "1", "1", "possible"], ["use a", "0", "1", "true"]] },
  complexity: ["One pass over the magazine and one over the note: O(n + m).", "The counters number 26 however long the strings are."],
  edges: ["Note longer than magazine.", "Repeated letters.", "A letter the magazine never has."],
  tests: [["Exact match", ["abc", "cba"], true], ["Note longer", ["aaa", "aa"], false], ["Unused letters", ["b", "aaab"], true], ["Absent letter", ["z", "abc"], false]],
  mistakes: ["Checking only that each letter exists. (\"aa\", \"ab\") returns true although one a is missing.", "In JavaScript, testing count[c] === 0. A letter that was never counted is undefined, so (\"a\", \"b\") returns true.", "Counting the note and then scanning only part of the magazine; the direction of supply and demand gets confused.", "Using 26 counters when the input is not limited to lowercase letters. Here it is; check the constraints each time."],
  takeaway: "Count the supply, spend it on the demand.",
  interview: "“I count each letter in the magazine, then subtract as I read the note. If any count would go negative, it cannot be built. Linear time, constant space.”",
  interviewer: { testing: "Choosing a frequency count over repeated searching, and stating why the space is constant.", followUps: ["The magazine arrives as a stream. How would you stop as early as possible?", "What changes for Unicode text?", "How would you report which letters are missing?"] },
  patternGuide: { clues: ["“Enough of each” or “can be built from”.", "Order does not matter, quantity does."], when: "One collection must cover the needs of another.", whenNot: "When letters must stay in order. That is the subsequence problem." },
  practice: "Valid Anagram, later in this section, asks for an exact match of counts instead of “at least”.",
  revision: [["Core idea", "Supply counts minus demand."], ["Pattern", "Frequency counting."], ["Key observation", "Identical letters are interchangeable."], ["Complexity", "O(n + m) time, O(1) space."], ["In interviews", "Mention the early exit when the note is longer."]],
  edgeArgs: [["abc", "cba"], ["aaa", "aa"], ["z", "abc"], ["b", "aaab"]],
  random: rand => [word(rand, "abc", 1, 6), word(rand, "abc", 1, 9)],
},
];
