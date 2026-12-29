export const problem = {
  title: "Remove Duplicates from Sorted Array",
  number: 26,
  difficulty: "Easy",
  url: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
  topics: ["Array", "Two Pointers", "In-Place Array Modification"],
  pattern: "Two Pointers",
  description: "You receive an array that is already sorted. Some values may appear more than once. Keep one copy of each value, in the same sorted order. Change the original array in place and return how many distinct values remain. The first k positions must hold those distinct values. Anything after that prefix can be ignored.",
  examples: [
    { input: "nums = [1, 1, 2]", output: "k = 2, nums = [1, 2, _]", explanation: "The two 1s become one 1. The value 2 stays. The first two positions contain the distinct values." },
    { input: "nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]", output: "k = 5, nums = [0, 1, 2, 3, 4, _, _, _, _, _]", explanation: "Keep one copy of each value. There are five distinct values: 0, 1, 2, 3 and 4." }
  ],
  constraints: [
    { rule: "1 <= nums.length <= 3 * 10^4", meaning: "The array has at least one value. It can contain up to 30,000 values." },
    { rule: "-100 <= nums[i] <= 100", meaning: "Values can be negative, zero or positive. Do not assume they are only positive." },
    { rule: "nums is sorted in non-decreasing order", meaning: "Each value is at least as large as the value before it. Equal values sit next to each other. This is the key that makes the fast solution possible." }
  ],
  hints: [
    { title: "Use the sorted property", text: "If the array is sorted, where will equal values appear? Do you need to compare every pair?" },
    { title: "Keep a unique prefix", text: "Imagine the front of the array is a small result list. It should contain one copy of every distinct value seen so far." },
    { title: "Two pointers", text: "Let read inspect each value. Let write mark the next free position. Compare the current value with the last value you kept." }
  ],
  question: "What special information does a sorted array give us about duplicates?",
  observation: "Equal values are adjacent in a sorted array. So we only need to compare the current value with the last distinct value we kept. We do not need a set or nested loops.",
  idea: "Keep a prefix of unique values. Start write at 1 because the first value is always unique. Scan from index 1. If nums[read] differs from nums[write - 1], copy it to nums[write] and move write forward. Otherwise skip it.",
  reveal: "The prefix nums[0..write-1] always contains the distinct values found so far, in sorted order. Since duplicates are adjacent, comparing nums[read] with nums[write-1] tells us whether this value is new.",
  bruteSteps: [
    "Set i to 0 and track the active length of the array.",
    "Compare nums[i] with nums[i + 1].",
    "If they are equal, remove nums[i + 1] by shifting every later active value one position left.",
    "Reduce the active length. Check the same i again because another duplicate may have shifted next to it.",
    "If the values differ, move i forward. Stop when only the last active value remains."
  ],
  bruteRun: [
    { step: "Start", array: "[1, 1, 2, 2, 3]", length: "5", why: "The array is sorted. Check neighboring values." },
    { step: "Remove duplicate at index 1", array: "[1, 2, 2, 3, _]", length: "4", why: "The first two values are equal. Shift the suffix left." },
    { step: "Keep 1; move to index 1", array: "[1, 2, 2, 3, _]", length: "4", why: "1 and 2 differ, so the first 1 is unique." },
    { step: "Remove duplicate at index 2", array: "[1, 2, 3, _, _]", length: "3", why: "The two 2s are equal. Shift the suffix left." },
    { step: "Finish", array: "[1, 2, 3, _, _]", length: "3", why: "The active values are now all distinct." }
  ],
  pointers: [
    { name: "read", meaning: "Scans each value in the original array from left to right." },
    { name: "write", meaning: "Marks the next position where a new distinct value should be stored. The last kept value is at write - 1." }
  ],
  optimizedSteps: [
    "The first value is always unique. Set write = 1.",
    "Move read from index 1 to the end of the array.",
    "Compare nums[read] with nums[write - 1], the last value in the unique prefix.",
    "If they are equal, skip nums[read]. It is a duplicate.",
    "If they differ, copy nums[read] to nums[write], then increase write.",
    "Return write. It is the number of distinct values."
  ],
  optimizedRun: [
    { read: 1, write: 1, value: 1, lastKept: 1, action: "Skip", array: "[1, 1, 2, 2, 3]", why: "1 equals the last kept value, so it is a duplicate." },
    { read: 2, write: 1, value: 2, lastKept: 1, action: "Write at index 1", array: "[1, 2, 2, 2, 3]", why: "2 differs from 1. Keep it and advance write." },
    { read: 3, write: 2, value: 2, lastKept: 2, action: "Skip", array: "[1, 2, 2, 2, 3]", why: "2 equals the last kept value. Skip this copy." },
    { read: 4, write: 2, value: 3, lastKept: 2, action: "Write at index 2", array: "[1, 2, 3, 2, 3]", why: "3 differs from 2. Keep it and advance write." },
    { read: "end", write: 3, value: "—", lastKept: 3, action: "Return 3", array: "[1, 2, 3, _, _]", why: "The first three positions hold the distinct values." }
  ],
  complexity: [
    { name: "Brute force (shift duplicates)", time: "O(n²)", space: "O(1)", reason: "A duplicate may cause many later values to shift. Repeating this for many duplicates can take quadratic time." },
    { name: "Optimized (two pointers)", time: "O(n)", space: "O(1)", reason: "The read pointer visits each value once. The write pointer uses only one extra index." }
  ],
  edgeCases: [
    "One value: it is already unique, so return 1.",
    "All values are the same: keep the first one and return 1.",
    "No duplicates: return the original length.",
    "Several copies of one value: keep exactly one copy.",
    "Negative values and zero: the comparison works for every allowed integer."
  ],
  mistakes: [
    "Using nums[read] != nums[read - 1] without understanding why the unique prefix is the correct comparison. The invariant is based on nums[write - 1].",
    "Starting write at 0 and then reading nums[write - 1], which would access an invalid index.",
    "Increasing write for a duplicate.",
    "Forgetting that the array is sorted and using a set unnecessarily.",
    "Returning the last index instead of the count. Return write, not write - 1."
  ],
  interviewExplanation: "Because the array is sorted, equal values are adjacent. I keep a prefix of unique values. The write pointer starts at 1 because the first element is always unique. The read pointer scans the remaining elements. If the current value differs from nums[write - 1], it is a new value, so I write it at nums[write] and advance write. Otherwise I skip it. At the end, write is the number of unique values. The algorithm takes O(n) time and O(1) extra space.",
  practiceQuestion: "How would you change the condition so that each distinct value can appear at most twice instead of once?",
  revision: "The array is sorted, so duplicates are adjacent. Compare read with the last value in the unique prefix. Keep only when they differ.",
  related: [
    { title: "Remove Element", number: 27, slug: "remove-element", why: "Same read/write idea, but keep values based on a target value." },
    { title: "Remove Duplicates from Sorted Array II", number: 80, slug: "remove-duplicates-from-sorted-array-ii", why: "Extend the pattern to keep at most two copies." },
    { title: "Merge Sorted Array", number: 88, slug: "merge-sorted-array", why: "Another in-place array problem with pointer movement." }
  ]
};

