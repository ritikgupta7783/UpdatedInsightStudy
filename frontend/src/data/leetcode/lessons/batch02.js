import { row, recorder } from "./frames.js";

const R = String.raw;
const many = (rand, n, low, high) => Array.from({ length: n }, () => rand(low, high));
const word = (rand, alphabet, min, max) => Array.from({ length: rand(min, max) }, () => alphabet[rand(0, alphabet.length - 1)]).join("");
const VALUES = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
const PAIRS = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
const toRoman = n => PAIRS.reduce((out, [v, s]) => { while (n >= v) { out += s; n -= v; } return out; }, "");

export default [
// ───────────────────────── 42 Trapping Rain Water
{
  id: 42, pattern: "Two pointers", related: [135, 238],
  name: "trap", params: [["height", "int[]"]], returns: "int",
  problem: "Each number is the height of a wall of width 1. After rain, water collects in the dips between walls. Return how many units of water are trapped.",
  examples: [
    { args: [[4, 2, 0, 3, 2, 5]], expected: 9, note: "Water above indexes 1 to 4 is 2 + 4 + 1 + 2 = 9." },
    { args: [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]], expected: 6, note: "Several small dips add up to 6." },
  ],
  constraints: ["Up to 20,000 walls: O(n²) is about 400 million steps, so aim for O(n).", "Heights up to 100,000. The total here still fits in a 32-bit integer."],
  hints: ["How much water stands above one single index?", "It depends on the tallest wall on the left and the tallest on the right.", "The smaller of those two decides the level. Move the pointer on the smaller side."],
  question: "What decides the water level above one position?",
  observation: "Water at i = min(tallest on left, tallest on right) − height[i]. If the left wall is the lower one, we can settle the left position without knowing the exact right maximum.",
  brute: {
    idea: "For every index, scan left and right to find the two tallest walls.",
    steps: ["Pick index i.", "Find the tallest wall from 0 to i.", "Find the tallest wall from i to the end.", "Add the smaller of the two minus height[i]."],
    trace(height) {
      const { frames, add } = recorder();
      let total = 0;
      height.forEach((h, i) => {
        const left = Math.max(...height.slice(0, i + 1)), right = Math.max(...height.slice(i));
        const water = Math.min(left, right) - h;
        total += water;
        add("Measure", `Tallest left is ${left}, tallest right is ${right}. Index ${i} holds ${water}.`, [row("height", height, { i }, [i])], { water, total });
      });
      return { frames, result: total };
    },
    works: "Both maximums include the wall at i, so the water can never be negative.",
    improve: "The same maximums are found again for every index.", time: "O(n²)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int trap(vector<int>& height) {
        int total = 0, n = height.size();
        for (int i = 0; i < n; i++) {
            int left = *max_element(height.begin(), height.begin() + i + 1);
            int right = *max_element(height.begin() + i, height.end());
            total += min(left, right) - height[i];    // water above index i
        }
        return total;
    }
};`,
      python: R`
class Solution:
    def trap(self, height: List[int]) -> int:
        total = 0
        for i in range(len(height)):
            left = max(height[:i + 1])
            right = max(height[i:])
            total += min(left, right) - height[i]   # water above index i
        return total`,
      java: R`
class Solution {
    public int trap(int[] height) {
        int total = 0, n = height.length;
        for (int i = 0; i < n; i++) {
            int left = 0, right = 0;
            for (int j = 0; j <= i; j++) left = Math.max(left, height[j]);
            for (int j = i; j < n; j++) right = Math.max(right, height[j]);
            total += Math.min(left, right) - height[i];   // water above index i
        }
        return total;
    }
}`,
      javascript: R`
