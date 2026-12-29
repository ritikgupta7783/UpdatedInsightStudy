export const problem = {
  title: "Remove Element",
  number: 27,
  difficulty: "Easy",
  url: "https://leetcode.com/problems/remove-element/",
  topics: ["Array", "Two Pointers"],
  description: "You are given an array nums and a value val. Remove every copy of val from the array without creating a second array. Return k, the count of values you keep. The first k positions of nums must contain exactly those kept values. The order of kept values may change, and everything after position k - 1 can be ignored.",
  examples: [
    { input: "nums = [3, 2, 2, 3], val = 3", output: "k = 2, nums = [2, 2, _, _]", explanation: "The two 3s are excluded. The first two positions hold the two values that remain. The underscores mean the last two positions do not matter." },
    { input: "nums = [0, 1, 2, 2, 3, 0, 4, 2], val = 2", output: "k = 5, first five values contain [0, 1, 3, 0, 4]", explanation: "Keep every value except 2. The kept values may appear in any order." }
  ],
  constraints: [
    { rule: "0 <= nums.length <= 100", meaning: "The array may be empty. Your code must return 0 for an empty array." },
    { rule: "0 <= nums[i] <= 50", meaning: "Every array value is between 0 and 50, inclusive." },
    { rule: "0 <= val <= 100", meaning: "The value to remove may be outside the range of values in nums. In that case, keep every element." }
  ],
  hints: [
    { title: "What does remove mean here?", text: "The judge only checks the first k positions. Do you really need to shorten the array object?" },
    { title: "Keep a write position", text: "Scan each value. When it is not val, place it in the next position reserved for a kept value." },
    { title: "Two pointers", text: "Use read to inspect every original position and write to mark where the next kept value belongs. Increase write only when you keep a value." }
  ],
  question: "If the array cannot physically shrink, what does it mean to remove a value?",
  observation: "Only the first k positions matter. Values equal to val can remain after that prefix. We can overwrite those unwanted positions with values we want to keep.",
  idea: "Use a read pointer to scan the array and a write pointer to mark the next free position in the kept prefix. Copy a value only when it is not equal to val.",
  reveal: "At every moment, nums[0..write-1] contains exactly the values we have kept so far. The read pointer never moves backward, and write never passes read. This lets us safely overwrite positions we have already inspected.",
  bruteSteps: [
    "Start at the first position and look for val.",
    "When nums[i] equals val, remove that position by shifting every later value one place to the left.",
    "Reduce the logical length by one because one value has been removed.",
    "Check the same index again: the shifted value has not been inspected yet.",
    "When nums[i] is not val, move i forward. Stop when i reaches the logical length."
  ],
  bruteRun: [
    { step: "Start", array: "[3, 2, 2, 3]", length: "4", why: "The active array has four values." },
    { step: "Remove index 0", array: "[2, 2, 3, _]", length: "3", why: "The first 3 is removed. Values to its right shift left." },
    { step: "Keep index 0, 1", array: "[2, 2, 3, _]", length: "3", why: "Both 2s are kept, so move to the next index." },
    { step: "Remove index 2", array: "[2, 2, _, _]", length: "2", why: "The last 3 is removed. Two values remain." }
  ],
  optimizedSteps: [
    "Set read = 0 and write = 0. Both start at the first position.",
    "Move read from left to right until it reaches the end.",
    "If nums[read] equals val, skip it. Do not move write.",
    "Otherwise, copy nums[read] to nums[write], then increase write.",
    "Return write. It is the number of kept values and the length of the valid prefix."
  ],
  pointers: [
    { name: "read", meaning: "Checks each original array position exactly once." },
    { name: "write", meaning: "Marks where the next value that we keep must be stored." }
  ],
  optimizedRun: [
    { read: 0, write: 0, value: 3, action: "Skip", array: "[3, 2, 2, 3]", why: "3 equals val, so do not copy it. write stays at 0." },
    { read: 1, write: 0, value: 2, action: "Keep → nums[0]", array: "[2, 2, 2, 3]", why: "2 is not val. Copy it to the next kept position." },
    { read: 2, write: 1, value: 2, action: "Keep → nums[1]", array: "[2, 2, 2, 3]", why: "Keep the second 2 at index 1." },
    { read: 3, write: 2, value: 3, action: "Skip", array: "[2, 2, 2, 3]", why: "3 equals val. Skip it; write remains 2." },
    { read: "end", write: 2, value: "—", action: "Return 2", array: "[2, 2, _, _]", why: "The first two positions contain all kept values." }
  ],
  complexity: [
    { name: "Brute force (shift on delete)", time: "O(n²)", space: "O(1)", reason: "Each deletion may shift the remaining suffix. Many deletions can cause a quadratic number of moves." },
    { name: "Optimized (read/write)", time: "O(n)", space: "O(1)", reason: "Read visits each element once. The two indexes use constant extra memory." }
  ],
  edgeCases: [
    "Empty array: return 0.",
    "No value equals val: return nums.length and leave the array unchanged.",
    "Every value equals val: return 0.",
    "One element: return either 0 or 1 depending on whether it equals val.",
    "The unwanted value appears at the beginning, middle, end, or in consecutive positions."
  ],
  mistakes: [
    "Increasing write even when nums[read] equals val.",
    "Moving read backward or skipping the value shifted into the current index in the brute-force method.",
    "Returning nums.length instead of the count of kept values.",
    "Assuming values after index k - 1 must be cleared. The problem says they do not matter.",
    "Creating a second array even though the task asks for in-place modification."
  ],
  interviewExplanation: "I use two pointers. The read pointer visits every element. The write pointer marks the next position for a value that should remain. If the read value is not equal to val, I copy it to nums[write] and advance write. If it equals val, I skip it. At the end, write is the number of retained elements, and the first write positions contain the answer. Each element is read once, so the time is O(n), with O(1) extra space.",
  practiceQuestion: "How would you modify the approach if the relative order of the remaining elements did not matter and you wanted to minimize writes?"
};

