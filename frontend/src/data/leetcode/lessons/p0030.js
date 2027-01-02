import { row, recorder } from "./frames.js";

const R = String.raw;
const word = (rand, n) => Array.from({ length: n }, () => "ab"[rand(0, 1)]).join("");
const count = items => items.reduce((map, item) => map.set(item, (map.get(item) || 0) + 1), new Map());

export default [
{
  id: 30, pattern: "Sliding window over words", related: [3, 76, 209],
  name: "findSubstring", params: [["s", "string"], ["words", "string[]"]], returns: "int[]", anyOrder: true,
  intro: {
    learn: "How to run a sliding window whose unit is a whole word instead of one character.",
    prerequisites: "Hash maps for counting, and the window from question 3.",
    time: "About 45 minutes on a first try. This is a Hard problem; struggling with it is normal.",
  },
  problem: "All words in a list have the same length. Find every position in s where a block starts that is made of all those words joined together, each used exactly as often as it is listed, in any order.",
  understand: [
    ["What is given?", "A string s and a list words whose entries all have the same length."],
    ["What must we find?", "Every starting index of a block that is some ordering of all the words."],
    ["How long is a block?", "Always (number of words) × (word length). With [\"foo\",\"bar\"] it is 6 characters."],
    ["Do duplicate words matter?", "Yes. [\"word\",\"good\",\"best\",\"word\"] needs \"word\" exactly twice."],
    ["In what order are the indices returned?", "Any order is accepted."],
  ],
  examples: [
    { args: ["barfoothefoobarman", ["foo", "bar"]], expected: [0, 9], note: "At 0 the block is \"barfoo\"; at 9 it is \"foobar\"." },
    { args: ["wordgoodgoodgoodbestword", ["word", "good", "best", "word"]], expected: [], note: "No 16-character block contains \"word\" twice with \"good\" and \"best\" once." },
    { args: ["barfoofoobarthefoobarman", ["bar", "foo", "the"]], expected: [6, 9, 12], note: "Three overlapping blocks." },
  ],
  constraints: [
    "s has up to 10,000 characters and words up to 5,000 entries of up to 30 characters.",
    "Trying every ordering of the words is hopeless: even 12 different words have about 479 million orderings.",
    "Equal word lengths are the key: a block can be cut into pieces in only one way.",
  ],
  hints: [
    "Do not build the orderings. Count how many times each word is needed.",
    "From one start, read s in pieces of the word length and compare the counts.",
    "Starts 0, L, 2L and so on read the same pieces. Can one window serve all of them?",
  ],
  question: "If two starting positions differ by exactly one word length, how much of their work is shared?",
  observation: "Almost all of it. So there are only L separate ways to cut s into words, one for each offset from 0 to L − 1, and each needs a single pass.",
  engineer: [
    "What makes two blocks equivalent: the order of the words, or how often each appears?",
    "What should happen when a piece is not in the list at all?",
    "What should happen when a piece is in the list but appears once too often?",
    "How many different offsets do I have to try, and why not more?",
  ],
  brute: {
    idea: "At every possible start, cut the next block into words and check that no word is unknown or used too often.",
    structures: "A map of needed counts, and a map of counts seen at the current start.",
    steps: ["Count each word in words.", "For each start that leaves room for a whole block, read it word by word.", "Stop at an unknown word or one used too often.", "If every word was read, record the start."],
    trace(s, words) {
      const { frames, add } = recorder();
      const need = count(words), size = words[0].length, out = [];
      for (let i = 0; i + size * words.length <= s.length; i++) {
        const seen = new Map();
        let used = 0;
        while (used < words.length) {
          const piece = s.slice(i + used * size, i + (used + 1) * size);
          seen.set(piece, (seen.get(piece) || 0) + 1);
          if (seen.get(piece) > (need.get(piece) || 0)) break;
          used++;
        }
        const pieces = Array.from({ length: words.length }, (_, k) => s.slice(i + k * size, i + (k + 1) * size));
        const ok = used === words.length;
        if (ok) out.push(i);
        add(ok ? "Match" : "No match", ok ? `Start ${i} uses every word correctly.` : `Start ${i} fails at "${pieces[used]}".`, [row("pieces", pieces, {}, Array.from({ length: used }, (_, k) => k))], { start: i, found: out.length });
      }
      return { frames: frames.length ? frames : [{ action: "Too short", note: "s is shorter than one block.", rows: [row("s", [...s])], vars: {} }], result: out };
    },
    works: "Every start is checked against the exact counts.",
    improve: "Starts that are one word apart cut and count the same pieces again.",
    time: "O(n × m × L), for n characters in s, m words of length L", space: "O(m × L)",
    code: {
      cpp: R`
class Solution {
public:
    vector<int> findSubstring(string s, vector<string>& words) {
        unordered_map<string, int> need;
        for (auto& w : words) need[w]++;
        int n = s.size(), m = words.size(), len = words[0].size();
        vector<int> answer;
        for (int i = 0; i + m * len <= n; i++) {
            unordered_map<string, int> seen;
            int used = 0;
            while (used < m) {
                string piece = s.substr(i + used * len, len);
                if (++seen[piece] > need[piece]) break;   // unknown or too many
                used++;
            }
            if (used == m) answer.push_back(i);
        }
        return answer;
    }
};`,
      python: R`
class Solution:
    def findSubstring(self, s: str, words: List[str]) -> List[int]:
        need = {}
        for w in words:
            need[w] = need.get(w, 0) + 1
        m, size = len(words), len(words[0])
        answer = []
        for i in range(len(s) - m * size + 1):
            seen = {}
            used = 0
            while used < m:
                piece = s[i + used * size:i + (used + 1) * size]
                seen[piece] = seen.get(piece, 0) + 1
                if seen[piece] > need.get(piece, 0):   # unknown or too many
                    break
                used += 1
            if used == m:
                answer.append(i)
        return answer`,
      java: R`
class Solution {
    public List<Integer> findSubstring(String s, String[] words) {
        Map<String, Integer> need = new HashMap<>();
        for (String w : words) need.merge(w, 1, Integer::sum);
        int m = words.length, len = words[0].length();
        List<Integer> answer = new ArrayList<>();
        for (int i = 0; i + m * len <= s.length(); i++) {
            Map<String, Integer> seen = new HashMap<>();
            int used = 0;
            while (used < m) {
                String piece = s.substring(i + used * len, i + (used + 1) * len);
                if (seen.merge(piece, 1, Integer::sum) > need.getOrDefault(piece, 0)) break;
                used++;
            }
            if (used == m) answer.add(i);
        }
        return answer;
    }
}`,
      javascript: R`
var findSubstring = function(s, words) {
    const need = new Map();
    for (const w of words) need.set(w, (need.get(w) || 0) + 1);
    const m = words.length, len = words[0].length, answer = [];
    for (let i = 0; i + m * len <= s.length; i++) {
        const seen = new Map();
        let used = 0;
        while (used < m) {
            const piece = s.slice(i + used * len, i + (used + 1) * len);
            seen.set(piece, (seen.get(piece) || 0) + 1);
            if (seen.get(piece) > (need.get(piece) || 0)) break;   // unknown or too many
            used++;
        }
        if (used === m) answer.push(i);
    }
    return answer;
};`,
    },
  },
  optimize: [
    "Bottleneck: almost the same pieces are counted again for starts i and i + L.",
    "Observation: for a fixed offset, s is just a list of words, and we need a window of exactly these words.",
    "An unknown word empties the window. A surplus word only requires removing words from the left until its count fits again.",
  ],
  optimized: {
    idea: "For each offset below the word length, slide a window one word at a time, keeping counts that never exceed what is needed.",
    structures: "A map of needed counts and a map of counts inside the current window.",
    steps: ["Count each word.", "For each offset 0 to L − 1, set the window start to the offset.", "Read the next piece. If it is unknown, clear the window and start after it.", "Otherwise add it. While it occurs too often, remove the leftmost word.", "When the window holds m words, record its start."],
    trace(s, words) {
      const { frames, add } = recorder();
      const need = count(words), size = words[0].length, out = [];
      for (let offset = 0; offset < size; offset++) {
        const pieces = [];
        for (let i = offset; i + size <= s.length; i += size) pieces.push(s.slice(i, i + size));
        const seen = new Map();
        let left = 0, used = 0;
        pieces.forEach((piece, right) => {
          const show = () => [row(`words from offset ${offset}`, pieces, left <= right ? { left, right } : { right }, Array.from({ length: used }, (_, k) => left + k))];
          if (!need.has(piece)) {
            seen.clear(); used = 0; left = right + 1;
            add("Unknown", `"${piece}" is not in the list, so no block can include it.`, show(), { found: out.length });
            return;
          }
          seen.set(piece, (seen.get(piece) || 0) + 1); used++;
          const surplus = seen.get(piece) > need.get(piece);
          while (seen.get(piece) > need.get(piece)) { seen.set(pieces[left], seen.get(pieces[left]) - 1); left++; used--; }
          const match = used === words.length;
          if (match) out.push(offset + left * size);
          add(match ? "Match" : surplus ? "Too many" : "Add", match ? `The window holds every word. Record index ${offset + left * size}.` : surplus ? `One "${piece}" too many: words were removed from the left.` : `"${piece}" is needed.`, show(), { found: out.length });
        });
      }
      return { frames: frames.length ? frames : [{ action: "Too short", note: "s is shorter than one word.", rows: [row("s", [...s])], vars: {} }], result: out };
    },
    works: "For each offset every word enters the window once and leaves at most once.",
    correct: "Every start index equals offset + k × L for exactly one offset. Within that offset, a word is dropped only when no block starting at it can be valid: either the block would contain an unknown word, or more copies of a word than allowed.",
    time: "O((n + m) × L)", space: "O(m × L)",
    code: {
      cpp: R`
class Solution {
public:
    vector<int> findSubstring(string s, vector<string>& words) {
        unordered_map<string, int> need;
        for (auto& w : words) need[w]++;
        int n = s.size(), m = words.size(), len = words[0].size();
        vector<int> answer;
        for (int offset = 0; offset < len; offset++) {
            unordered_map<string, int> seen;
            int left = offset, used = 0;
            for (int right = offset; right + len <= n; right += len) {
                string piece = s.substr(right, len);
                if (!need.count(piece)) {                 // no block can cross it
                    seen.clear();
                    used = 0;
                    left = right + len;
                    continue;
                }
                seen[piece]++;
                used++;
                while (seen[piece] > need[piece]) {       // remove from the left
                    seen[s.substr(left, len)]--;
                    left += len;
                    used--;
                }
                if (used == m) answer.push_back(left);
            }
        }
        return answer;
    }
};`,
      python: R`
class Solution:
    def findSubstring(self, s: str, words: List[str]) -> List[int]:
        need = {}
        for w in words:
            need[w] = need.get(w, 0) + 1
        m, size = len(words), len(words[0])
        answer = []
        for offset in range(size):
            seen = {}
            left, used = offset, 0
            for right in range(offset, len(s) - size + 1, size):
                piece = s[right:right + size]
                if piece not in need:               # no block can cross it
                    seen.clear()
                    used = 0
                    left = right + size
                    continue
                seen[piece] = seen.get(piece, 0) + 1
                used += 1
                while seen[piece] > need[piece]:    # remove from the left
                    seen[s[left:left + size]] -= 1
                    left += size
                    used -= 1
                if used == m:
                    answer.append(left)
        return answer`,
      java: R`
class Solution {
    public List<Integer> findSubstring(String s, String[] words) {
        Map<String, Integer> need = new HashMap<>();
        for (String w : words) need.merge(w, 1, Integer::sum);
        int m = words.length, len = words[0].length();
        List<Integer> answer = new ArrayList<>();
        for (int offset = 0; offset < len; offset++) {
            Map<String, Integer> seen = new HashMap<>();
            int left = offset, used = 0;
            for (int right = offset; right + len <= s.length(); right += len) {
                String piece = s.substring(right, right + len);
                if (!need.containsKey(piece)) {            // no block can cross it
                    seen.clear();
                    used = 0;
                    left = right + len;
                    continue;
                }
                seen.merge(piece, 1, Integer::sum);
                used++;
                while (seen.get(piece) > need.get(piece)) { // remove from the left
                    seen.merge(s.substring(left, left + len), -1, Integer::sum);
                    left += len;
                    used--;
                }
                if (used == m) answer.add(left);
            }
        }
        return answer;
    }
}`,
      javascript: R`
var findSubstring = function(s, words) {
    const need = new Map();
    for (const w of words) need.set(w, (need.get(w) || 0) + 1);
    const m = words.length, len = words[0].length, answer = [];
    for (let offset = 0; offset < len; offset++) {
        const seen = new Map();
        let left = offset, used = 0;
        for (let right = offset; right + len <= s.length; right += len) {
            const piece = s.slice(right, right + len);
            if (!need.has(piece)) {                        // no block can cross it
                seen.clear();
                used = 0;
                left = right + len;
                continue;
            }
            seen.set(piece, (seen.get(piece) || 0) + 1);
            used++;
            while (seen.get(piece) > need.get(piece)) {    // remove from the left
                const first = s.slice(left, left + len);
                seen.set(first, seen.get(first) - 1);
                left += len;
                used--;
            }
            if (used === m) answer.push(left);
        }
    }
    return answer;
};`,
    },
  },
  dryTable: {
    caption: "s = \"barfoofoobarthefoobarman\", words = [\"bar\",\"foo\",\"the\"], offset 0. Offsets 1 and 2 find nothing.",
    head: ["Index", "Piece", "Window after the step", "Record"],
    rows: [["0", "bar", "bar", "—"], ["3", "foo", "bar foo", "—"], ["6", "foo (too many)", "foo", "—"], ["9", "bar", "foo bar", "—"], ["12", "the", "foo bar the", "6"], ["15", "foo (too many)", "bar the foo", "9"], ["18", "bar (too many)", "the foo bar", "12"], ["21", "man (unknown)", "empty", "—"]],
  },
  complexity: [
    "There are L offsets and about n / L pieces for each, so about n pieces in total. Cutting and hashing one piece costs O(L).",
    "Counting the words at the start costs O(m × L), which is also the memory the maps need.",
  ],
  edges: ["s shorter than one block.", "Duplicate words.", "Overlapping answers.", "A block that starts at an offset other than 0."],
  tests: [
    ["s too short", ["fo", ["foo"]], []],
    ["Duplicate needed twice", ["aaa", ["a", "a"]], [0, 1]],
    ["Offset other than 0", ["xfoobar", ["foo", "bar"]], [1]],
    ["Block at the very end", ["ab", ["a", "b"]], [0]],
    ["Surplus then match", ["aab", ["a", "b"]], [1]],
    ["Wrong counts", ["aab", ["a", "b", "b"]], []],
  ],
  mistakes: [
    "Keeping a set of words instead of counts. With words [\"a\",\"b\",\"b\"] the string \"aab\" is accepted at index 0, but it has the wrong number of each.",
    "Reading only from offset 0. For \"xfoobar\" with [\"foo\",\"bar\"] nothing is found, although the answer is [1].",
    "Clearing the whole window when a word appears once too often. For \"aab\" with [\"a\",\"b\"] this loses the match at index 1.",
    "Looping while right + L < n instead of <=. For \"ab\" with [\"a\",\"b\"] the last word is never read.",
  ],
  takeaway: "Equal word lengths turn one hard string problem into L ordinary sliding windows.",
  interview: "“Since all words have length L, I try L offsets. For each, I slide a window of whole words and keep counts. An unknown word resets the window; a surplus word shrinks it from the left. That is O((n + m) × L).”",
  interviewer: {
    testing: "Seeing that equal lengths remove the need to search for word boundaries, and managing two count maps without errors.",
    followUps: [
      "Why would this method fail if the words had different lengths?",
      "Can you avoid building a new string for every piece? (Map each word to a number, or use a rolling hash, and handle collisions.)",
      "How would you return only the first match?",
    ],
  },
  patternGuide: {
    clues: ["Pieces of fixed length, in any order.", "Counts matter, order does not.", "Neighbouring answers share most of their content."],
    when: "The input can be treated as a sequence of equal tokens for each offset.",
    whenNot: "When token lengths differ, so there is no single way to cut the string.",
  },
  practice: "Next, solve Minimum Window Substring, which counts characters in the same spirit.",
  revision: [
    ["Core idea", "One word-sized sliding window per offset."],
    ["Pattern", "Sliding window with frequency maps."],
    ["Key observation", "Only L different ways exist to cut s into words."],
    ["Complexity", "O((n + m) × L) time."],
    ["In interviews", "Explain the offsets before writing code."],
  ],
  edgeArgs: [["fo", ["foo"]], ["aaa", ["a", "a"]], ["xfoobar", ["foo", "bar"]], ["ab", ["a", "b"]], ["aab", ["a", "b"]], ["aab", ["a", "b", "b"]]],
  random: rand => { const len = rand(1, 2); return [word(rand, rand(1, 14)), Array.from({ length: rand(1, 3) }, () => word(rand, len))]; },
},
];