var trap = function(height) {
    let total = 0;
    for (let i = 0; i < height.length; i++) {
        const left = Math.max(...height.slice(0, i + 1));
        const right = Math.max(...height.slice(i));
        total += Math.min(left, right) - height[i];       // water above index i
    }
    return total;
};`,
    },
  },
  optimized: {
    idea: "Use two pointers from both ends and keep the tallest wall seen on each side.",
    steps: ["Set left and right at the two ends.", "Work on the side whose current wall is lower.", "Update that side's maximum and add maximum − height.", "Move that pointer inward until they meet."],
    trace(height) {
      const { frames, add } = recorder();
      let l = 0, r = height.length - 1, lm = 0, rm = 0, total = 0;
      while (l <= r) {
        const useLeft = height[l] <= height[r], i = useLeft ? l : r;
        if (useLeft) { lm = Math.max(lm, height[l]); total += lm - height[l]; l++; }
        else { rm = Math.max(rm, height[r]); total += rm - height[r]; r--; }
        const max = useLeft ? lm : rm;
        add(useLeft ? "Left side" : "Right side", `The ${useLeft ? "left" : "right"} wall is the lower one. Its side maximum is ${max}, so index ${i} holds ${max - height[i]}.`, [row("height", height, { ...(l < height.length && { l }), ...(r >= 0 && { r }) }, [i])], { leftMax: lm, rightMax: rm, total });
      }
      return { frames, result: total };
    },
    works: "Only the side with the lower wall moves, because its water level is already decided.",
    correct: "When height[l] ≤ height[r], there is a wall on the right at least as tall as every left wall seen so far, so leftMax alone sets the level. The right side is the mirror case.",
    time: "O(n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int trap(vector<int>& height) {
        int l = 0, r = height.size() - 1, leftMax = 0, rightMax = 0, total = 0;
        while (l <= r) {
            if (height[l] <= height[r]) {          // left level is decided
                leftMax = max(leftMax, height[l]);
                total += leftMax - height[l++];
            } else {                               // right level is decided
                rightMax = max(rightMax, height[r]);
                total += rightMax - height[r--];
            }
        }
        return total;
    }
};`,
      python: R`
class Solution:
    def trap(self, height: List[int]) -> int:
        l, r = 0, len(height) - 1
        left_max = right_max = total = 0
        while l <= r:
            if height[l] <= height[r]:       # left level is decided
                left_max = max(left_max, height[l])
                total += left_max - height[l]
                l += 1
            else:                            # right level is decided
                right_max = max(right_max, height[r])
                total += right_max - height[r]
                r -= 1
        return total`,
      java: R`
class Solution {
    public int trap(int[] height) {
        int l = 0, r = height.length - 1, leftMax = 0, rightMax = 0, total = 0;
        while (l <= r) {
            if (height[l] <= height[r]) {          // left level is decided
                leftMax = Math.max(leftMax, height[l]);
                total += leftMax - height[l++];
            } else {                               // right level is decided
                rightMax = Math.max(rightMax, height[r]);
                total += rightMax - height[r--];
            }
        }
        return total;
    }
}`,
      javascript: R`
var trap = function(height) {
    let l = 0, r = height.length - 1, leftMax = 0, rightMax = 0, total = 0;
    while (l <= r) {
        if (height[l] <= height[r]) {              // left level is decided
            leftMax = Math.max(leftMax, height[l]);
            total += leftMax - height[l++];
        } else {                                   // right level is decided
            rightMax = Math.max(rightMax, height[r]);
            total += rightMax - height[r--];
        }
    }
    return total;
};`,
    },
  },
  alternative: "Store the left and right maximums in two arrays first. It is O(n) time with O(n) space, and a good step between the two solutions above. A monotonic stack also works.",
  edges: ["Fewer than three walls: 0.", "Only rising or only falling heights: 0.", "Flat ground: 0."],
  mistakes: ["Using the larger maximum instead of the smaller.", "Adding before updating the side maximum, which gives negative water.", "Looking only at direct neighbours."],
  takeaway: "Level = smaller of the two tallest sides. Move the lower side.",
  interview: "“Water at each index is limited by the smaller side maximum. With two pointers, the lower side's level is already known, so I settle it and move on. O(n) time, O(1) space.”",
  practice: "Solve Container With Most Water and compare: what is different?",
  edgeArgs: [[[3]], [[1, 2, 3]], [[5, 0, 5]]],
  random: rand => [many(rand, rand(1, 12), 0, 7)],
},
// ───────────────────────── 13 Roman to Integer
{
  id: 13, pattern: "Scan and compare", related: [12, 58],
  name: "romanToInt", params: [["s", "string"]], returns: "int",
  problem: "Roman numbers use I=1, V=5, X=10, L=50, C=100, D=500, M=1000. Turn a valid Roman numeral into a normal number.",
  examples: [
    { args: ["MCMXCIV"], expected: 1994, note: "M=1000, CM=900, XC=90, IV=4." },
    { args: ["LVIII"], expected: 58, note: "50 + 5 + 3." },
  ],
  constraints: ["Length is at most 15, so speed is not the challenge; the rule is.", "The input is always a valid numeral between 1 and 3999."],
  hints: ["Usually you just add the values.", "When is a symbol subtracted?", "A smaller symbol before a bigger one is subtracted."],
  question: "How can you tell whether a symbol adds or subtracts?",
  observation: "Only compare with the next symbol: smaller than the next means subtract, otherwise add.",
  brute: {
    idea: "Replace each special pair with its value first, then add single symbols.",
    steps: ["Look at two characters.", "If they form a pair such as IV or CM, add its value and skip both.", "Otherwise add one symbol."],
    trace(s) {
      const { frames, add } = recorder();
      const pairs = { IV: 4, IX: 9, XL: 40, XC: 90, CD: 400, CM: 900 };
      let total = 0;
      for (let i = 0; i < s.length; ) {
        const two = s.slice(i, i + 2);
        const size = pairs[two] ? 2 : 1, value = pairs[two] ?? VALUES[s[i]];
        total += value;
        add(size === 2 ? "Pair" : "Single", `${s.slice(i, i + size)} is worth ${value}.`, [row("s", [...s], { i }, size === 2 ? [i, i + 1] : [i])], { total });
        i += size;
      }
      return { frames, result: total };
    },
    works: "The table of six pairs covers every subtraction case in Roman numerals.",
    improve: "It works, but you must remember and store all six pairs.", time: "O(n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int romanToInt(string s) {
        map<string, int> value = {{"I",1},{"V",5},{"X",10},{"L",50},{"C",100},{"D",500},{"M",1000},
            {"IV",4},{"IX",9},{"XL",40},{"XC",90},{"CD",400},{"CM",900}};
        int total = 0, i = 0;
        while (i < s.size()) {
            int size = (i + 1 < s.size() && value.count(s.substr(i, 2))) ? 2 : 1;
            total += value[s.substr(i, size)];       // pair first, else single
            i += size;
        }
        return total;
    }
};`,
      python: R`
