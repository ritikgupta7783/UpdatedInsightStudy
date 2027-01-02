import { row, recorder } from "./frames.js";

const R = String.raw;
const word = (rand, alphabet, min, max) => Array.from({ length: rand(min, max) }, () => alphabet[rand(0, alphabet.length - 1)]).join("");
const table = (label, map) => [row(label, [...map.keys()]), row("value", [...map.values()])];

export default [
{
  id: 205, pattern: "One-to-one mapping", related: [290, 242, 383],
  name: "isIsomorphic", params: [["s", "string"], ["t", "string"]], returns: "bool",
  intro: { learn: "What a one-to-one mapping is, and why checking a single direction is not enough.", prerequisites: "Dictionaries or arrays used as lookup tables.", time: "About 15 minutes on a first try. This is a guide, not a target." },
  problem: "Can the characters of s be renamed, consistently, so that s becomes t? The same character always gets the same new name, and two different characters never share one.",
  understand: [["What is given?", "Two strings of equal length, using any ASCII characters."], ["What must we find?", "Whether such a renaming exists."], ["Can a character map to itself?", "Yes."], ["Can two characters map to the same one?", "No. That is the rule most often missed."]],
  examples: [
    { args: ["egg", "add"], expected: true, note: "e → a, g → d." },
    { args: ["f11", "b23"], expected: false, note: "The character 1 would need to become both 2 and 3." },
    { args: ["paper", "title"], expected: true, note: "p → t, a → i, e → l, r → e." },
  ],
  constraints: ["Length up to 50,000, and t has the same length as s.", "Any ASCII character may appear: letters, digits, spaces, symbols."],
  hints: ["Walk both strings together and remember what each character of s became.", "Is that enough for s = \"ab\", t = \"cc\"?", "Keep a second table for the reverse direction."],
  question: "If a maps to x, what else must be true about x?",
  observation: "x must map back to a. Two tables, one in each direction, enforce that.",
  engineer: ["What contradicts a mapping from the s side?", "What contradicts it from the t side?", "Can I assume only lowercase letters?", "Is there a way to state the rule using positions alone?"],
  brute: {
    idea: "Compare every pair of positions: they must be equal in s exactly when they are equal in t.",
    structures: "None.",
    steps: ["For every pair i < j, ask whether s[i] = s[j].", "Ask whether t[i] = t[j].", "If the two answers differ, return false."],
    trace(s, t) {
      const { frames, add } = recorder();
      for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) {
        const ok = (s[i] === s[j]) === (t[i] === t[j]);
        add(ok ? "Agree" : "Conflict", `Positions ${i} and ${j}: s ${s[i] === s[j] ? "repeats" : "differs"}, t ${t[i] === t[j] ? "repeats" : "differs"}.`, [row("s", [...s], { i, j }, [i, j]), row("t", [...t], {}, [i, j])]);
        if (!ok) return { frames, result: false };
      }
      if (!frames.length) add("One character", "A single character can always be renamed.", [row("s", [...s]), row("t", [...t])]);
      return { frames, result: true };
    },
    works: "The two strings have the same pattern of repeats exactly when a one-to-one renaming exists.",
    improve: "It checks about n²/2 pairs.",
    time: "O(n²)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    bool isIsomorphic(string s, string t) {
        for (int i = 0; i < s.size(); i++)
            for (int j = i + 1; j < s.size(); j++)
                if ((s[i] == s[j]) != (t[i] == t[j])) return false;
        return true;
    }
};`,
      python: R`
class Solution:
    def isIsomorphic(self, s: str, t: str) -> bool:
        for i in range(len(s)):
            for j in range(i + 1, len(s)):
                if (s[i] == s[j]) != (t[i] == t[j]):
                    return False
        return True`,
      java: R`
class Solution {
    public boolean isIsomorphic(String s, String t) {
        for (int i = 0; i < s.length(); i++)
            for (int j = i + 1; j < s.length(); j++)
                if ((s.charAt(i) == s.charAt(j)) != (t.charAt(i) == t.charAt(j))) return false;
        return true;
    }
}`,
      javascript: R`
var isIsomorphic = function(s, t) {
    for (let i = 0; i < s.length; i++)
        for (let j = i + 1; j < s.length; j++)
            if ((s[i] === s[j]) !== (t[i] === t[j])) return false;
    return true;
};`,
    },
  },
  optimize: ["Bottleneck: each position is compared with every other.", "Observation: only the previous decision for a character matters, and a table can hold it."],
  optimized: {
    idea: "Read both strings together, keeping a forward table and a backward table.",
    structures: "Two maps: s character to t character, and t character to s character.",
    steps: ["Take the next pair (a, b).", "If a already maps to something other than b, return false.", "If b is already claimed by something other than a, return false.", "Record both directions."],
    trace(s, t) {
      const { frames, add } = recorder();
      const to = new Map(), back = new Map();
      for (let i = 0; i < s.length; i++) {
        const a = s[i], b = t[i];
        const ok = !(to.has(a) && to.get(a) !== b) && !(back.has(b) && back.get(b) !== a);
        if (ok) { to.set(a, b); back.set(b, a); }
        add(ok ? "Record" : "Conflict", ok ? `"${a}" and "${b}" are partners.` : `"${a}" and "${b}" contradict an earlier pair.`, [row("s", [...s], { i }, [i]), row("t", [...t], {}, [i]), ...table("s → t", to)]);
        if (!ok) return { frames, result: false };
      }
      return { frames, result: true };
    },
    works: "Each position is checked in constant time.",
    correct: "The forward table stops one character of s from having two names. The backward table stops two characters of s from sharing a name. Those are the only two ways a renaming can fail.",
    time: "O(n)", space: "O(1): at most the size of the ASCII set",
    code: {
      cpp: R`