export const snippets = {
  brute: {
    cpp: `class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        int length = nums.size();
        int i = 0;

        while (i + 1 < length) {
            if (nums[i] == nums[i + 1]) {
                // Delete one copy by shifting the active suffix left.
                for (int j = i + 1; j + 1 < length; ++j) {
                    nums[j] = nums[j + 1];
                }
                --length;
                // Check i again: another copy may now be next to it.
            } else {
                ++i;
            }
        }
        return length;
    }
};`,
    python: `class Solution:
    def removeDuplicates(self, nums: List[int]) -> int:
        i = 0
        while i + 1 < len(nums):
            if nums[i] == nums[i + 1]:
                # Remove the next copy; later values shift left.
                nums.pop(i + 1)
                # Check i again for another copy of this value.
            else:
                i += 1
        return len(nums)`,
    java: `class Solution {
    public int removeDuplicates(int[] nums) {
        int length = nums.length;
        int i = 0;

        while (i + 1 < length) {
            if (nums[i] == nums[i + 1]) {
                // Shift the active suffix left to remove one copy.
                for (int j = i + 1; j + 1 < length; j++) {
                    nums[j] = nums[j + 1];
                }
                length--;
            } else {
                i++;
            }
        }
        return length;
    }
}`,
    javascript: `var removeDuplicates = function(nums) {
    let i = 0;
    while (i + 1 < nums.length) {
        if (nums[i] === nums[i + 1]) {
            // Remove the next copy and shift the suffix left.
            nums.splice(i + 1, 1);
            // Check i again in case another copy follows.
        } else {
            i++;
        }
    }
    return nums.length;
};`
  },
  optimized: {
    cpp: `class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        if (nums.empty()) return 0;

        int write = 1; // The first value is always unique.

        for (int read = 1; read < nums.size(); ++read) {
            if (nums[read] != nums[write - 1]) {
                // This value differs from the last one we kept.
                nums[write] = nums[read];
                ++write;
            }
        }
        return write;
    }
};`,
    python: `class Solution:
    def removeDuplicates(self, nums: List[int]) -> int:
        if not nums:
            return 0

        write = 1  # The first value is always unique.

        for read in range(1, len(nums)):
            if nums[read] != nums[write - 1]:
                # Keep this new distinct value in the prefix.
                nums[write] = nums[read]
                write += 1
        return write`,
    java: `class Solution {
    public int removeDuplicates(int[] nums) {
        if (nums.length == 0) return 0;

        int write = 1; // The first value is always unique.

        for (int read = 1; read < nums.length; read++) {
            if (nums[read] != nums[write - 1]) {
                // Keep this new distinct value in the prefix.
                nums[write] = nums[read];
                write++;
            }
        }
        return write;
    }
}`,
    javascript: `var removeDuplicates = function(nums) {
    if (nums.length === 0) return 0;

    let write = 1; // The first value is always unique.

    for (let read = 1; read < nums.length; read++) {
        if (nums[read] !== nums[write - 1]) {
            // Keep this new distinct value in the prefix.
            nums[write] = nums[read];
            write++;
        }
    }
    return write;
};`
  }
};

export const codeNotes = {
  brute: [
    "length is the part of the array that still contains active values.",
    "When two neighbors match, remove the second one by shifting later values left.",
    "Do not move i after a removal. Another duplicate may have shifted next to nums[i].",
    "Repeated shifting can take O(n²) time."
  ],
  optimized: [
    "write starts at 1 because nums[0] is always the first unique value.",
    "read checks every later value.",
    "nums[write - 1] is the last distinct value already kept.",
    "Write only when the current value differs. Then advance write.",
    "Return write because it counts the distinct values."
  ]
};