class Solution:
    def romanToInt(self, s: str) -> int:
        value = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000,
                 "IV": 4, "IX": 9, "XL": 40, "XC": 90, "CD": 400, "CM": 900}
        total = i = 0
        while i < len(s):
            size = 2 if i + 1 < len(s) and s[i:i + 2] in value else 1
            total += value[s[i:i + size]]     # pair first, else single
            i += size
        return total`,
      java: R`
class Solution {
    public int romanToInt(String s) {
        Map<String, Integer> value = new HashMap<>();
        String[] keys = {"I","V","X","L","C","D","M","IV","IX","XL","XC","CD","CM"};
        int[] nums = {1,5,10,50,100,500,1000,4,9,40,90,400,900};
        for (int k = 0; k < keys.length; k++) value.put(keys[k], nums[k]);
        int total = 0, i = 0;
        while (i < s.length()) {
            int size = (i + 1 < s.length() && value.containsKey(s.substring(i, i + 2))) ? 2 : 1;
            total += value.get(s.substring(i, i + size));   // pair first, else single
            i += size;
        }
        return total;
    }
}`,
      javascript: R`
var romanToInt = function(s) {
    const value = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000,
                    IV: 4, IX: 9, XL: 40, XC: 90, CD: 400, CM: 900 };
    let total = 0, i = 0;
    while (i < s.length) {
        const size = i + 1 < s.length && value[s.slice(i, i + 2)] ? 2 : 1;
        total += value[s.slice(i, i + size)];               // pair first, else single
        i += size;
    }
    return total;
};`,
    },
  },
  optimized: {
    idea: "Walk once. Subtract a value when the next symbol is bigger, otherwise add it.",
    steps: ["Start at 0.", "Read the current value and the next one.", "If current < next, subtract; else add."],
    trace(s) {
      const { frames, add } = recorder();
      let total = 0;
      [...s].forEach((c, i) => {
        const minus = i + 1 < s.length && VALUES[c] < VALUES[s[i + 1]];
        total += minus ? -VALUES[c] : VALUES[c];
        add(minus ? "Subtract" : "Add", minus ? `${c} (${VALUES[c]}) stands before the bigger ${s[i + 1]}, so subtract it.` : `${c} (${VALUES[c]}) is not before a bigger symbol, so add it.`, [row("s", [...s], { i }, [i])], { total });
      });
      return { frames, result: total };
    },
    works: "One comparison replaces the whole table of pairs.",
    correct: "In a valid numeral a smaller symbol appears before a bigger one only in a subtraction pair. Subtracting it and then adding the bigger one gives the pair's value.",
    time: "O(n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int romanToInt(string s) {
        unordered_map<char, int> value = {{'I',1},{'V',5},{'X',10},{'L',50},{'C',100},{'D',500},{'M',1000}};
        int total = 0;
        for (int i = 0; i < s.size(); i++) {
            int current = value[s[i]];
            if (i + 1 < s.size() && current < value[s[i + 1]]) total -= current;  // as in IV
            else total += current;
        }
        return total;
    }
};`,
      python: R`
class Solution:
    def romanToInt(self, s: str) -> int:
        value = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}
        total = 0
        for i, symbol in enumerate(s):
            current = value[symbol]
            if i + 1 < len(s) and current < value[s[i + 1]]:
                total -= current        # as in IV
            else:
                total += current
        return total`,
      java: R`
class Solution {
    public int romanToInt(String s) {
        Map<Character, Integer> value = Map.of('I',1,'V',5,'X',10,'L',50,'C',100,'D',500,'M',1000);
        int total = 0;
        for (int i = 0; i < s.length(); i++) {
            int current = value.get(s.charAt(i));
            if (i + 1 < s.length() && current < value.get(s.charAt(i + 1))) total -= current;  // as in IV
            else total += current;
        }
        return total;
    }
}`,
      javascript: R`
var romanToInt = function(s) {
    const value = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let total = 0;
    for (let i = 0; i < s.length; i++) {
        const current = value[s[i]];
        if (i + 1 < s.length && current < value[s[i + 1]]) total -= current;   // as in IV
        else total += current;
    }
    return total;
};`,
    },
  },
  edges: ["One symbol.", "Repeated symbols such as III.", "Several subtraction pairs, such as CMXCIV."],
  mistakes: ["Reading past the last character when checking the next one.", "Comparing letters alphabetically instead of by value.", "Subtracting the bigger symbol."],
  takeaway: "Smaller before bigger means minus.",
  interview: "“I add each symbol's value, but subtract it if the next symbol is larger. One pass with a fixed lookup table.”",
  practice: "Now do the reverse: problem 12.",
  edgeArgs: [["I"], ["MMMCMXCIX"]],
  random: rand => [toRoman(rand(1, 3999))],
},
// ───────────────────────── 12 Integer to Roman
{
  id: 12, pattern: "Greedy", related: [13, 14],
  name: "intToRoman", params: [["num", "int"]], returns: "string",
  problem: "Turn a number from 1 to 3999 into a Roman numeral.",
  examples: [
    { args: [1994], expected: "MCMXCIV", note: "1000 + 900 + 90 + 4." },
    { args: [58], expected: "LVIII", note: "50 + 5 + 3." },
  ],
  constraints: ["1 ≤ num ≤ 3999, so the output is short (at most 15 characters).", "No zero and no negative numbers in Roman numerals."],
  hints: ["Which symbol would you write first for 1994?", "Treat CM, CD, XC, XL, IX and IV as symbols too.", "Take the biggest value that fits, and repeat."],
  question: "Can we always take the biggest piece that fits?",
  observation: "With the six subtraction pairs added to the list, taking the largest value first always gives the correct numeral.",
  brute: {
    idea: "Split the number into thousands, hundreds, tens and ones, and look each digit up in its own table.",
    steps: ["Prepare a table of ten strings for each place.", "Take each digit of num.", "Join the four strings."],
    trace(num) {
      const { frames, add } = recorder();
      const digits = [Math.floor(num / 1000), Math.floor(num / 100) % 10, Math.floor(num / 10) % 10, num % 10];
      const names = ["thousands", "hundreds", "tens", "ones"];
      let out = "";
      digits.forEach((d, i) => {
        const part = toRoman(d * 10 ** (3 - i));
        out += part;
        add("Look up", `The ${names[i]} digit is ${d}, written as "${part}".`, [row("digits (thousands to ones)", digits, { i }, [i])], { output: out });
      });
      return { frames, result: out };
    },
    works: "All the hard cases are typed into the tables, so the code only reads digits.",
    improve: "It is fast, but the tables are long and easy to type wrong.", time: "O(1) (num is at most 3999)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    string intToRoman(int num) {
        string th[] = {"","M","MM","MMM"};
        string hu[] = {"","C","CC","CCC","CD","D","DC","DCC","DCCC","CM"};
        string te[] = {"","X","XX","XXX","XL","L","LX","LXX","LXXX","XC"};
        string on[] = {"","I","II","III","IV","V","VI","VII","VIII","IX"};
        return th[num / 1000] + hu[num / 100 % 10] + te[num / 10 % 10] + on[num % 10];
    }
};`,
      python: R`