class Solution {
public:
    bool isIsomorphic(string s, string t) {
        unordered_map<char, char> to, back;
        for (int i = 0; i < s.size(); i++) {
            char a = s[i], b = t[i];
            if (to.count(a) && to[a] != b) return false;        // a has another partner
            if (back.count(b) && back[b] != a) return false;    // b is taken
            to[a] = b;
            back[b] = a;
        }
        return true;
    }
};`,
      python: R`
class Solution:
    def isIsomorphic(self, s: str, t: str) -> bool:
        to, back = {}, {}
        for a, b in zip(s, t):
            if to.get(a, b) != b or back.get(b, a) != a:    # either side taken
                return False
            to[a] = b
            back[b] = a
        return True`,
      java: R`
class Solution {
    public boolean isIsomorphic(String s, String t) {
        Map<Character, Character> to = new HashMap<>(), back = new HashMap<>();
        for (int i = 0; i < s.length(); i++) {
            char a = s.charAt(i), b = t.charAt(i);
            if (to.getOrDefault(a, b) != b || back.getOrDefault(b, a) != a) return false;
            to.put(a, b);
            back.put(b, a);
        }
        return true;
    }
}`,
      javascript: R`
var isIsomorphic = function(s, t) {
    const to = new Map(), back = new Map();
    for (let i = 0; i < s.length; i++) {
        const a = s[i], b = t[i];
        if (to.has(a) && to.get(a) !== b) return false;        // a has another partner
        if (back.has(b) && back.get(b) !== a) return false;    // b is taken
        to.set(a, b);
        back.set(b, a);
    }
    return true;
};`,
    },
  },
  dryTable: { caption: "s = \"paper\", t = \"title\".", head: ["i", "Pair", "New or seen?", "s → t so far"], rows: [["0", "p, t", "new", "p→t"], ["1", "a, i", "new", "p→t a→i"], ["2", "p, t", "seen, agrees", "p→t a→i"], ["3", "e, l", "new", "p→t a→i e→l"], ["4", "r, e", "new", "p→t a→i e→l r→e"]] },
  complexity: ["One pass with constant-time lookups.", "The tables cannot exceed the number of ASCII characters."],
  edges: ["One character.", "Identical strings.", "Many characters mapping toward one.", "Spaces and symbols."],
  tests: [["Single", ["a", "b"], true], ["Identical", ["abc", "abc"], true], ["Shared target", ["ab", "cc"], false], ["One-way trap", ["badc", "baba"], false], ["Symbols", ["a a", "1-1"], true]],
  mistakes: ["Keeping only the s → t table. For (\"badc\", \"baba\") it returns true, although b and d both become b.", "Comparing how often characters occur. \"abab\" and \"aabb\" have the same counts but different patterns.", "Using a table of 26 entries. The input may contain any ASCII character.", "Forgetting that a character may map to itself."],
  takeaway: "A renaming must work in both directions.",
  interview: "“I keep two maps, s to t and t to s. For each pair, any disagreement with either map means no. One pass.”",
  interviewer: { testing: "Whether you notice the need for the reverse check without being told, and test it with a small counterexample.", followUps: ["Can you do it with two arrays storing the last position seen?", "How would you group a list of words by this pattern?", "What if the renaming could map characters to whole words? (That is Word Pattern.)"] },
  patternGuide: { clues: ["“Replace consistently” or “follows the same pattern”.", "Two sequences compared position by position."], when: "You must verify a one-to-one correspondence.", whenNot: "When many-to-one is allowed; then one table is enough." },
  practice: "Word Pattern is next: the same two maps, with words on one side.",
  revision: [["Core idea", "Two maps, one for each direction."], ["Pattern", "Bijection check."], ["Key observation", "Consistency one way does not prevent a shared target."], ["Complexity", "O(n) time."], ["In interviews", "Give \"ab\" and \"cc\" as your counterexample."]],
  edgeArgs: [["a", "b"], ["ab", "cc"], ["badc", "baba"], ["a a", "1-1"], ["abab", "aabb"]],
  random: rand => { const n = rand(1, 6); return [word(rand, "ab1 ", n, n), word(rand, "xy2 ", n, n)]; },
},
];