export const snippets = {
  brute: {
    cpp: `class Solution {
public:
    int removeElement(vector<int>& nums, int val) {
        int length = nums.size();
        int i = 0;

        while (i < length) {
            if (nums[i] == val) {
                // Shift the active suffix left over this value.
                for (int j = i; j + 1 < length; ++j) {
                    nums[j] = nums[j + 1];
                }
                --length;
                // Check i again: a new value shifted into it.
            } else {
                ++i;
            }
        }
        return length;
    }
};`,
    python: `class Solution:
    def removeElement(self, nums: List[int], val: int) -> int:
        i = 0
        while i < len(nums):
            if nums[i] == val:
                # pop shifts the remaining values one place left.
                nums.pop(i)
                # Check i again because the next value moved here.
            else:
                i += 1
        return len(nums)`,
    java: `class Solution {
    public int removeElement(int[] nums, int val) {
        int length = nums.length;
        int i = 0;

        while (i < length) {
            if (nums[i] == val) {
                // Shift the active suffix left by one position.
                for (int j = i; j + 1 < length; j++) {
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
    javascript: `var removeElement = function(nums, val) {
    let i = 0;
    while (i < nums.length) {
        if (nums[i] === val) {
            // splice removes this value and shifts later values left.
            nums.splice(i, 1);
            // Check i again: the next value moved into this position.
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
    int removeElement(vector<int>& nums, int val) {
        int write = 0;

        for (int read = 0; read < nums.size(); ++read) {
            if (nums[read] != val) {
                // Store each kept value at the next free prefix position.
                nums[write] = nums[read];
                ++write;
            }
        }
        return write;
    }
};`,
    python: `class Solution:
    def removeElement(self, nums: List[int], val: int) -> int:
        write = 0

        for read in range(len(nums)):
            if nums[read] != val:
                # Keep this value in the next free prefix position.
                nums[write] = nums[read]
                write += 1
        return write`,
    java: `class Solution {
    public int removeElement(int[] nums, int val) {
        int write = 0;

        for (int read = 0; read < nums.length; read++) {
            if (nums[read] != val) {
                // Keep this value in the next free prefix position.
                nums[write] = nums[read];
                write++;
            }
        }
        return write;
    }
}`,
    javascript: `var removeElement = function(nums, val) {
    let write = 0;

    for (let read = 0; read < nums.length; read++) {
        if (nums[read] !== val) {
            // Keep this value in the next free prefix position.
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
    "length tracks the part of the array that still matters.",
    "When a match is found, shift every later active value one position left.",
    "Do not increment i after a deletion. A new, unchecked value has moved into that index.",
    "This is simple, but repeated shifting can take O(n²) time."
  ],
  optimized: [
    "read scans every index from left to right.",
    "write is the next free index in the prefix of values we keep.",
    "A matching value is skipped. A non-matching value is copied to nums[write].",
    "write is also the final answer length. No second array is needed."
  ]
};