class Solution:
    def intToRoman(self, num: int) -> str:
        th = ["", "M", "MM", "MMM"]
        hu = ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"]
        te = ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"]
        on = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"]
        return th[num // 1000] + hu[num // 100 % 10] + te[num // 10 % 10] + on[num % 10]`,
      java: R`
class Solution {
    public String intToRoman(int num) {
        String[] th = {"","M","MM","MMM"};
        String[] hu = {"","C","CC","CCC","CD","D","DC","DCC","DCCC","CM"};
        String[] te = {"","X","XX","XXX","XL","L","LX","LXX","LXXX","XC"};
        String[] on = {"","I","II","III","IV","V","VI","VII","VIII","IX"};
        return th[num / 1000] + hu[num / 100 % 10] + te[num / 10 % 10] + on[num % 10];
    }
}`,
      javascript: R`
var intToRoman = function(num) {
    const th = ["","M","MM","MMM"];
    const hu = ["","C","CC","CCC","CD","D","DC","DCC","DCCC","CM"];
    const te = ["","X","XX","XXX","XL","L","LX","LXX","LXXX","XC"];
    const on = ["","I","II","III","IV","V","VI","VII","VIII","IX"];
    return th[Math.floor(num / 1000)] + hu[Math.floor(num / 100) % 10] + te[Math.floor(num / 10) % 10] + on[num % 10];
};`,
    },
  },
  optimized: {
    idea: "Keep one list of 13 values from large to small. Take each value while it still fits.",
    steps: ["Go through the values from 1000 down to 1.", "While num is at least the value, append its symbol and subtract."],
    trace(num) {
      const { frames, add } = recorder();
      const values = PAIRS.map(p => p[0]);
      let out = "";
      add("Start", `We need to write ${num}.`, [row("values", values)], { num });
      PAIRS.forEach(([v, sym], i) => {
        while (num >= v) {
          num -= v; out += sym;
          add("Take", `${v} fits. Write ${sym}; ${num} remains.`, [row("values", values, { i }, [i])], { num, output: out });
        }
      });
      return { frames, result: out };
    },
    works: "The order of the list does the work. The while loop handles repeats such as III.",
    correct: "Each step uses the largest Roman piece not above what remains, which is exactly how the standard form is defined once the subtraction pairs are included.",
    time: "O(1) (at most a fixed number of steps)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    string intToRoman(int num) {
        int values[] = {1000,900,500,400,100,90,50,40,10,9,5,4,1};
        string symbols[] = {"M","CM","D","CD","C","XC","L","XL","X","IX","V","IV","I"};
        string result;
        for (int i = 0; i < 13; i++)
            while (num >= values[i]) {      // take the biggest piece that fits
                result += symbols[i];
                num -= values[i];
            }
        return result;
    }
};`,
      python: R`
