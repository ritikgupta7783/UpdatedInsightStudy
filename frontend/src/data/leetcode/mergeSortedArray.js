export const problem = {
  title: "Merge Sorted Array",
  number: 88,
  difficulty: "Easy",
  url: "https://leetcode.com/problems/merge-sorted-array/",
  topics: ["Array", "Two Pointers", "Sorting"],
  description: "You receive two arrays that are already sorted from small to large. nums1 has room for all values from both arrays. Its first m positions hold real values; its last n positions are empty slots. nums2 has n real values. Put every real value into nums1 so that nums1 becomes one sorted array. Change nums1 directly instead of returning a new array.",
  examples: [
    { input: "nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3", output: "[1,2,2,3,5,6]", explanation: "The real parts are [1,2,3] and [2,5,6]. Merge them in sorted order." },
    { input: "nums1 = [1], m = 1, nums2 = [], n = 0", output: "[1]", explanation: "nums2 is empty. nums1 is already the answer." },
    { input: "nums1 = [0], m = 0, nums2 = [1], n = 1", output: "[1]", explanation: "nums1 has no real values. Copy the one value from nums2 into its empty slot." }
  ],
  constraints: [
    { rule: "nums1.length == m + n", meaning: "nums1 has exactly enough positions for both arrays." },
    { rule: "nums2.length == n", meaning: "n tells us how many values in nums2 are real." },
    { rule: "0 <= m, n <= 200", meaning: "Either array can be empty. The input is small, but the follow-up asks for a linear-time method." },
    { rule: "1 <= m + n <= 200", meaning: "The final array contains at least one value." },
    { rule: "-10^9 <= nums1[i], nums2[j] <= 10^9", meaning: "Values can be negative or positive. Do not assume they are small." },
    { rule: "Both arrays are sorted in non-decreasing order", meaning: "Each next value is greater than or equal to the previous value. Duplicates are allowed." }
  ],
  hints: [
    { title: "Use the empty space", text: "The zeroes at the end of nums1 are free positions. What happens if you copy nums2 into those positions first?" },
    { title: "Think about order", text: "After copying, the values are all present but not necessarily sorted. The two original parts were already sorted. Can you use that fact?" },
    { title: "Start at the right", text: "The largest remaining value must go into the last free position. Compare the last real value in each array and move backward." }
  ],
  bruteSteps: [
    "Copy nums2[0] into nums1[m], nums2[1] into nums1[m + 1], and continue until nums2 is copied.",
    "Now nums1 contains every value, but the combined array may not be sorted.",
    "Use bubble sort: compare each pair of neighbours and swap them when the left value is larger.",
    "Repeat passes until the largest values have moved to the right and the whole array is sorted."
  ],
  bruteRun: [
    { step: "Start", array: "[1, 2, 3, 0, 0, 0]", why: "Only the first three positions contain real values." },
    { step: "Copy", array: "[1, 2, 3, 2, 5, 6]", why: "All values are now in nums1." },
    { step: "Sort", array: "[1, 2, 2, 3, 5, 6]", why: "Bubble sort orders the combined array." }
  ],
  optimizedSteps: [
    "Set i = m - 1, the last real value in nums1.",
    "Set j = n - 1, the last value in nums2.",
    "Set k = m + n - 1, the last free position in nums1.",
    "While j is at least zero, compare nums1[i] and nums2[j]. If i is already below zero, take nums2[j].",
    "Write the larger value at nums1[k]. Move the pointer you used one step left, then move k one step left.",
    "Stop when j becomes negative. Any unused nums1 values are already in the correct places."
  ],
  pointers: [
    { name: "i", meaning: "Points to the last unused real value in nums1." },
    { name: "j", meaning: "Points to the last unused value in nums2." },
    { name: "k", meaning: "Points to the last empty position in nums1." }
  ],
  optimizedRun: [
    { i: 2, j: 2, k: 5, compare: "3 vs 6", write: "nums1[5] = 6", why: "6 is larger, so it belongs in the last position." },
    { i: 2, j: 1, k: 4, compare: "3 vs 5", write: "nums1[4] = 5", why: "5 is now the largest unused value." },
    { i: 2, j: 0, k: 3, compare: "3 vs 2", write: "nums1[3] = 3", why: "3 is larger, so take it from nums1." },
    { i: 1, j: 0, k: 2, compare: "2 vs 2", write: "nums1[2] = 2", why: "On a tie, this code takes nums2. Either equal value is valid." },
    { i: 1, j: -1, k: 1, compare: "Stop", write: "No write needed", why: "nums2 is empty. nums1's remaining prefix is already in order." }
  ],
  complexity: [
    { name: "Brute force (bubble sort)", time: "O((m+n)^2)", space: "O(1)", reason: "Bubble sort may compare a quadratic number of pairs. It sorts nums1 in place." },
    { name: "Optimized (three pointers)", time: "O(m+n)", space: "O(1)", reason: "Each pointer only moves left. No extra array is created." }
  ],
  edgeCases: [
    "m = 0: nums1 has no real values. Copy all of nums2.",
    "n = 0: nums2 is empty. Leave nums1 unchanged.",
    "All values in nums1 are smaller than values in nums2.",
    "All values in nums2 are smaller than values in nums1.",
    "Equal values and negative values appear in either array."
  ],
  mistakes: [
    "Setting k = m + n. The last valid index is m + n - 1.",
    "Starting at the front. This can overwrite a nums1 value that has not been compared yet.",
    "Looping while i >= 0. nums2 may still have values that must be copied.",
    "Forgetting to check i >= 0 before reading nums1[i].",
    "Returning a new array instead of changing nums1 in place."
  ],
  revision: {
    idea: "Fill the destination array from right to left. Put the larger of the two largest unused values into the last free slot.",
    complexity: "O(m + n) time and O(1) extra space."
  },
  interviewExplanation: "I will merge from the back because nums1 has free space at its end. I keep one pointer at the last real value of nums1, one at the last value of nums2, and one at the last free position. At each step, I place the larger of the two values into the free position and move the matching pointer left. I stop when nums2 is empty because any remaining values in nums1 are already in order. Each value is handled at most once, so the time is O(m + n) and the extra space is O(1).",
  practiceQuestion: "What would you change if nums1 did not have empty space at the end? Explain why the current backward merge would no longer be safe without that space."
};

