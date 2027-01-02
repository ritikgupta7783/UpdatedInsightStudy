import { row, recorder } from "./frames.js";

const R = String.raw;
const dots = text => [...text].map(c => (c === " " ? "·" : c));
const word = (rand, max) => Array.from({ length: rand(1, max) }, () => "abcde.,!"[rand(0, 7)]).join("");

export default [
{
  id: 68, pattern: "Greedy line packing", related: [58, 151, 14],
  name: "fullJustify", params: [["words", "string[]"], ["maxWidth", "int"]], returns: "string[]", showSpaces: true,
  intro: {
    learn: "How to turn a long word-formatting rulebook into two small jobs: choose the words for a line, then share the spaces. Problems like this test careful implementation more than clever algorithms.",
    prerequisites: "Loops, strings, and integer division with remainder (13 ÷ 3 is 4, remainder 1).",
    time: "About 30 to 45 minutes on a first try. This is a guide, not a target.",
  },
  problem: "You get a list of words and a line width. Arrange the words, in order, into lines that are each exactly that wide. Put as many words on a line as fit. Spread extra spaces as evenly as possible. The last line is different: it is left-aligned.",
  understand: [
    ["What is given?", "words, a list of words, and maxWidth, the number of characters in every line."],
    ["What must we find?", "The list of finished lines."],
    ["What does the output mean?", "Each string is one line of exactly maxWidth characters, spaces included."],
    ["The rules", "Words stay whole and in order. Neighbouring words need at least one space. If spaces cannot be shared equally, the gaps on the left get one more. The last line, and any line with one word, has its spare spaces on the right."],
  ],
  examples: [
    { args: [["This", "is", "an", "example", "of", "text", "justification."], 16], expected: ["This    is    an", "example  of text", "justification.  "], note: "Line 1 has 8 spaces for 2 gaps: 4 each. Line 2 has 3 spaces for 2 gaps: 2 on the left, 1 on the right." },
    { args: [["What", "must", "be", "acknowledgment", "shall", "be"], 16], expected: ["What   must   be", "acknowledgment  ", "shall be        "], note: "Line 2 holds one long word, so the spaces go on the right. Line 3 is the last line." },
  ],
  constraints: [
    "1 to 300 words: even a simple method is fast enough, so the challenge is getting every rule right.",
    "Each word has 1 to 20 characters, made of English letters and symbols.",
    "maxWidth is from 1 to 100, and no word is longer than maxWidth, so every word fits on some line.",
  ],
  hints: [
    "Solve one line at a time. Which words go on the first line?",
    "A line of several words needs their letters plus at least one space between each pair.",
    "If there are 7 spaces and 3 gaps, each gap gets 7 ÷ 3 = 2, and 7 % 3 = 1 gap gets one extra.",
  ],
  question: "For the next line, how many words fit, and where do the leftover spaces go?",
  observation: "Lines never affect each other once their words are chosen. So pick words greedily, finish that line, and forget it.",
  engineer: [
    "What is the smallest width a group of words can take?",
    "How many gaps do k words have? What if k is 1?",
    "Which lines follow a different rule?",
    "Can I test whether a word fits without building the line?",
  ],
  brute: {
    idea: "Follow the rules literally. Build a trial line with single spaces to see whether the next word fits. Then add the spare spaces one at a time, going round the gaps from left to right.",
    steps: ["Add words to the line while the joined text still fits.", "If this is the last line, or it has one word, add spaces at the end.", "Otherwise add one space to gap 1, then gap 2, and so on, until the line is full.", "Start the next line."],
    trace(words, maxWidth) {
      const { frames, add } = recorder();
      const answer = [];
      let i = 0;
      while (i < words.length) {
        const line = [words[i++]];
        while (i < words.length && (line.join(" ") + " " + words[i]).length <= maxWidth) line.push(words[i++]);
        const joined = line.join(" ");
        add("Choose words", `"${joined}" is ${joined.length} long. ${i < words.length ? `Adding "${words[i]}" would not fit.` : "No words are left."}`, [row("words", words, {}, line.map((_, k) => i - line.length + k)), row("line so far", dots(joined))]);
        if (i === words.length || line.length === 1) {
          answer.push(joined + " ".repeat(maxWidth - joined.length));
          add("Left-align", "Put the spare spaces on the right.", [row("finished line", dots(answer[answer.length - 1]))]);
          continue;
        }
        const parts = line.map((w, k) => (k < line.length - 1 ? w + " " : w));
        for (let gap = 0; parts.join("").length < maxWidth; gap = (gap + 1) % (line.length - 1)) {
          parts[gap] += " ";
          add("Add one space", `Gap ${gap + 1} gets one more space.`, [row("line", dots(parts.join("")))], { length: parts.join("").length, maxWidth });
        }
        answer.push(parts.join(""));
        add("Line done", "The line is exactly maxWidth long.", [row("finished line", dots(parts.join("")))]);
      }
      return { frames, result: answer };
    },
    works: "Nothing is calculated in advance: the code measures, adds a space, and measures again. It is easy to check against the rules.",
    improve: "It rebuilds and re-measures the same text again and again.",
    time: "O(n × W²) in the worst case, where W is maxWidth", space: "O(W), besides the output",
    code: {
      cpp: R`
class Solution {
public:
    vector<string> fullJustify(vector<string>& words, int maxWidth) {
        vector<string> answer;
        int i = 0, n = words.size();
        while (i < n) {
            vector<string> line = {words[i++]};
            // Build a trial line to see whether the next word fits.
            while (i < n && (join(line) + " " + words[i]).size() <= maxWidth)
                line.push_back(words[i++]);
            if (i == n || line.size() == 1) {              // left-aligned
                string text = join(line);
                answer.push_back(text + string(maxWidth - text.size(), ' '));
                continue;
            }
            int gaps = line.size() - 1;
            for (int g = 0; g < gaps; g++) line[g] += ' '; // one space each
            int length = 0;
            for (string& part : line) length += part.size();
            for (int g = 0; length < maxWidth; g = (g + 1) % gaps) {
                line[g] += ' ';                            // go round the gaps
                length++;
            }
            string text;
            for (string& part : line) text += part;
            answer.push_back(text);
        }
        return answer;
    }
private:
    string join(const vector<string>& line) {
        string text = line[0];
        for (int k = 1; k < line.size(); k++) text += " " + line[k];
        return text;
    }
};`,
      python: R`
class Solution:
    def fullJustify(self, words: List[str], maxWidth: int) -> List[str]:
        answer = []
        i, n = 0, len(words)
        while i < n:
            line = [words[i]]
            i += 1
            # Build a trial line to see whether the next word fits.
            while i < n and len(" ".join(line) + " " + words[i]) <= maxWidth:
                line.append(words[i])
                i += 1
            if i == n or len(line) == 1:          # left-aligned
                answer.append(" ".join(line).ljust(maxWidth))
                continue
            gaps = len(line) - 1
            for g in range(gaps):                 # one space each
                line[g] += " "
            g = 0
            while len("".join(line)) < maxWidth:  # go round the gaps
                line[g] += " "
                g = (g + 1) % gaps
            answer.append("".join(line))
        return answer`,
      java: R`
class Solution {
    public List<String> fullJustify(String[] words, int maxWidth) {
        List<String> answer = new ArrayList<>();
        int i = 0, n = words.length;
        while (i < n) {
            List<String> line = new ArrayList<>(List.of(words[i++]));
            // Build a trial line to see whether the next word fits.
            while (i < n && (String.join(" ", line) + " " + words[i]).length() <= maxWidth)
                line.add(words[i++]);
            if (i == n || line.size() == 1) {              // left-aligned
                StringBuilder text = new StringBuilder(String.join(" ", line));
                while (text.length() < maxWidth) text.append(' ');
                answer.add(text.toString());
                continue;
            }
            int gaps = line.size() - 1;
            for (int g = 0; g < gaps; g++) line.set(g, line.get(g) + " ");   // one each
            for (int g = 0; String.join("", line).length() < maxWidth; g = (g + 1) % gaps)
                line.set(g, line.get(g) + " ");            // go round the gaps
            answer.add(String.join("", line));
        }
        return answer;
    }
}`,
      javascript: R`
var fullJustify = function(words, maxWidth) {
    const answer = [];
    let i = 0;
    while (i < words.length) {
        const line = [words[i++]];
        // Build a trial line to see whether the next word fits.
        while (i < words.length && (line.join(" ") + " " + words[i]).length <= maxWidth)
            line.push(words[i++]);
        if (i === words.length || line.length === 1) {     // left-aligned
            answer.push(line.join(" ").padEnd(maxWidth));
            continue;
        }
        const gaps = line.length - 1;
        for (let g = 0; g < gaps; g++) line[g] += " ";     // one space each
        for (let g = 0; line.join("").length < maxWidth; g = (g + 1) % gaps)
            line[g] += " ";                                // go round the gaps
        answer.push(line.join(""));
    }
    return answer;
};`,
    },
  },
  optimize: [
    "Bottleneck: joining the whole line again just to learn its length.",
    "Reuse: keep a running count of letters. With k words already chosen, adding one needs letters + word length + k spaces.",
    "Bottleneck: adding spaces one at a time and re-measuring.",
    "Shortcut: total spaces = maxWidth − letters. Division gives every gap its share, and the remainder says how many left gaps get one more.",
    "Constraint check: with at most 300 words, both methods pass. The real gain is shorter logic with fewer places for mistakes.",
  ],
  optimized: {
    idea: "Pack words greedily while counting letters. Then calculate each gap's size with division and remainder, and write the line once.",
    structures: "A list of lines for the answer and two indexes that mark the first and last word of the current line. No extra map or stack is needed.",
    steps: [
      "Let i be the first word of the line. Move j forward while letters + next word + needed spaces fits.",
      "If the line is the last one or holds one word, join with single spaces and pad the right.",
      "Otherwise: spaces = maxWidth − letters, gaps = j − i − 1.",
      "Each gap gets spaces ÷ gaps. The first spaces % gaps gaps get one more.",
      "Set i = j and repeat.",
    ],
    trace(words, maxWidth) {
      const { frames, add } = recorder();
      const answer = [];
      for (let i = 0, j = 0; i < words.length; i = j) {
        let letters = 0;
        while (j < words.length && letters + words[j].length + (j - i) <= maxWidth) {
          letters += words[j].length;
          j++;
          add("Take word", `"${words[j - 1]}" fits. ${letters} letters + ${j - i - 1} single spaces = ${letters + j - i - 1} of ${maxWidth}.`, [row("words", words, { i, j: j - 1 }, Array.from({ length: j - i }, (_, k) => i + k))], { letters });
        }
        const count = j - i, spaces = maxWidth - letters;
        let line;
        if (j === words.length || count === 1) {
          line = words.slice(i, j).join(" ");
          line += " ".repeat(maxWidth - line.length);
          add("Left-align", j === words.length ? "This is the last line: single spaces, then pad the right." : "Only one word: all spare spaces go on the right.", [row("finished line", dots(line))]);
        } else {
          const gaps = count - 1, each = Math.floor(spaces / gaps), extra = spaces % gaps;
          add("Share spaces", `${spaces} spaces ÷ ${gaps} gaps = ${each} each, with ${extra} left over for the leftmost gaps.`, [row("words in line", words.slice(i, j))], { spaces, gaps, each, extra });
          line = words[i];
          for (let g = 0; g < gaps; g++) {
            const size = each + (g < extra ? 1 : 0);
            line += " ".repeat(size) + words[i + g + 1];
            add("Fill gap", `Gap ${g + 1} gets ${size} spaces, then "${words[i + g + 1]}".`, [row("line being built", dots(line))], { length: line.length, maxWidth });
          }
        }
        answer.push(line);
      }
      return { frames, result: answer };
    },
    works: "j − i counts the words already on the line, which is also the number of spaces needed before adding words[j].",
    correct: "Greedy is not a guess here: the problem itself demands as many words as possible on each line. A word is taken exactly when the minimum width still fits. Then spaces = each × gaps + extra, so the line is exactly maxWidth, gaps differ by at most one, and larger gaps are on the left. Every word is used once and in order.",
    time: "O(n × W) at most: proportional to the size of the output", space: "O(W), besides the output",
    code: {
      cpp: R`
class Solution {
public:
    vector<string> fullJustify(vector<string>& words, int maxWidth) {
        vector<string> answer;
        int n = words.size();
        for (int i = 0, j = 0; i < n; i = j) {
            int letters = 0;
            // j - i is the number of spaces needed if words[j] joins.
            while (j < n && letters + (int)words[j].size() + (j - i) <= maxWidth)
                letters += words[j++].size();

            int gaps = j - i - 1;
            bool leftAligned = (j == n || gaps == 0);
            string line = words[i];
            for (int k = i + 1; k < j; k++) {
                int size = 1;
                if (!leftAligned) {
                    int spaces = maxWidth - letters;
                    size = spaces / gaps + (k - i <= spaces % gaps ? 1 : 0);
                }
                line += string(size, ' ') + words[k];
            }
            line += string(maxWidth - line.size(), ' ');   // pads only if needed
            answer.push_back(line);
        }
        return answer;
    }
};`,
      python: R`
class Solution:
    def fullJustify(self, words: List[str], maxWidth: int) -> List[str]:
        answer = []
        n = len(words)
        i = 0
        while i < n:
            j, letters = i, 0
            # j - i is the number of spaces needed if words[j] joins.
            while j < n and letters + len(words[j]) + (j - i) <= maxWidth:
                letters += len(words[j])
                j += 1

            gaps = j - i - 1
            if j == n or gaps == 0:                      # left-aligned
                line = " ".join(words[i:j]).ljust(maxWidth)
            else:
                each, extra = divmod(maxWidth - letters, gaps)
                line = words[i]
                for g in range(gaps):
                    size = each + (1 if g < extra else 0)   # left gaps first
                    line += " " * size + words[i + g + 1]
            answer.append(line)
            i = j
        return answer`,
      java: R`
class Solution {
    public List<String> fullJustify(String[] words, int maxWidth) {
        List<String> answer = new ArrayList<>();
        int n = words.length;
        for (int i = 0, j = 0; i < n; i = j) {
            int letters = 0;
            // j - i is the number of spaces needed if words[j] joins.
            while (j < n && letters + words[j].length() + (j - i) <= maxWidth)
                letters += words[j++].length();

            int gaps = j - i - 1;
            boolean leftAligned = (j == n || gaps == 0);
            StringBuilder line = new StringBuilder(words[i]);
            for (int k = i + 1; k < j; k++) {
                int size = 1;
                if (!leftAligned) {
                    int spaces = maxWidth - letters;
                    size = spaces / gaps + (k - i <= spaces % gaps ? 1 : 0);
                }
                for (int s = 0; s < size; s++) line.append(' ');
                line.append(words[k]);
            }
            while (line.length() < maxWidth) line.append(' ');   // pads only if needed
            answer.add(line.toString());
        }
        return answer;
    }
}`,
      javascript: R`
var fullJustify = function(words, maxWidth) {
    const answer = [];
    for (let i = 0, j = 0; i < words.length; i = j) {
        let letters = 0;
        // j - i is the number of spaces needed if words[j] joins.
        while (j < words.length && letters + words[j].length + (j - i) <= maxWidth)
            letters += words[j++].length;

        const gaps = j - i - 1;
        const leftAligned = j === words.length || gaps === 0;
        let line = words[i];
        for (let k = i + 1; k < j; k++) {
            let size = 1;
            if (!leftAligned) {
                const spaces = maxWidth - letters;
                size = Math.floor(spaces / gaps) + (k - i <= spaces % gaps ? 1 : 0);
            }
            line += " ".repeat(size) + words[k];
        }
        answer.push(line.padEnd(maxWidth));          // pads only if needed
    }
    return answer;
};`,
    },
  },
  dryTable: {
    caption: "Example 1, with maxWidth = 16. In the output column, · stands for one space.",
    head: ["Line", "Words", "Letters", "Spaces", "Gaps", "Share", "Result"],
    rows: [
      ["1", "This, is, an", "8", "8", "2", "4, 4", "This····is····an"],
      ["2", "example, of, text", "13", "3", "2", "2, 1", "example··of·text"],
      ["3 (last)", "justification.", "14", "2", "0", "right side", "justification.··"],
    ],
  },
  alternative: "You could first decide all the line breaks and justify afterwards. It is the same logic in two passes. Dynamic programming is not needed, because the problem asks for greedy packing, not for the best-looking paragraph.",
  complexity: [
    "Choosing words: i and j only move forward, so each word is checked at most twice.",
    "Writing lines: every output character is written once. With L lines this costs L × W, and L is never more than n.",
    "Extra space: one line of W characters is under construction at a time. Including the output, total space is O(n × W).",
  ],
  edges: ["One word.", "A word exactly maxWidth long.", "A line with one word in the middle.", "Uneven spaces."],
  tests: [
    ["Single word", [["a"], 3], ["a  "]],
    ["Word fills the line", [["abc"], 3], ["abc"]],
    ["Width 1", [["a", "b"], 1], ["a", "b"]],
    ["Uneven gaps", [["a", "b", "c", "dddd"], 8], ["a   b  c", "dddd    "]],
    ["One word in a middle line", [["aaaa", "bbbbb", "c"], 6], ["aaaa  ", "bbbbb ", "c     "]],
    ["Last line with two words", [["ab", "cd"], 8], ["ab cd   "]],
  ],
  mistakes: [
    "Forgetting the single spaces in the fit test. This happens when you add only letters. You will see lines longer than maxWidth.",
    "Dividing by zero on a one-word line, because it has no gaps. Check gaps == 0 before dividing.",
    "Justifying the last line. It is easy to forget because it looks like any other line until you notice no words are left.",
    "Giving extra spaces to the right-hand gaps. Test with 3 spaces and 2 gaps: the left gap must get 2.",
    "Forgetting to pad the right side. Print lines between | marks to see missing trailing spaces.",
  ],
  takeaway: "Pick words, then share spaces: each = spaces ÷ gaps, and the first spaces % gaps get one more.",
  interview: "“I process one line at a time. I add words while their letters plus one space between each still fit. For a normal line I divide the spare spaces by the number of gaps and give the remainder to the left. The last line and one-word lines are padded on the right. The work is proportional to the output size.”",
  interviewer: {
    testing: "Turning detailed rules into clean code, handling special cases without copying code, and testing boundaries before saying you are done.",
    followUps: [
      "How would you centre or right-align the lines instead?",
      "What if a word can be longer than the width? (You need a rule for splitting or hyphenating it.)",
      "How would you handle words arriving one at a time? (Keep only the current line and emit it when the next word does not fit.)",
      "What if you want the most even-looking paragraph? (That is a different problem, usually solved with dynamic programming.)",
    ],
  },
  patternGuide: {
    clues: ["Items must stay in order.", "Each group has a size limit.", "The statement says to fit as many as possible before starting the next group."],
    when: "Fill the current group until the next item does not fit, then finish the group and start again.",
    whenNot: "When you may choose the groups to minimise a total cost, such as the sum of squared leftover spaces. Taking as much as possible can then be wrong, and dynamic programming is the usual tool.",
  },
  practice: "Practise on the related lessons below: finding word boundaries (58), rebuilding a sentence (151) and comparing words position by position (14).",
  revision: [
    ["Core idea", "Fill each line greedily, then spread the spaces with division and remainder."],
    ["Pattern", "Greedy line packing with two indexes."],
    ["Key observation", "Once a line's words are chosen, it never changes."],
    ["Complexity", "Time proportional to the output, at most O(n × W); O(W) extra space."],
    ["In interviews", "Name the two special cases early: the last line and a one-word line."],
  ],
  edgeArgs: [[["a"], 3], [["abc"], 3], [["a", "b"], 1], [["a", "b", "c", "dddd"], 8], [["aaaa", "bbbbb", "c"], 6], [["ab", "cd"], 8], [["Science", "is", "what", "we", "understand", "well", "enough", "to", "explain", "to", "a", "computer.", "Art", "is", "everything", "else", "we", "do"], 20]],
  random: rand => { const maxWidth = rand(1, 18); return [Array.from({ length: rand(1, 12) }, () => word(rand, Math.min(maxWidth, 7))), maxWidth]; },
},
];