class Solution:
    def intToRoman(self, num: int) -> str:
        pairs = [(1000,"M"),(900,"CM"),(500,"D"),(400,"CD"),(100,"C"),(90,"XC"),
                 (50,"L"),(40,"XL"),(10,"X"),(9,"IX"),(5,"V"),(4,"IV"),(1,"I")]
        result = ""
        for value, symbol in pairs:
            while num >= value:       # take the biggest piece that fits
                result += symbol
                num -= value
        return result`,
      java: R`
class Solution {
    public String intToRoman(int num) {
        int[] values = {1000,900,500,400,100,90,50,40,10,9,5,4,1};
        String[] symbols = {"M","CM","D","CD","C","XC","L","XL","X","IX","V","IV","I"};
        StringBuilder result = new StringBuilder();
        for (int i = 0; i < values.length; i++)
            while (num >= values[i]) {      // take the biggest piece that fits
                result.append(symbols[i]);
                num -= values[i];
            }
        return result.toString();
    }
}`,
      javascript: R`
var intToRoman = function(num) {
    const pairs = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],
                   [50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
    let result = "";
    for (const [value, symbol] of pairs)
        while (num >= value) {              // take the biggest piece that fits
            result += symbol;
            num -= value;
        }
    return result;
};`,
    },
  },
  edges: ["1 → I.", "3999 → MMMCMXCIX.", "Numbers with a 4 or 9, such as 49 → XLIX."],
  mistakes: ["Leaving out the pairs and producing IIII.", "Using if instead of while for repeated symbols.", "Listing values in the wrong order."],
  takeaway: "13 values, biggest first, repeat while it fits.",
  interview: "“I treat the six subtractive forms as symbols and greedily take the largest value that fits. The input range is bounded, so it is constant time.”",
  practice: "Why would greedy fail if the pairs were missing from the list?",
  edgeArgs: [[1], [3999], [49]],
  random: rand => [rand(1, 3999)],
},
// ───────────────────────── 58 Length of Last Word
{
  id: 58, pattern: "Scan from the end", related: [151, 14],
  name: "lengthOfLastWord", params: [["s", "string"]], returns: "int",
  problem: "The text has words separated by spaces, possibly with extra spaces at either end. Return the number of letters in the last word.",
  examples: [
    { args: ["fly me  to   "], expected: 2, note: "The last word is “to”. Spaces after it do not count." },
    { args: ["Hello World"], expected: 5, note: "“World” has 5 letters." },
  ],
  constraints: ["Length up to 10,000.", "Only English letters and spaces.", "There is at least one word."],
  hints: ["Where is the last word?", "Ignore the spaces at the end first.", "Then count letters until the next space."],
  question: "Do we need to look at the whole text?",
  observation: "Only the end matters. Walking backwards finds the last word immediately.",
  brute: {
    idea: "Split the text into words, then take the length of the last one.",
    steps: ["Split at spaces.", "Ignore empty pieces.", "Return the length of the last word."],
    trace(s) {
      const { frames, add } = recorder();
      const words = s.split(" ").filter(Boolean);
      words.forEach((w, i) => add("Word found", `"${w}" is word number ${i + 1}.`, [row("words", words.slice(0, i + 1), {}, [i])]));
      const result = words[words.length - 1].length;
      add("Answer", `The last word is "${words[words.length - 1]}" with length ${result}.`, [row("words", words, {}, [words.length - 1])], { result });
      return { frames, result };
    },
    works: "Splitting does the space handling for us.",
    improve: "It builds every word, though only the last one is needed.", time: "O(n)", space: "O(n)",
    code: {
      cpp: R`
