import { row, recorder } from "./frames.js";

const R = String.raw;
const show = text => [...text].map(c => (c === " " ? "·" : c));
const isLetterOrDigit = c => /[a-z0-9]/i.test(c);

export default [
{
  id: 125, pattern: "Two pointers from both ends", related: [151, 58, 11],
  name: "isPalindrome", params: [["s", "string"]], returns: "bool",
  intro: {
    learn: "How to compare a string from both ends while skipping characters that do not count. This is the first step into the two-pointer pattern.",
    prerequisites: "Loops, string indexing, and changing a letter to lower case.",
    time: "About 15 to 25 minutes on a first try. This is a guide, not a target.",
  },
  problem: "You get a string. Keep only its letters and digits, and ignore the difference between capital and small letters. Does the result read the same forwards and backwards?",
  understand: [
    ["What is given?", "s, a string that may hold letters, digits, spaces and punctuation."],
    ["What must we find?", "true or false."],
    ["What does the output mean?", "true means the cleaned text is a palindrome: it reads the same in both directions."],
    ["The rules", "Letters and digits count. Everything else is ignored. 'A' and 'a' are equal. A text with nothing left after cleaning counts as a palindrome."],
  ],
  examples: [
    { args: ["A man, a plan, a canal: Panama"], expected: true, note: "Cleaned, it is amanaplanacanalpanama, which reads the same both ways." },
    { args: ["race a car"], expected: false, note: "Cleaned, it is raceacar. Backwards it is racaecar, which is different." },
    { args: [" "], expected: true, note: "Nothing is left after cleaning, and an empty text is a palindrome." },
  ],
  constraints: [
    "Length from 1 to 200,000: comparing every character with every other is not needed and would be too slow.",
    "Only printable ASCII characters: you do not need to handle accents or emoji.",
  ],
  hints: [
    "What would the text look like after removing everything that does not count?",
    "A palindrome's first character equals its last, its second equals its second-last, and so on.",
    "Can two positions, one at each end, skip the unwanted characters without building a new string?",
  ],
  question: "Which pairs of characters must be equal?",
  observation: "Only mirror positions of the cleaned text matter. The first useful character on the left must match the first useful character on the right.",
  engineer: [
    "Does a digit count? Does an underscore?",
    "What happens if the whole string is punctuation?",
    "Do I really need to keep a cleaned copy?",
    "How do I stop two pointers from crossing or running off the string?",
  ],
  brute: {
    idea: "Build the cleaned string, reverse a copy, and check whether the two are equal.",
    steps: ["Go through s.", "Keep each letter or digit, in lower case.", "Reverse the cleaned text.", "Compare it with the original cleaned text."],
    trace(s) {
      const { frames, add } = recorder();
      let clean = "";
      [...s].forEach((c, i) => {
        const keep = isLetterOrDigit(c);
        if (keep) clean += c.toLowerCase();
        add(keep ? "Keep" : "Skip", keep ? `"${c}" counts, so add "${c.toLowerCase()}".` : `"${c === " " ? "space" : c}" is not a letter or digit.`, [row("s", show(s), { i }, [i]), row("cleaned", [...clean])]);
      });
      const reversed = [...clean].reverse().join("");
      add("Compare", clean === reversed ? "The cleaned text equals its reverse." : "The cleaned text differs from its reverse.", [row("cleaned", [...clean]), row("reversed", [...reversed])]);
      return { frames, result: clean === reversed };
    },
    works: "It is a direct translation of the definition of a palindrome, so it is easy to trust.",
    improve: "It is already fast, but it stores two extra copies of the text.",
    time: "O(n)", space: "O(n)",
    code: {
      cpp: R`
class Solution {
public:
    bool isPalindrome(string s) {
        string clean;
        for (unsigned char c : s)
            if (isalnum(c)) clean += tolower(c);     // keep letters and digits
        string reversed(clean.rbegin(), clean.rend());
        return clean == reversed;
    }
};`,
      python: R`
class Solution:
    def isPalindrome(self, s: str) -> bool:
        clean = "".join(c.lower() for c in s if c.isalnum())   # letters and digits
        return clean == clean[::-1]`,
      java: R`
class Solution {
    public boolean isPalindrome(String s) {
        StringBuilder clean = new StringBuilder();
        for (char c : s.toCharArray())
            if (Character.isLetterOrDigit(c)) clean.append(Character.toLowerCase(c));
        String forward = clean.toString();
        return forward.equals(clean.reverse().toString());
    }
}`,
      javascript: R`
var isPalindrome = function(s) {
    const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");   // letters and digits
    return clean === [...clean].reverse().join("");
};`,
    },
  },
  optimize: [
    "Bottleneck: memory. The cleaned copy and its reverse can each be as long as s.",
    "Reuse: the characters we need are already in s. We only have to find them in mirror order.",
    "One position starting at the left and one at the right can find each mirror pair and compare it at once.",
    "Bonus: the first mismatch ends the work immediately, with no need to clean the rest.",
  ],
  optimized: {
    idea: "Put one pointer at each end. Skip anything that is not a letter or digit, compare the two characters, and move inward.",
    structures: "None. Two integer positions are enough.",
    steps: ["Set left = 0 and right = last index.", "While left < right: if s[left] does not count, move left forward.", "Otherwise, if s[right] does not count, move right back.", "Otherwise compare in lower case. If different, return false; else move both.", "If the pointers meet or cross, return true."],
    trace(s) {
      const { frames, add } = recorder();
      let l = 0, r = s.length - 1;
      const look = () => [row("s", show(s), { left: l, right: r }, [l, r])];
      while (l < r) {
        if (!isLetterOrDigit(s[l])) { add("Skip left", `"${s[l] === " " ? "space" : s[l]}" does not count.`, look()); l++; continue; }
        if (!isLetterOrDigit(s[r])) { add("Skip right", `"${s[r] === " " ? "space" : s[r]}" does not count.`, look()); r--; continue; }
        const same = s[l].toLowerCase() === s[r].toLowerCase();
        add(same ? "Match" : "Mismatch", same ? `"${s[l]}" and "${s[r]}" are equal ignoring case. Move both inward.` : `"${s[l]}" and "${s[r]}" differ, so the answer is false.`, look());
        if (!same) return { frames, result: false };
        l++; r--;
      }
      add("Done", "The pointers met or crossed with no mismatch.", [row("s", show(s))]);
      return { frames, result: true };
    },
    works: "Each turn of the loop moves at least one pointer inward, so the loop always ends and never revisits a character.",
    correct: "Invariant: every counting character outside the range left..right has already been matched with its mirror. A mismatch therefore proves the text is not a palindrome. If the pointers meet or cross, every pair has matched; a single middle character needs no partner.",
    time: "O(n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    bool isPalindrome(string s) {
        int left = 0, right = s.size() - 1;
        while (left < right) {
            if (!isalnum((unsigned char)s[left])) left++;          // ignore
            else if (!isalnum((unsigned char)s[right])) right--;   // ignore
            else {
                if (tolower((unsigned char)s[left]) != tolower((unsigned char)s[right]))
                    return false;
                left++;
                right--;
            }
        }
        return true;
    }
};`,
      python: R`
class Solution:
    def isPalindrome(self, s: str) -> bool:
        left, right = 0, len(s) - 1
        while left < right:
            if not s[left].isalnum():        # ignore
                left += 1
            elif not s[right].isalnum():     # ignore
                right -= 1
            else:
                if s[left].lower() != s[right].lower():
                    return False
                left += 1
                right -= 1
        return True`,
      java: R`
class Solution {
    public boolean isPalindrome(String s) {
        int left = 0, right = s.length() - 1;
        while (left < right) {
            char a = s.charAt(left), b = s.charAt(right);
            if (!Character.isLetterOrDigit(a)) left++;         // ignore
            else if (!Character.isLetterOrDigit(b)) right--;   // ignore
            else {
                if (Character.toLowerCase(a) != Character.toLowerCase(b)) return false;
                left++;
                right--;
            }
        }
        return true;
    }
}`,
      javascript: R`
var isPalindrome = function(s) {
    const counts = c => /[a-z0-9]/i.test(c);
    let left = 0, right = s.length - 1;
    while (left < right) {
        if (!counts(s[left])) left++;              // ignore
        else if (!counts(s[right])) right--;       // ignore
        else {
            if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
            left++;
            right--;
        }
    }
    return true;
};`,
    },
  },
  dryTable: {
    caption: "The string \"ab, Ba\" (indexes 0 to 5). It is short enough to follow every step.",
    head: ["left", "right", "s[left]", "s[right]", "Decision"],
    rows: [["0", "5", "a", "a", "Match, move both"], ["1", "4", "b", "B", "Match ignoring case, move both"], ["2", "3", ",", "space", "Left does not count, left = 3"], ["3", "3", "-", "-", "Pointers met: return true"]],
  },
  complexity: [
    "Time: left only moves right and right only moves left. Together they move at most n times.",
    "Extra space: two integers, whatever the length of s.",
    "The simple method is also O(n) in time. The two-pointer method improves the memory, not the order of the running time.",
  ],
  edges: ["Only punctuation.", "One character.", "Digits.", "Mixed case."],
  tests: [
    ["Only punctuation", [".,:!"], true],
    ["One character", ["a"], true],
    ["Digit and letter differ", ["0P"], false],
    ["Digits", ["1a2 2A1"], true],
    ["Underscore is ignored", ["ab_a"], true],
    ["Mismatch in the middle", ["abca"], false],
  ],
  mistakes: [
    "Counting only letters. Digits count too: \"0P\" must be false. If your answer is true, you are skipping digits.",
    "Forgetting lower case, so \"Aa\" comes out false.",
    "Using a loop inside the loop to skip characters without checking left < right. On a string of only punctuation the pointer runs off the end. The single if / else if / else form above avoids this.",
    "Using a \"word character\" test such as \\w in JavaScript. It also accepts the underscore, which should be ignored.",
    "In C++, passing a negative char to isalnum or tolower is undefined behaviour. Cast to unsigned char.",
  ],
  takeaway: "Skip what does not count, compare what does, move inward.",
  interview: "“I could clean the string and compare it with its reverse in O(n) time and space. To save memory I use two pointers from the ends, skip non-alphanumeric characters, and compare the rest without case. It stops at the first mismatch and uses O(1) extra space.”",
  interviewer: {
    testing: "Careful index handling, knowing exactly which characters count, and reducing memory without losing clarity.",
    followUps: [
      "Could the string become a palindrome after deleting at most one character? (On the first mismatch, try skipping either side.)",
      "How would you check whether a whole number is a palindrome without turning it into a string?",
      "What changes for non-English text? (Letter tests and case rules need Unicode-aware handling.)",
      "How would you find the longest palindromic substring? (A different technique: expand around each centre.)",
    ],
  },
  patternGuide: {
    clues: ["The answer depends on mirror positions.", "You compare or pair items from opposite ends.", "Extra memory should be constant."],
    when: "Both ends can be processed and one or both can safely be discarded after each step.",
    whenNot: "When matching parts are not mirror positions, for example finding any two equal characters anywhere. A hash set or map fits better.",
  },
  practice: "Next try Valid Palindrome II (680), where you may delete one character. For the two-pointer pattern, see Container With Most Water below.",
  revision: [
    ["Core idea", "Compare useful characters from both ends."],
    ["Pattern", "Two pointers moving toward each other."],
    ["Key observation", "Ignored characters can be skipped without building a new string."],
    ["Complexity", "O(n) time, O(1) extra space."],
    ["In interviews", "Say which characters count before you write any code."],
  ],
  edgeArgs: [[".,:!"], ["a"], ["0P"], ["1a2 2A1"], ["ab_a"], ["abca"], ["ab, Ba"], ["a\"b\\a"]],
  random: rand => { const abc = "aAbB01 ,._\"\\"; const pick = () => abc[rand(0, abc.length - 1)]; const half = Array.from({ length: rand(0, 7) }, pick).join(""); return [(rand(0, 1) ? half + [...half].reverse().join("") : Array.from({ length: rand(1, 12) }, pick).join("")) || "a"]; },
},
];
