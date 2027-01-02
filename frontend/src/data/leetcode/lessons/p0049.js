import { row, recorder } from "./frames.js";

const R = String.raw;
const word = (rand, alphabet, min, max) => Array.from({ length: rand(min, max) }, () => alphabet[rand(0, alphabet.length - 1)]).join("");
const show = (strs, i, groups) => [row("words", strs.map(w => w || "\"\""), {}, [i]), ...groups.map((g, k) => row(`group ${k + 1}`, g.map(w => w || "\"\"")))];

export default [
{
  id: 49, pattern: "Canonical key", related: [242, 383, 205],
  name: "groupAnagrams", params: [["strs", "string[]"]], returns: "string[][]", anyOrder: true,
  intro: { learn: "How to invent a key that is identical for every item belonging to the same group.", prerequisites: "Hash maps, and Valid Anagram (question 242).", time: "About 20 minutes on a first try. This is a guide, not a target." },
  problem: "Put the words of a list into groups so that words which are rearrangements of each other are together.",
  understand: [["What is given?", "A list of lowercase words. Words may repeat and may be empty."], ["What must we return?", "A list of groups, each a list of words."], ["Does the order of groups or words matter?", "No. Any order is accepted."], ["What about duplicates?", "Every copy appears in the result."]],
  examples: [
    { args: [["eat", "tea", "tan", "ate", "nat", "bat"]], expected: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]], note: "Three sets of letters give three groups." },
    { args: [[""]], expected: [[""]], note: "An empty word is a group too." },
    { args: [["a"]], expected: [["a"]], note: "One word, one group." },
  ],
  constraints: ["Up to 10,000 words, each up to 100 letters.", "Comparing every pair of words can mean 50 million comparisons.", "Only 26 different letters."],
  hints: ["How do you test whether two words are anagrams?", "Can you compute something from one word alone that all its anagrams share?", "Use that value as the key of a map."],
  question: "What can be computed from a single word that identifies its whole group?",
  observation: "Its 26 letter counts. Anagrams have identical counts and different groups never do.",
  engineer: ["Why is comparing words to each other expensive here?", "What makes a good key: same for the same group, different otherwise?", "If I join counts into text, can two different count lists look alike?", "What happens to the empty word?"],
  brute: {
    idea: "For each word, compare it with the first word of every existing group.",
    structures: "The list of groups.",
    steps: ["Take a word.", "Sort it and compare with each group’s first word, sorted.", "Join the matching group or start a new one."],
    trace(strs) {
      const { frames, add } = recorder();
      const groups = [], sorted = w => [...w].sort().join("");
      strs.forEach((w, i) => {
        let found = groups.find(g => sorted(g[0]) === sorted(w));
        if (found) found.push(w); else { found = [w]; groups.push(found); }
        add(found.length > 1 ? "Join" : "New group", `"${w}" ${found.length > 1 ? `matches "${found[0]}".` : "matches no existing group."}`, show(strs, i, groups));
      });
      return { frames, result: groups };
    },
    works: "Anagrams are equal after sorting, so one representative per group is enough.",
    improve: "With many different groups, each word is compared with almost all of them, sorting again each time.",
    time: "O(n² × k log k), for n words of length k", space: "O(n × k)",
    code: {
      cpp: R`
class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        vector<vector<string>> groups;
        for (const string& word : strs) {
            string a = word;
            sort(a.begin(), a.end());
            bool placed = false;
            for (auto& group : groups) {
                string b = group[0];
                sort(b.begin(), b.end());
                if (a == b) { group.push_back(word); placed = true; break; }
            }
            if (!placed) groups.push_back({word});
        }
        return groups;
    }
};`,
      python: R`
class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        groups = []
        for word in strs:
            for group in groups:
                if sorted(group[0]) == sorted(word):
                    group.append(word)
                    break
            else:                          # no group matched
                groups.append([word])
        return groups`,
      java: R`
class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        List<List<String>> groups = new ArrayList<>();
        for (String word : strs) {
            char[] a = word.toCharArray();
            Arrays.sort(a);
            boolean placed = false;
            for (List<String> group : groups) {
                char[] b = group.get(0).toCharArray();
                Arrays.sort(b);
                if (Arrays.equals(a, b)) { group.add(word); placed = true; break; }
            }
            if (!placed) groups.add(new ArrayList<>(List.of(word)));
        }
        return groups;
    }
}`,
      javascript: R`
var groupAnagrams = function(strs) {
    const sorted = word => [...word].sort().join("");
    const groups = [];
    for (const word of strs) {
        const group = groups.find(g => sorted(g[0]) === sorted(word));
        if (group) group.push(word);
        else groups.push([word]);
    }
    return groups;
};`,
    },
  },
  optimize: ["Bottleneck: searching through the groups.", "Observation: if each group has a key computable from any member, a hash map finds the group directly.", "A sorted word works as the key. Counting letters avoids the sort."],
  optimized: {
    idea: "Build a key from the 26 letter counts and collect words under their key.",
    structures: "A map from key to group.",
    steps: ["For each word, count its letters.", "Join the counts with a separator.", "Append the word to the group for that key.", "Return all groups."],
    trace(strs) {
      const { frames, add } = recorder();
      const map = new Map();
      strs.forEach((w, i) => {
        const count = Array(26).fill(0);
        for (const c of w) count[c.charCodeAt(0) - 97]++;
        const key = count.join(",");
        const isNew = !map.has(key);
        if (isNew) map.set(key, []);
        map.get(key).push(w);
        const readable = [...w].sort().filter((c, k, a) => a.indexOf(c) === k).map(c => `${c}${count[c.charCodeAt(0) - 97]}`).join(" ") || "no letters";
        add(isNew ? "New key" : "Same key", `"${w}" has ${readable}.`, show(strs, i, [...map.values()]));
      });
      return { frames, result: [...map.values()] };
    },
    works: "Each word is read once to build its key, and the map finds its group at once.",
    correct: "Two words get the same key exactly when all 26 counts agree, which is the definition of an anagram.",
    time: "O(n × (k + 26))", space: "O(n × (k + 26))",
    code: {
      cpp: R`
class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> groups;
        for (const string& word : strs) {
            int count[26] = {0};
            for (char c : word) count[c - 'a']++;
            string key;
            for (int x : count) key += to_string(x) + ',';      // separator matters
            groups[key].push_back(word);
        }
        vector<vector<string>> result;
        for (auto& entry : groups) result.push_back(entry.second);
        return result;
    }
};`,
      python: R`
class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        groups = {}
        for word in strs:
            count = [0] * 26
            for c in word:
                count[ord(c) - ord("a")] += 1
            groups.setdefault(tuple(count), []).append(word)   # a tuple can be a key
        return list(groups.values())`,
      java: R`
class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> groups = new HashMap<>();
        for (String word : strs) {
            int[] count = new int[26];
            for (char c : word.toCharArray()) count[c - 'a']++;
            String key = Arrays.toString(count);                 // includes separators
            groups.computeIfAbsent(key, k -> new ArrayList<>()).add(word);
        }
        return new ArrayList<>(groups.values());
    }
}`,
      javascript: R`
var groupAnagrams = function(strs) {
    const groups = new Map();
    for (const word of strs) {
        const count = new Array(26).fill(0);
        for (const c of word) count[c.charCodeAt(0) - 97]++;
        const key = count.join(",");                             // separator matters
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(word);
    }
    return [...groups.values()];
};`,
    },
  },
  dryTable: { caption: "strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]. Keys are shown as the non-zero counts.", head: ["Word", "Counts", "Group after adding"], rows: [["eat", "a1 e1 t1", "eat"], ["tea", "a1 e1 t1", "eat tea"], ["tan", "a1 n1 t1", "tan"], ["ate", "a1 e1 t1", "eat tea ate"], ["nat", "a1 n1 t1", "tan nat"], ["bat", "a1 b1 t1", "bat"]] },
  alternative: "Using the sorted word as the key is shorter to write and costs O(n × k log k). With words of at most 100 letters, either is a reasonable choice.",
  complexity: ["Each word costs k steps to count and 26 to turn into a key.", "The map stores every word once plus one key per group."],
  edges: ["One word.", "Empty words.", "Duplicate words.", "All words in one group."],
  tests: [["Duplicates", [["ab", "ab"]], [["ab", "ab"]]], ["Two empty words", [["", ""]], [["", ""]]], ["Equal code sums", [["ad", "bc"]], [["ad"], ["bc"]]], ["Same letters, other counts", [["aab", "abb"]], [["aab"], ["abb"]]]],
  mistakes: ["Keying by the sum of character codes. \"ad\" and \"bc\" land in the same group.", "Keying by the set of letters. \"aab\" and \"abb\" are merged.", "Joining counts with no separator. A word with one a and eleven b’s gives the same text as one with eleven a’s and one b.", "Using a list as a dictionary key in Python, or an array as a Map key in JavaScript. The first raises an error; the second compares identity, so nothing ever matches."],
  takeaway: "Find a canonical key, then let the map do the grouping.",
  interview: "“I build a key from each word’s letter counts and append the word to that key’s list. That is linear in the total number of characters, plus 26 per word.”",
  interviewer: { testing: "Designing a correct key and reasoning about collisions, not just using a map.", followUps: ["Compare the sorted-word key with the count key.", "How would you handle Unicode words?", "How would you group a list too large for one machine? (Partition by key.)"] },
  patternGuide: { clues: ["“Group items that are equivalent”.", "Equivalence ignores something, such as order."], when: "You can compute one representative form from each item on its own.", whenNot: "When similarity is not transitive, for example “differs by one letter”." },
  practice: "Apply the same idea to group strings by a shifting pattern, such as \"abc\" and \"bcd\".",
  revision: [["Core idea", "Same key, same group."], ["Pattern", "Hash map with a canonical key."], ["Key observation", "Letter counts identify an anagram class."], ["Complexity", "O(n × (k + 26))."], ["In interviews", "Explain why your key cannot collide."]],
  edgeArgs: [[["ab", "ab"]], [["", ""]], [["ad", "bc"]], [["aab", "abb"]]],
  random: rand => [Array.from({ length: rand(1, 6) }, () => word(rand, "abc", 0, 3))],
},
];