class Solution {
public:
    int lengthOfLastWord(string s) {
        stringstream stream(s);
        string word, last;
        while (stream >> word) last = word;   // >> skips extra spaces
        return last.size();
    }
};`,
      python: R`
class Solution:
    def lengthOfLastWord(self, s: str) -> int:
        words = s.split()          # split() ignores extra spaces
        return len(words[-1])`,
      java: R`
class Solution {
    public int lengthOfLastWord(String s) {
        String[] words = s.trim().split("\\s+");   // trim, then split on spaces
        return words[words.length - 1].length();
    }
}`,
      javascript: R`
var lengthOfLastWord = function(s) {
    const words = s.trim().split(/\s+/);       // trim, then split on spaces
    return words[words.length - 1].length;
};`,
    },
  },
  optimized: {
    idea: "Start at the end. Skip spaces, then count letters.",
    steps: ["Set i to the last index.", "Move left while you see spaces.", "Count while you see letters.", "Return the count."],
    trace(s) {
      const { frames, add } = recorder();
      let i = s.length - 1, length = 0;
      while (i >= 0 && s[i] === " ") { add("Skip space", "A trailing space is not part of a word.", [row("s", [...s], { i }, [i])], { length }); i--; }
      while (i >= 0 && s[i] !== " ") { length++; add("Count", `"${s[i]}" is part of the last word.`, [row("s", [...s], { i }, [i])], { length }); i--; }
      return { frames, result: length };
    },
    works: "The first loop finds where the last word ends; the second measures it.",
    correct: "After skipping trailing spaces, the letters up to the previous space (or the start) are exactly the last word.",
    time: "O(n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int lengthOfLastWord(string s) {
        int i = s.size() - 1, length = 0;
        while (i >= 0 && s[i] == ' ') i--;           // skip trailing spaces
        while (i >= 0 && s[i] != ' ') { length++; i--; }
        return length;
    }
};`,
      python: R`
class Solution:
    def lengthOfLastWord(self, s: str) -> int:
        i, length = len(s) - 1, 0
        while i >= 0 and s[i] == " ":     # skip trailing spaces
            i -= 1
        while i >= 0 and s[i] != " ":
            length += 1
            i -= 1
        return length`,
      java: R`
class Solution {
    public int lengthOfLastWord(String s) {
        int i = s.length() - 1, length = 0;
        while (i >= 0 && s.charAt(i) == ' ') i--;    // skip trailing spaces
        while (i >= 0 && s.charAt(i) != ' ') { length++; i--; }
        return length;
    }
}`,
      javascript: R`
var lengthOfLastWord = function(s) {
    let i = s.length - 1, length = 0;
    while (i >= 0 && s[i] === " ") i--;              // skip trailing spaces
    while (i >= 0 && s[i] !== " ") { length++; i--; }
    return length;
};`,
    },
  },
  edges: ["Only one word.", "Many trailing spaces.", "Leading spaces before a single word."],
  mistakes: ["Counting trailing spaces.", "Reading index −1.", "Splitting at single spaces and returning the length of an empty piece."],
  takeaway: "Skip spaces from the back, then count.",
  interview: "“Only the last word matters, so I scan backwards: skip spaces, count letters. Constant extra space.”",
  practice: "Return the last word itself instead of its length.",
  edgeArgs: [["a"], ["   a   "]],
  random: rand => [`${word(rand, "ab ", 0, 10)}${word(rand, "xy", 1, 3)}${word(rand, " ", 0, 3)}`],
},
// ───────────────────────── 14 Longest Common Prefix
{
  id: 14, pattern: "Vertical scan", related: [58, 28],
  name: "longestCommonPrefix", params: [["strs", "string[]"]], returns: "string",
  problem: "Given a list of words, return the longest beginning that all of them share. If there is none, return an empty string.",
  examples: [
    { args: [["flower", "flow", "flight"]], expected: "fl", note: "The third letter differs: o, o, i." },
    { args: [["dog", "racecar", "car"]], expected: "", note: "The first letters already differ." },
  ],
  constraints: ["Up to 200 words, each up to 200 characters: at most 40,000 characters in total.", "Words may be empty."],
  hints: ["The answer cannot be longer than the shortest word.", "Compare the first letter of every word, then the second.", "Stop at the first difference or end of a word."],
  question: "Where exactly does the common part end?",
  observation: "It ends at the first position where some word is too short or has a different letter.",
  brute: {
    idea: "Start with the first word as the prefix and cut it until each other word starts with it.",
    steps: ["prefix = first word.", "Take the next word.", "While it does not start with prefix, remove the last letter.", "Return what is left."],
    trace(strs) {
      const { frames, add } = recorder();
      let prefix = strs[0];
      add("Start", `Begin with "${prefix}".`, [row("strs", strs, {}, [0])], { prefix });
      for (let i = 1; i < strs.length; i++) {
        while (!strs[i].startsWith(prefix)) {
          prefix = prefix.slice(0, -1);
          add("Shorten", `"${strs[i]}" does not start with it. Cut to "${prefix}".`, [row("strs", strs, { i }, [i])], { prefix });
        }
        add("Matches", `"${strs[i]}" starts with "${prefix}".`, [row("strs", strs, { i }, [i])], { prefix });
      }
      return { frames, result: prefix };
    },
    works: "The prefix only gets shorter, and it stays common to every word already checked.",
    improve: "Each cut re-checks the prefix from the beginning.", time: "O(n·m²) in the worst case (n words of length m)", space: "O(m)",
    code: {
      cpp: R`
class Solution {
public:
    string longestCommonPrefix(vector<string>& strs) {
        string prefix = strs[0];
        for (const string& word : strs)
            while (word.compare(0, prefix.size(), prefix) != 0)
                prefix.pop_back();                 // cut until the word matches
        return prefix;
    }
};`,
      python: R`
class Solution:
    def longestCommonPrefix(self, strs: List[str]) -> str:
        prefix = strs[0]
        for word in strs:
            while not word.startswith(prefix):
                prefix = prefix[:-1]        # cut until the word matches
        return prefix`,
      java: R`
class Solution {
    public String longestCommonPrefix(String[] strs) {
        String prefix = strs[0];
        for (String word : strs)
            while (!word.startsWith(prefix))
                prefix = prefix.substring(0, prefix.length() - 1);   // cut until it matches
        return prefix;
    }
}`,
      javascript: R`
var longestCommonPrefix = function(strs) {
    let prefix = strs[0];
    for (const word of strs)
        while (!word.startsWith(prefix))
            prefix = prefix.slice(0, -1);          // cut until the word matches
    return prefix;
};`,
    },
  },
  optimized: {
    idea: "Check one column of letters at a time across all words.",
    steps: ["For each position i in the first word:", "Compare that letter in every other word.", "If a word ends or differs, return the first i letters.", "If the loop finishes, the first word is the answer."],
    trace(strs) {
      const { frames, add } = recorder();
      for (let i = 0; i < strs[0].length; i++) {
        const column = strs.map(w => (i < w.length ? w[i] : "∅"));
        const same = column.every(c => c === strs[0][i]);
        add(same ? "Column matches" : "Stop", same ? `Position ${i}: every word has "${strs[0][i]}".` : `Position ${i}: the letters differ or a word ended (∅). The answer is "${strs[0].slice(0, i)}".`, [row(`letter ${i} of each word`, column, {}, column.map((_, j) => j))], { prefix: strs[0].slice(0, same ? i + 1 : i) });
        if (!same) return { frames, result: strs[0].slice(0, i) };
      }
      add("Done", `The whole first word "${strs[0]}" is shared.`, [row("strs", strs)], { prefix: strs[0] });
      return { frames, result: strs[0] };
    },
    works: "Work stops at the first mismatch, so long words after that point are never read.",
    correct: "Every column before the stop is identical in all words, and the stopping column is not, so this is the longest shared beginning.",
    time: "O(S), where S is the total number of characters", space: "O(1) besides the output",
    code: {
      cpp: R`
class Solution {
public:
    string longestCommonPrefix(vector<string>& strs) {
        for (int i = 0; i < strs[0].size(); i++)
            for (const string& word : strs)
                if (i == word.size() || word[i] != strs[0][i])
                    return strs[0].substr(0, i);      // first difference
        return strs[0];
    }
};`,
      python: R`
class Solution:
    def longestCommonPrefix(self, strs: List[str]) -> str:
        first = strs[0]
        for i, letter in enumerate(first):
            for word in strs:
                if i == len(word) or word[i] != letter:
                    return first[:i]         # first difference
        return first`,
      java: R`
class Solution {
    public String longestCommonPrefix(String[] strs) {
        for (int i = 0; i < strs[0].length(); i++)
            for (String word : strs)
                if (i == word.length() || word.charAt(i) != strs[0].charAt(i))
                    return strs[0].substring(0, i);      // first difference
        return strs[0];
    }
}`,
      javascript: R`
var longestCommonPrefix = function(strs) {
    for (let i = 0; i < strs[0].length; i++)
        for (const word of strs)
            if (i === word.length || word[i] !== strs[0][i])
                return strs[0].slice(0, i);          // first difference
    return strs[0];
};`,
    },
  },
  alternative: "Sort the words and compare only the first and last. It is short to write, but sorting costs more than the column scan.",
  edges: ["One word: it is the answer.", "An empty word: the answer is empty.", "All words equal."],
  mistakes: ["Reading past the end of a shorter word.", "Looking for a common part in the middle; only the beginning counts.", "Returning null instead of an empty string."],
  takeaway: "Compare column by column; stop at the first mismatch.",
  interview: "“I scan character positions across all strings and stop at the first mismatch or end. That reads each character at most once.”",
  practice: "Find the longest common ending (suffix) instead.",
  edgeArgs: [[["a"]], [["", "b"]], [["ab", "ab"]]],
  random: rand => [Array.from({ length: rand(1, 4) }, () => word(rand, "ab", 0, 5))],
},
];