export const snippets = {
  brute: {
    cpp: `class Solution {
public:
    void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {
        // Fill the free part of nums1 with nums2.
        for (int j = 0; j < n; ++j) {
            nums1[m + j] = nums2[j];
        }

        // Bubble sort: swap neighbours that are out of order.
        for (int end = m + n - 1; end > 0; --end) {
            for (int i = 0; i < end; ++i) {
                if (nums1[i] > nums1[i + 1]) {
                    swap(nums1[i], nums1[i + 1]);
                }
            }
        }
    }
};`,
    python: `class Solution:
    def merge(self, nums1: List[int], m: int, nums2: List[int], n: int) -> None:
        # Copy nums2 into the free positions.
        nums1[m:m + n] = nums2

        # Bubble sort the combined array in place.
        for end in range(m + n - 1, 0, -1):
            for i in range(end):
                if nums1[i] > nums1[i + 1]:
                    nums1[i], nums1[i + 1] = nums1[i + 1], nums1[i]`,
    java: `class Solution {
    public void merge(int[] nums1, int m, int[] nums2, int n) {
        // Copy nums2 into the free positions.
        for (int j = 0; j < n; j++) {
            nums1[m + j] = nums2[j];
        }

        // Bubble sort the combined array in place.
        for (int end = m + n - 1; end > 0; end--) {
            for (int i = 0; i < end; i++) {
                if (nums1[i] > nums1[i + 1]) {
                    int temp = nums1[i];
                    nums1[i] = nums1[i + 1];
                    nums1[i + 1] = temp;
                }
            }
        }
    }
}`,
    javascript: `var merge = function(nums1, m, nums2, n) {
    // Copy nums2 into the free positions.
    for (let j = 0; j < n; j++) {
        nums1[m + j] = nums2[j];
    }

    // Bubble sort the combined array in place.
    for (let end = m + n - 1; end > 0; end--) {
        for (let i = 0; i < end; i++) {
            if (nums1[i] > nums1[i + 1]) {
                [nums1[i], nums1[i + 1]] = [nums1[i + 1], nums1[i]];
            }
        }
    }
};`
  },
  optimized: {
    cpp: `class Solution {
public:
    void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {
        int i = m - 1;       // Last real value in nums1.
        int j = n - 1;       // Last value in nums2.
        int k = m + n - 1;   // Last free position in nums1.

        // Stop when every value from nums2 has been placed.
        while (j >= 0) {
            if (i >= 0 && nums1[i] > nums2[j]) {
                nums1[k] = nums1[i];
                --i;
            } else {
                nums1[k] = nums2[j];
                --j;
            }
            --k;
        }
    }
};`,
    python: `class Solution:
    def merge(self, nums1: List[int], m: int, nums2: List[int], n: int) -> None:
        i, j, k = m - 1, n - 1, m + n - 1

        # Keep going until nums2 has no values left.
        while j >= 0:
            if i >= 0 and nums1[i] > nums2[j]:
                nums1[k] = nums1[i]
                i -= 1
            else:
                nums1[k] = nums2[j]
                j -= 1
            k -= 1`,
    java: `class Solution {
    public void merge(int[] nums1, int m, int[] nums2, int n) {
        int i = m - 1;       // Last real value in nums1.
        int j = n - 1;       // Last value in nums2.
        int k = m + n - 1;   // Last free position in nums1.

        // Stop when every value from nums2 has been placed.
        while (j >= 0) {
            if (i >= 0 && nums1[i] > nums2[j]) {
                nums1[k] = nums1[i];
                i--;
            } else {
                nums1[k] = nums2[j];
                j--;
            }
            k--;
        }
    }
}`,
    javascript: `var merge = function(nums1, m, nums2, n) {
    let i = m - 1;       // Last real value in nums1.
    let j = n - 1;       // Last value in nums2.
    let k = m + n - 1;   // Last free position in nums1.

    // Stop when every value from nums2 has been placed.
    while (j >= 0) {
        if (i >= 0 && nums1[i] > nums2[j]) {
            nums1[k] = nums1[i];
            i--;
        } else {
            nums1[k] = nums2[j];
            j--;
        }
        k--;
    }
};`
  }
};

export const codeNotes = {
  brute: [
    "The first loop copies nums2 into the empty part of nums1.",
    "The nested loops make bubble sort compare neighbouring values. A swap puts the smaller value on the left.",
    "This is easy to follow, but it ignores the fact that both input parts were already sorted."
  ],
  optimized: [
    "i and j look at the largest unused values in the two sorted parts.",
    "k points to the last position that still needs a value.",
    "The larger value is written at k. Moving backward protects unread values in nums1.",
    "The loop only needs to continue while j >= 0. Any remaining nums1 prefix is already sorted and in place."
  ]
};
