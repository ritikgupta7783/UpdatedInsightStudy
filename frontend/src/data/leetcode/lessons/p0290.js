import { row, recorder } from "./frames.js";

const R = String.raw;
const table = (label, map) => [row(label, [...map.keys()]), row("value", [...map.values()])];

export default [
{
  id: 290, pattern: "One-to-one mapping", related: [205, 242, 383],
  name: "wordPattern", params: [["pattern", "string"], ["s", "string"]], returns: "bool",
  intro: { learn: "How the two-way mapping of Isomorphic Strings works when one side is made of words.", prerequisites: "Splitting a string and using two maps. Do question 205 first.", time: "About 15 minutes on a first try. This is a guide, not a target." },
  problem: "Does the sentence s follow the letter pattern? Each letter must stand for one word, and each word for one letter, everywhere.",
  understand: [["What is given?", "A pattern of lowercase letters and a sentence of lowercase words separated by single spaces."], ["What must we find?", "Whether letters and words pair up one to one."], ["Can two letters stand for the same word?", "No."], ["What if the counts differ?", "Then the answer is false immediately."]],
  examples: [
    { args: ["abba", "dog cat cat dog"], expected: true, note: "a ↔ dog, b ↔ cat." },
    { args: ["abba", "dog cat cat fish"], expected: false, note: "a cannot be both dog and fish." },
    { args: ["abba", "dog dog dog dog"], expected: false, note: "a and b cannot share dog." },
  ],
  constraints: ["pattern has 1 to 300 letters and s has 1 to 3,000 characters.", "No leading, trailing or double spaces, so a plain split is safe."],
  hints: ["Turn s into a list of words first.", "Compare the number of words with the number of letters.", "Then check the mapping in both directions."],
  question: "Before comparing any pair, what must be true of the two lengths?",
  observation: "There must be exactly one word per letter. Without that check, extra words or letters can go unnoticed.",
  engineer: ["What is one “symbol” on each side?", "What happens if there are more letters than words?", "Which two maps do I need?", "Could a word such as “constructor” break my lookup table?"],
  brute: {
    idea: "After splitting, compare every pair of positions: letters are equal exactly when words are equal.",
    structures: "The list of words.",
    steps: ["Split s on spaces.", "Return false if the counts differ.", "Compare every pair of positions."],
    trace(pattern, s) {
      const { frames, add } = recorder();
      const words = s.split(" ");
      const rows = hl => [row("pattern", [...pattern], {}, hl), row("words", words, {}, hl)];
      if (words.length !== pattern.length) { add("Lengths differ", `${pattern.length} letters but ${words.length} words.`, rows([])); return { frames, result: false }; }
      for (let i = 0; i < words.length; i++) for (let j = i + 1; j < words.length; j++) {
        const ok = (pattern[i] === pattern[j]) === (words[i] === words[j]);
        add(ok ? "Agree" : "Conflict", `Positions ${i} and ${j}.`, rows([i, j]));
        if (!ok) return { frames, result: false };
      }
      if (!frames.length) add("One pair", "One letter and one word always match.", rows([0]));
      return { frames, result: true };
    },
    works: "The letters and words must repeat in exactly the same places.",
    improve: "It compares about n²/2 pairs of words.",
    time: "O(n² × L), with L the word length", space: "O(length of s) for the words",
    code: {
      cpp: R`
class Solution {
public:
    bool wordPattern(string pattern, string s) {
        istringstream in(s);
        vector<string> words;
        for (string w; in >> w;) words.push_back(w);
        if (words.size() != pattern.size()) return false;
        for (int i = 0; i < words.size(); i++)
            for (int j = i + 1; j < words.size(); j++)
                if ((pattern[i] == pattern[j]) != (words[i] == words[j])) return false;
        return true;
    }
};`,
      python: R`
class Solution:
    def wordPattern(self, pattern: str, s: str) -> bool:
        words = s.split(" ")
        if len(words) != len(pattern):
            return False
        for i in range(len(words)):
            for j in range(i + 1, len(words)):
                if (pattern[i] == pattern[j]) != (words[i] == words[j]):
                    return False
        return True`,
      java: R`
class Solution {
    public boolean wordPattern(String pattern, String s) {
        String[] words = s.split(" ");
        if (words.length != pattern.length()) return false;
        for (int i = 0; i < words.length; i++)
            for (int j = i + 1; j < words.length; j++)
                if ((pattern.charAt(i) == pattern.charAt(j)) != words[i].equals(words[j])) return false;
        return true;
    }
}`,
      javascript: R`
var wordPattern = function(pattern, s) {
    const words = s.split(" ");
    if (words.length !== pattern.length) return false;
    for (let i = 0; i < words.length; i++)
        for (let j = i + 1; j < words.length; j++)
            if ((pattern[i] === pattern[j]) !== (words[i] === words[j])) return false;
    return true;
};`,
    },
  },
  optimize: ["Bottleneck: pairwise comparison.", "Observation: remembering each letter's word and each word's letter answers every later check at once."],
  optimized: {
    idea: "Split, check the counts, then maintain letter → word and word → letter.",
    structures: "Two maps.",
    steps: ["Split s.", "Compare lengths.", "For each pair, reject if either side already has a different partner.", "Record both directions."],
    trace(pattern, s) {
      const { frames, add } = recorder();
      const words = s.split(" "), toWord = new Map(), toLetter = new Map();
      const rows = i => [row("pattern", [...pattern], {}, [i]), row("words", words, {}, [i]), ...table("letter → word", toWord)];
      if (words.length !== pattern.length) { add("Lengths differ", `${pattern.length} letters but ${words.length} words.`, rows(-1)); return { frames, result: false }; }
      for (let i = 0; i < words.length; i++) {
        const c = pattern[i], w = words[i];
        const ok = !(toWord.has(c) && toWord.get(c) !== w) && !(toLetter.has(w) && toLetter.get(w) !== c);
        if (ok) { toWord.set(c, w); toLetter.set(w, c); }
        add(ok ? "Record" : "Conflict", ok ? `"${c}" pairs with "${w}".` : `"${c}" with "${w}" contradicts an earlier pair.`, rows(i));
        if (!ok) return { frames, result: false };
      }
      return { frames, result: true };
    },
    works: "Each word is looked up once.",
    correct: "The two maps reject both a letter with two words and a word with two letters, and the length check guarantees that nothing is left unpaired.",
    time: "O(m + n), for pattern length m and sentence length n", space: "O(m + n)",
    code: {
      cpp: R`
class Solution {
public:
    bool wordPattern(string pattern, string s) {
        istringstream in(s);
        vector<string> words;
        for (string w; in >> w;) words.push_back(w);
        if (words.size() != pattern.size()) return false;
        unordered_map<char, string> toWord;
        unordered_map<string, char> toLetter;
        for (int i = 0; i < words.size(); i++) {
            char c = pattern[i];
            const string& w = words[i];
            if (toWord.count(c) && toWord[c] != w) return false;
            if (toLetter.count(w) && toLetter[w] != c) return false;
            toWord[c] = w;
            toLetter[w] = c;
        }
        return true;
    }
};`,
      python: R`
class Solution:
    def wordPattern(self, pattern: str, s: str) -> bool:
        words = s.split(" ")
        if len(words) != len(pattern):          # zip would silently stop early
            return False
        to_word, to_letter = {}, {}
        for c, w in zip(pattern, words):
            if to_word.get(c, w) != w or to_letter.get(w, c) != c:
                return False
            to_word[c] = w
            to_letter[w] = c
        return True`,
      java: R`
class Solution {
    public boolean wordPattern(String pattern, String s) {
        String[] words = s.split(" ");
        if (words.length != pattern.length()) return false;
        Map<Character, String> toWord = new HashMap<>();
        Map<String, Character> toLetter = new HashMap<>();
        for (int i = 0; i < words.length; i++) {
            char c = pattern.charAt(i);
            String w = words[i];
            if (!toWord.getOrDefault(c, w).equals(w)) return false;
            if (toLetter.getOrDefault(w, c) != c) return false;
            toWord.put(c, w);
            toLetter.put(w, c);
        }
        return true;
    }
}`,
      javascript: R`
var wordPattern = function(pattern, s) {
    const words = s.split(" ");
    if (words.length !== pattern.length) return false;
    const toWord = new Map(), toLetter = new Map();   // Map, not {}: "constructor" is a word
    for (let i = 0; i < words.length; i++) {
        const c = pattern[i], w = words[i];
        if (toWord.has(c) && toWord.get(c) !== w) return false;
        if (toLetter.has(w) && toLetter.get(w) !== c) return false;
        toWord.set(c, w);
        toLetter.set(w, c);
    }
    return true;
};`,
    },
  },
  dryTable: { caption: "pattern = \"abba\", s = \"dog cat cat fish\".", head: ["i", "Letter", "Word", "Outcome"], rows: [["0", "a", "dog", "record a ↔ dog"], ["1", "b", "cat", "record b ↔ cat"], ["2", "b", "cat", "agrees"], ["3", "a", "fish", "a is dog: false"]] },
  complexity: ["Splitting and hashing touch each character of s a constant number of times.", "The words and maps take memory proportional to the input."],
  edges: ["More letters than words, and the reverse.", "One letter, one word.", "All letters equal.", "Words that look like built-in property names."],
  tests: [["Too few words", ["aaa", "dog dog"], false], ["Too many words", ["a", "dog cat"], false], ["Shared word", ["ab", "dog dog"], false], ["Tricky word", ["a", "constructor"], true]],
  mistakes: ["Skipping the length check. In Python, zip stops at the shorter side, so (\"aaa\", \"dog dog\") looks fine.", "Keeping only letter → word. (\"abba\", \"dog dog dog dog\") is then accepted.", "In JavaScript, using {} for word → letter. The word \"constructor\" already exists on every object, so (\"a\", \"constructor\") returns false.", "In Java, comparing words with != instead of equals."],
  takeaway: "Check the lengths, then pair in both directions.",
  interview: "“I split the sentence, confirm one word per letter, and keep letter-to-word and word-to-letter maps. Any mismatch means false.”",
  interviewer: { testing: "Carrying a known pattern to a new input type, and remembering the length check and language traps.", followUps: ["What if there were no spaces in s? (That needs backtracking: Word Pattern II.)", "How would you find all sentences in a list that follow the pattern?", "Can one map of first-seen positions replace the two maps?"] },
  patternGuide: { clues: ["Two sequences that must repeat in the same places.", "The units may be letters, words or numbers."], when: "Both sides can be cut into units and compared position by position.", whenNot: "When the boundaries between units are unknown." },
  practice: "Compare line by line with Isomorphic Strings: only the unit changed.",
  revision: [["Core idea", "Letters and words must be partners."], ["Pattern", "Bijection check."], ["Key observation", "Lengths first, then both maps."], ["Complexity", "O(m + n)."], ["In interviews", "Say how you handle unequal counts."]],
  edgeArgs: [["aaa", "dog dog"], ["a", "dog cat"], ["ab", "dog dog"], ["a", "constructor"]],
  random: rand => { const words = ["dog", "cat", "constructor"]; return [Array.from({ length: rand(1, 4) }, () => "abc"[rand(0, 2)]).join(""), Array.from({ length: rand(1, 5) }, () => words[rand(0, 2)]).join(" ")]; },
},
];
