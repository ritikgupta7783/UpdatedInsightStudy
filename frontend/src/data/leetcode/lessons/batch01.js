import { row, recorder } from "./frames.js";

const R = String.raw;
const many = (rand, n, low, high) => Array.from({ length: n }, () => rand(low, high));

export default [
// ───────────────────────── 169 Majority Element
{
  id: 169, pattern: "Voting / counting", related: [274, 189],
  name: "majorityElement", params: [["nums", "int[]"]], returns: "int",
  problem: "You get a list of numbers. One number appears more than half of the time. Find that number. It is called the majority element.",
  examples: [
    { args: [[2, 2, 1, 1, 1, 2, 2]], expected: 2, note: "There are 7 values. 2 appears 4 times, which is more than 7 / 2." },
    { args: [[3, 2, 3]], expected: 3, note: "3 appears 2 times out of 3." },
  ],
  constraints: ["1 to 50,000 numbers: checking every pair could take 2.5 billion steps, so aim for one pass.", "A majority element always exists, so you never need to handle “no answer”.", "Values may be negative. Do not use them as array indexes."],
  hints: ["Can you count how often each value appears?", "The majority has more copies than all the other values put together.", "If you cancel one majority value against one different value again and again, what is left?"],
  question: "What does “more than half” promise that “most frequent” does not?",
  observation: "Throw away two different numbers together. The majority loses at most one copy while the others lose at least one, so the majority still wins in what remains.",
  brute: {
    idea: "Take each number and count its copies in the whole list. The first number with more than n/2 copies is the answer.",
    steps: ["Pick a candidate from left to right.", "Count how many values equal it.", "If the count is more than n/2, return it."],
    trace(nums) {
      const { frames, add } = recorder();
      for (let i = 0; i < nums.length; i++) {
        const same = nums.map((v, j) => (v === nums[i] ? j : -1)).filter(j => j >= 0);
        const win = same.length > Math.floor(nums.length / 2);
        add(win ? "Found" : "Count", `${nums[i]} appears ${same.length} times. ${win ? "That is more than half, so return it." : "That is not more than half, so try the next value."}`, [row("nums", nums, { i }, same)], { count: same.length, need: Math.floor(nums.length / 2) + 1 });
        if (win) return { frames, result: nums[i] };
      }
      return { frames, result: -1 };
    },
    works: "The outer loop chooses a value. The inner loop counts it. Nothing extra is stored, but the same work is repeated for equal values.",
    improve: "It can scan the whole list once for every element.", time: "O(n²)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int majorityElement(vector<int>& nums) {
        for (int candidate : nums) {
            int count = 0;
            for (int x : nums) count += (x == candidate);   // count every copy
            if (count > (int)nums.size() / 2) return candidate;
        }
        return -1;                                          // never reached
    }
};`,
      python: R`
class Solution:
    def majorityElement(self, nums: List[int]) -> int:
        for candidate in nums:
            # count every copy of this value
            if nums.count(candidate) > len(nums) // 2:
                return candidate
        return -1  # never reached`,
      java: R`
class Solution {
    public int majorityElement(int[] nums) {
        for (int candidate : nums) {
            int count = 0;
            for (int x : nums) if (x == candidate) count++;  // count every copy
            if (count > nums.length / 2) return candidate;
        }
        return -1;                                           // never reached
    }
}`,
      javascript: R`
var majorityElement = function(nums) {
    for (const candidate of nums) {
        let count = 0;
        for (const x of nums) if (x === candidate) count++;  // count every copy
        if (count > Math.floor(nums.length / 2)) return candidate;
    }
    return -1;                                               // never reached
};`,
    },
  },
  optimized: {
    idea: "Boyer–Moore voting. Keep one candidate and a score. A matching value adds 1. A different value removes 1. When the score is 0, pick a new candidate.",
    steps: ["Start with score 0.", "If the score is 0, the current value becomes the candidate.", "Add 1 if the value equals the candidate, else subtract 1.", "Return the candidate at the end."],
    trace(nums) {
      const { frames, add } = recorder();
      let candidate = 0, score = 0;
      nums.forEach((x, i) => {
        const fresh = score === 0;
        if (fresh) candidate = x;
        score += x === candidate ? 1 : -1;
        add(fresh ? "New candidate" : x === candidate ? "Support" : "Cancel", fresh ? `The score was 0, so ${x} becomes the candidate with score 1.` : x === candidate ? `${x} matches the candidate, so the score goes up.` : `${x} is different. It cancels one vote for ${candidate}.`, [row("nums", nums, { i }, [i])], { candidate, score });
      });
      return { frames, result: candidate };
    },
    works: "Two variables replace the whole count table. The score is not the real count; it is how many candidate votes have not been cancelled yet.",
    correct: "Each cancellation removes two different values. The majority has more than half of all copies, so cancellations cannot remove all of them. It must be the final candidate.",
    time: "O(n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int majorityElement(vector<int>& nums) {
        int candidate = 0, score = 0;
        for (int x : nums) {
            if (score == 0) candidate = x;          // old votes cancelled out
            score += (x == candidate) ? 1 : -1;     // support or cancel
        }
        return candidate;
    }
};`,
      python: R`
class Solution:
    def majorityElement(self, nums: List[int]) -> int:
        candidate, score = 0, 0
        for x in nums:
            if score == 0:            # old votes cancelled out
                candidate = x
            score += 1 if x == candidate else -1
        return candidate`,
      java: R`
class Solution {
    public int majorityElement(int[] nums) {
        int candidate = 0, score = 0;
        for (int x : nums) {
            if (score == 0) candidate = x;          // old votes cancelled out
            score += (x == candidate) ? 1 : -1;     // support or cancel
        }
        return candidate;
    }
}`,
      javascript: R`
var majorityElement = function(nums) {
    let candidate = 0, score = 0;
    for (const x of nums) {
        if (score === 0) candidate = x;             // old votes cancelled out
        score += x === candidate ? 1 : -1;          // support or cancel
    }
    return candidate;
};`,
    },
  },
  alternative: "Sort the list and return the middle value: a value filling more than half the list must cover the middle. It takes O(n log n) time, but it is a one-line idea worth knowing.",
  edges: ["One element is its own majority.", "All values equal.", "The majority appears mostly at the end."],
  mistakes: ["Using >= n/2 instead of more than n/2.", "Treating the score as the real count.", "Using voting when a majority is not guaranteed, without a second counting pass."],
  takeaway: "Different values cancel in pairs. Only a true majority survives. O(n) time, O(1) space.",
  interview: "“A majority appears more than n/2 times, so pairing it with different values can never remove all of it. I keep a candidate and a score, and replace the candidate when the score is zero. That is one pass and constant space.”",
  practice: "What changes if a majority might not exist? (Add a second pass that counts the candidate.)",
  edgeArgs: [[[5]], [[-1, -1, -1]]],
  random: rand => { const n = rand(1, 12), major = rand(-5, 5), k = Math.floor(n / 2) + 1; const a = [...Array(k).fill(major), ...many(rand, n - k, -5, 5)]; return [a.map(v => [rand(0, 999), v]).sort((x, y) => x[0] - y[0]).map(p => p[1])]; },
},
// ───────────────────────── 189 Rotate Array
{
  id: 189, pattern: "Reversal trick", related: [169, 238],
  name: "rotate", params: [["nums", "int[]"], ["k", "int"]], returns: "void",
  problem: "Move every value k places to the right. Values that fall off the end come back at the start. Change the given list itself; return nothing.",
  examples: [
    { args: [[1, 2, 3, 4, 5, 6, 7], 3], expected: [5, 6, 7, 1, 2, 3, 4], note: "The last 3 values move to the front." },
    { args: [[-1, -100, 3, 99], 2], expected: [3, 99, -1, -100], note: "The last 2 values move to the front." },
  ],
  constraints: ["Up to 100,000 values and k up to 100,000: moving one step at a time may be too slow.", "k can be bigger than the length. Rotating n times changes nothing, so use k % n."],
  hints: ["What happens when k equals the length?", "After rotating, which block of values is now in front?", "Reverse the whole list. What is still wrong, and how can two more reversals fix it?"],
  question: "Can we move two blocks past each other without a second array?",
  observation: "The answer is the last k values followed by the first n−k. Reversing the whole list puts both blocks in the right places but backwards, so reverse each block again.",
  brute: {
    idea: "Rotate by one step, k times. One step saves the last value, shifts everything right, and puts the saved value in front.",
    steps: ["Set k = k % n.", "Save the last value.", "Shift all other values one place right.", "Put the saved value at index 0. Repeat k times."],
    trace(nums, k) {
      const { frames, add } = recorder();
      const n = nums.length; k %= n;
      add("Start", `Only k % n = ${k} rotations are needed.`, [row("nums", nums)], { k });
      for (let t = 1; t <= k; t++) {
        const last = nums[n - 1];
        for (let i = n - 1; i > 0; i--) nums[i] = nums[i - 1];
        nums[0] = last;
        add(`Rotation ${t}`, `${last} moves from the end to the front; all others shift right.`, [row("nums", nums, {}, [0])], { done: t });
      }
      return { frames, result: nums };
    },
    works: "Each rotation touches all n values. No extra array is used.",
    improve: "With large n and k this is about 10 billion moves.", time: "O(n·k), where k is taken modulo n", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    void rotate(vector<int>& nums, int k) {
        int n = nums.size();
        for (int t = 0; t < k % n; t++) {
            int last = nums[n - 1];                             // save before overwrite
            for (int i = n - 1; i > 0; i--) nums[i] = nums[i - 1];
            nums[0] = last;
        }
    }
};`,
      python: R`
class Solution:
    def rotate(self, nums: List[int], k: int) -> None:
        n = len(nums)
        for _ in range(k % n):
            last = nums[n - 1]            # save before overwrite
            for i in range(n - 1, 0, -1):
                nums[i] = nums[i - 1]
            nums[0] = last`,
      java: R`
class Solution {
    public void rotate(int[] nums, int k) {
        int n = nums.length;
        for (int t = 0; t < k % n; t++) {
            int last = nums[n - 1];                             // save before overwrite
            for (int i = n - 1; i > 0; i--) nums[i] = nums[i - 1];
            nums[0] = last;
        }
    }
}`,
      javascript: R`
var rotate = function(nums, k) {
    const n = nums.length;
    for (let t = 0; t < k % n; t++) {
        const last = nums[n - 1];                               // save before overwrite
        for (let i = n - 1; i > 0; i--) nums[i] = nums[i - 1];
        nums[0] = last;
    }
};`,
    },
  },
  optimized: {
    idea: "Reverse three times: the whole list, then the first k values, then the rest.",
    steps: ["Set k = k % n.", "Reverse all values.", "Reverse indexes 0 to k−1.", "Reverse indexes k to n−1."],
    trace(nums, k) {
      const { frames, add } = recorder();
      const n = nums.length; k %= n;
      add("Start", `k % n = ${k}.`, [row("nums", nums)], { k });
      const flip = (l, r, label) => {
        while (l < r) {
          [nums[l], nums[r]] = [nums[r], nums[l]];
          add(label, `Swap the values at l = ${l} and r = ${r}, then move both pointers inward.`, [row("nums", nums, { l, r }, [l, r])]);
          l++; r--;
        }
      };
      flip(0, n - 1, "Reverse all");
      flip(0, k - 1, "Reverse first k");
      flip(k, n - 1, "Reverse the rest");
      return { frames, result: nums };
    },
    works: "A reverse swaps the two ends and walks inward. Three reverses use only a few index variables.",
    correct: "Split the list into A (first n−k) and B (last k). We want BA. Reversing AB gives reversed B followed by reversed A. Reversing each part restores B and A.",
    time: "O(n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    void rotate(vector<int>& nums, int k) {
        k %= nums.size();                             // full turns change nothing
        reverse(nums.begin(), nums.end());            // blocks swap places, backwards
        reverse(nums.begin(), nums.begin() + k);      // fix the front block
        reverse(nums.begin() + k, nums.end());        // fix the back block
    }
};`,
      python: R`
class Solution:
    def rotate(self, nums: List[int], k: int) -> None:
        n = len(nums)
        k %= n                      # full turns change nothing

        def flip(left, right):
            while left < right:
                nums[left], nums[right] = nums[right], nums[left]
                left += 1
                right -= 1

        flip(0, n - 1)              # blocks swap places, backwards
        flip(0, k - 1)              # fix the front block
        flip(k, n - 1)              # fix the back block`,
      java: R`
class Solution {
    public void rotate(int[] nums, int k) {
        k %= nums.length;                  // full turns change nothing
        flip(nums, 0, nums.length - 1);    // blocks swap places, backwards
        flip(nums, 0, k - 1);              // fix the front block
        flip(nums, k, nums.length - 1);    // fix the back block
    }

    private void flip(int[] a, int left, int right) {
        while (left < right) {
            int temp = a[left];
            a[left++] = a[right];
            a[right--] = temp;
        }
    }
}`,
      javascript: R`
var rotate = function(nums, k) {
    k %= nums.length;                      // full turns change nothing
    const flip = (left, right) => {
        while (left < right) {
            [nums[left], nums[right]] = [nums[right], nums[left]];
            left++;
            right--;
        }
    };
    flip(0, nums.length - 1);              // blocks swap places, backwards
    flip(0, k - 1);                        // fix the front block
    flip(k, nums.length - 1);              // fix the back block
};`,
    },
  },
  alternative: "Copy each value into a new array at (i + k) % n, then copy back. It is the easiest to write, but uses O(n) extra space.",
  edges: ["k = 0 or k equal to n: nothing changes.", "k larger than n.", "Only one value."],
  mistakes: ["Forgetting k %= n.", "Creating a new array and only reassigning the local variable, so the caller sees no change.", "Using wrong block boundaries: k−1 and k."],
  takeaway: "Reverse all, reverse first k, reverse the rest.",
  interview: "“Rotation swaps two blocks. Reversing the whole array swaps their positions but flips their order, so I reverse each block back. O(n) time and O(1) space.”",
  practice: "How would you rotate to the left by k instead?",
  edgeArgs: [[[1], 0], [[1, 2], 5]],
  random: rand => [many(rand, rand(1, 10), -9, 9), rand(0, 25)],
},
// ───────────────────────── 121 Stock I
{
  id: 121, pattern: "Running minimum", related: [122, 42],
  name: "maxProfit", params: [["prices", "int[]"]], returns: "int",
  problem: "prices[i] is a share price on day i. Buy once and sell once, on a later day. Return the biggest profit. If every trade loses money, return 0.",
  examples: [
    { args: [[7, 1, 5, 3, 6, 4]], expected: 5, note: "Buy at 1 and sell later at 6." },
    { args: [[7, 6, 4, 3, 1]], expected: 0, note: "Prices only fall, so do not trade." },
  ],
  constraints: ["Up to 100,000 days: checking all pairs is about 5 billion checks.", "Prices are 0 to 10,000, so int is safe."],
  hints: ["If you sell today, which earlier day should you have bought on?", "You only need the cheapest price seen so far.", "Keep two numbers: cheapest price and best profit."],
  question: "For a fixed selling day, what is the best buying day?",
  observation: "It is the cheapest day before it. We can remember that price while walking forward.",
  brute: {
    idea: "Try every buy day with every later sell day.",
    steps: ["Choose a buy day i.", "Try each sell day j after i.", "Keep the largest prices[j] − prices[i]."],
    trace(prices) {
      const { frames, add } = recorder();
      let best = 0;
      add("Start", "No trade yet, so the profit is 0.", [row("prices", prices)], { best });
      for (let i = 0; i < prices.length; i++) for (let j = i + 1; j < prices.length; j++) {
        const gain = prices[j] - prices[i];
        const better = gain > best;
        best = Math.max(best, gain);
        add("Try pair", `Buy ${prices[i]}, sell ${prices[j]}: profit ${gain}. ${better ? "New best." : "Not better."}`, [row("prices", prices, { i, j }, [i, j])], { best });
      }
      return { frames, result: best };
    },
    works: "Starting j at i + 1 makes sure we never sell before buying.",
    improve: "The same cheap price is searched for again and again.", time: "O(n²)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int best = 0;                                   // 0 means "do not trade"
        for (int i = 0; i < prices.size(); i++)
            for (int j = i + 1; j < prices.size(); j++) // sell after buying
                best = max(best, prices[j] - prices[i]);
        return best;
    }
};`,
      python: R`
class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        best = 0                                  # 0 means "do not trade"
        for i in range(len(prices)):
            for j in range(i + 1, len(prices)):   # sell after buying
                best = max(best, prices[j] - prices[i])
        return best`,
      java: R`
class Solution {
    public int maxProfit(int[] prices) {
        int best = 0;                                   // 0 means "do not trade"
        for (int i = 0; i < prices.length; i++)
            for (int j = i + 1; j < prices.length; j++) // sell after buying
                best = Math.max(best, prices[j] - prices[i]);
        return best;
    }
}`,
      javascript: R`
var maxProfit = function(prices) {
    let best = 0;                                       // 0 means "do not trade"
    for (let i = 0; i < prices.length; i++)
        for (let j = i + 1; j < prices.length; j++)     // sell after buying
            best = Math.max(best, prices[j] - prices[i]);
    return best;
};`,
    },
  },
  optimized: {
    idea: "Walk once. Remember the cheapest price so far, and check the profit of selling today.",
    steps: ["Set cheapest to the first price and best to 0.", "For each price, lower cheapest if needed.", "Update best with price − cheapest."],
    trace(prices) {
      const { frames, add } = recorder();
      let low = prices[0], best = 0, buy = 0;
      prices.forEach((p, i) => {
        if (p < low) { low = p; buy = i; }
        best = Math.max(best, p - low);
        add("Sell today?", `Cheapest so far is ${low}. Selling at ${p} gives ${p - low}. Best is ${best}.`, [row("prices", prices, { low: buy, today: i }, [i])], { cheapest: low, best });
      });
      return { frames, result: best };
    },
    works: "cheapest answers “where should I have bought?” and best remembers the largest answer.",
    correct: "Every trade has a selling day. For each selling day we use the lowest price up to that day, so the best trade is checked.",
    time: "O(n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int cheapest = prices[0], best = 0;
        for (int price : prices) {
            cheapest = min(cheapest, price);       // best day to have bought
            best = max(best, price - cheapest);    // sell today
        }
        return best;
    }
};`,
      python: R`
class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        cheapest, best = prices[0], 0
        for price in prices:
            cheapest = min(cheapest, price)    # best day to have bought
            best = max(best, price - cheapest) # sell today
        return best`,
      java: R`
class Solution {
    public int maxProfit(int[] prices) {
        int cheapest = prices[0], best = 0;
        for (int price : prices) {
            cheapest = Math.min(cheapest, price);    // best day to have bought
            best = Math.max(best, price - cheapest); // sell today
        }
        return best;
    }
}`,
      javascript: R`
var maxProfit = function(prices) {
    let cheapest = prices[0], best = 0;
    for (const price of prices) {
        cheapest = Math.min(cheapest, price);        // best day to have bought
        best = Math.max(best, price - cheapest);     // sell today
    }
    return best;
};`,
    },
  },
  edges: ["One day: profit 0.", "Falling prices: profit 0.", "The lowest price is on the last day; the earlier best still counts."],
  mistakes: ["Taking global maximum minus global minimum, even when the maximum comes first.", "Returning a negative number.", "Buying and selling more than once."],
  takeaway: "Selling today? Buy at the cheapest price seen so far.",
  interview: "“For each day I treat it as the selling day. The best buy is the minimum so far, which I keep in one variable. One pass, constant space.”",
  practice: "Also return the buy and sell days, not only the profit.",
  edgeArgs: [[[5]], [[2, 4, 1]]],
  random: rand => [many(rand, rand(1, 12), 0, 20)],
},
// ───────────────────────── 122 Stock II
{
  id: 122, pattern: "Greedy", related: [121, 55],
  name: "maxProfit", params: [["prices", "int[]"]], returns: "int",
  problem: "prices[i] is the price on day i. You may trade as many times as you like, but hold at most one share. You may sell and buy on the same day. Return the largest total profit.",
  examples: [
    { args: [[7, 1, 5, 3, 6, 4]], expected: 7, note: "1→5 earns 4 and 3→6 earns 3." },
    { args: [[1, 2, 3, 4, 5]], expected: 4, note: "Buy at 1, sell at 5." },
  ],
  constraints: ["Up to 30,000 days: trying every choice is impossible, one pass is ideal.", "Unlimited trades is the big difference from problem 121."],
  hints: ["Draw the prices as a line. Which parts do you want to own?", "A climb from 1 to 5 equals the sum of its daily climbs.", "Add every rise from one day to the next."],
  question: "Do we really need to find the exact buy and sell days?",
  observation: "A long rise equals the sum of its small daily rises. So collect every positive step and skip every fall.",
  brute: {
    idea: "Each day, try both choices: act (buy or sell) or wait. Take the better result.",
    steps: ["Keep track of the day and whether you hold a share.", "If holding, try selling today or waiting.", "If not holding, try buying today or waiting.", "Return the larger result."],
    trace(prices) {
      const { frames, add } = recorder();
      const solve = (day, holding) => {
        if (day === prices.length) return 0;
        const wait = solve(day + 1, holding);
        const act = holding ? prices[day] + solve(day + 1, false) : -prices[day] + solve(day + 1, true);
        return Math.max(wait, act);
      };
      let cash = 0, holding = false;
      // Replay one best path so each choice can be shown.
      for (let day = 0; day < Math.min(prices.length, 14); day++) {
        const wait = solve(day + 1, holding);
        const act = holding ? prices[day] + solve(day + 1, false) : -prices[day] + solve(day + 1, true);
        let choice = "Wait";
        if (act > wait) { choice = holding ? "Sell" : "Buy"; cash += holding ? prices[day] : -prices[day]; holding = !holding; }
        add(choice, `Day ${day}: waiting can still earn ${wait}; ${holding && choice === "Buy" ? "buying" : choice === "Sell" ? "selling" : "acting"} gives ${act}. Choose the larger one.`, [row("prices", prices, { day }, [day])], { cash, holding });
      }
      return { frames, result: solve(0, false) };
    },
    works: "The recursive function returns the most money you can still gain from this day. The animation follows the winning choice at each day.",
    improve: "Two choices per day means about 2ⁿ paths.", time: "O(2ⁿ)", space: "O(n) recursion stack",
    code: {
      cpp: R`
class Solution {
public:
    int maxProfit(vector<int>& prices) { return solve(prices, 0, false); }
private:
    int solve(vector<int>& p, int day, bool holding) {
        if (day == p.size()) return 0;
        int wait = solve(p, day + 1, holding);
        int act = holding ? p[day] + solve(p, day + 1, false)    // sell
                          : -p[day] + solve(p, day + 1, true);   // buy
        return max(wait, act);
    }
};`,
      python: R`
class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        def solve(day, holding):
            if day == len(prices):
                return 0
            wait = solve(day + 1, holding)
            if holding:
                act = prices[day] + solve(day + 1, False)    # sell
            else:
                act = -prices[day] + solve(day + 1, True)    # buy
            return max(wait, act)

        return solve(0, False)`,
      java: R`
class Solution {
    public int maxProfit(int[] prices) { return solve(prices, 0, false); }

    private int solve(int[] p, int day, boolean holding) {
        if (day == p.length) return 0;
        int wait = solve(p, day + 1, holding);
        int act = holding ? p[day] + solve(p, day + 1, false)    // sell
                          : -p[day] + solve(p, day + 1, true);   // buy
        return Math.max(wait, act);
    }
}`,
      javascript: R`
var maxProfit = function(prices) {
    const solve = (day, holding) => {
        if (day === prices.length) return 0;
        const wait = solve(day + 1, holding);
        const act = holding ? prices[day] + solve(day + 1, false)    // sell
                            : -prices[day] + solve(day + 1, true);   // buy
        return Math.max(wait, act);
    };
    return solve(0, false);
};`,
    },
  },
  optimized: {
    idea: "Add every increase between neighbouring days.",
    steps: ["Start total at 0.", "Compare each day with the day before.", "If the price rose, add the difference."],
    trace(prices) {
      const { frames, add } = recorder();
      let total = 0;
      add("Start", "Total profit starts at 0.", [row("prices", prices)], { total });
      for (let i = 1; i < prices.length; i++) {
        const diff = prices[i] - prices[i - 1];
        total += Math.max(0, diff);
        add(diff > 0 ? "Take rise" : "Skip", diff > 0 ? `${prices[i - 1]} → ${prices[i]} is a rise of ${diff}, so add it.` : `${prices[i - 1]} → ${prices[i]} does not rise, so stay out.`, [row("prices", prices, { prev: i - 1, i }, [i - 1, i])], { total });
      }
      return { frames, result: total };
    },
    works: "max(0, today − yesterday) keeps rises and ignores falls.",
    correct: "Any trade's profit is the sum of the daily changes while holding. No plan can beat taking every positive change and no negative one, and same-day sell and buy makes that plan allowed.",
    time: "O(n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int total = 0;
        for (int i = 1; i < prices.size(); i++)
            total += max(0, prices[i] - prices[i - 1]);   // keep only rises
        return total;
    }
};`,
      python: R`
class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        total = 0
        for i in range(1, len(prices)):
            total += max(0, prices[i] - prices[i - 1])    # keep only rises
        return total`,
      java: R`
class Solution {
    public int maxProfit(int[] prices) {
        int total = 0;
        for (int i = 1; i < prices.length; i++)
            total += Math.max(0, prices[i] - prices[i - 1]);   // keep only rises
        return total;
    }
}`,
      javascript: R`
var maxProfit = function(prices) {
    let total = 0;
    for (let i = 1; i < prices.length; i++)
        total += Math.max(0, prices[i] - prices[i - 1]);       // keep only rises
    return total;
};`,
    },
  },
  edges: ["One day: 0.", "Prices only fall: 0.", "Equal neighbours add nothing."],
  mistakes: ["Reusing the one-trade solution from problem 121.", "Adding falls as negative profit.", "Thinking two shares can be held at once."],
  takeaway: "Unlimited trades: add every upward step.",
  interview: "“A multi-day gain is the sum of daily differences, so I add each positive difference. It is optimal because it takes all gains and no losses.”",
  practice: "Why does this greedy idea fail if each trade has a fee?",
  edgeArgs: [[[3]], [[2, 2, 2]]],
  random: rand => [many(rand, rand(1, 10), 0, 20)],
},
// ───────────────────────── 55 Jump Game
{
  id: 55, pattern: "Greedy reach", related: [45, 122],
  name: "canJump", params: [["nums", "int[]"]], returns: "bool",
  problem: "You stand on the first position. Each value tells you the longest jump you may take from there; shorter jumps are allowed. Can you reach the last position?",
  examples: [
    { args: [[2, 3, 1, 1, 4]], expected: true, note: "Jump 1 step to index 1, then 3 steps to the end." },
    { args: [[3, 2, 1, 0, 4]], expected: false, note: "Every path lands on index 3, which has value 0." },
  ],
  constraints: ["Up to 10,000 positions.", "Jump values go up to 100,000, so a jump can be far past the end.", "You only need yes or no, not the path."],
  hints: ["Which positions can reach the end directly?", "If you can reach index i, can you also reach everything before it?", "Track only the farthest index you can reach."],
  question: "Do we need to know which jumps we took?",
  observation: "Reachable positions form one unbroken block from the start, so one number, its right end, describes it.",
  brute: {
    idea: "Work from the back. A position is good if it can jump to a good position.",
    steps: ["Mark the last position good.", "Move left one position at a time.", "Check every landing spot within its jump.", "The answer is whether index 0 is good."],
    trace(nums) {
      const { frames, add } = recorder();
      const n = nums.length, good = Array(n).fill("?");
      good[n - 1] = "yes";
      add("Start", "The last position is already the goal.", [row("nums", nums), row("good?", good, {}, [n - 1])]);
      for (let i = n - 2; i >= 0; i--) {
        let found = false;
        for (let j = i + 1; j < n && j <= i + nums[i]; j++) if (good[j] === "yes") { found = true; break; }
        good[i] = found ? "yes" : "no";
        add("Check", `From index ${i} you can jump up to ${nums[i]}. ${found ? "It reaches a good position." : "It reaches no good position."}`, [row("nums", nums, { i }, [i]), row("good?", good, { i }, [i])]);
      }
      return { frames, result: good[0] === "yes" };
    },
    works: "This is dynamic programming: save each position's answer so it is not computed twice.",
    improve: "Each position may look at many landing spots.", time: "O(n²)", space: "O(n)",
    code: {
      cpp: R`
class Solution {
public:
    bool canJump(vector<int>& nums) {
        int n = nums.size();
        vector<bool> good(n, false);
        good[n - 1] = true;                       // the goal
        for (int i = n - 2; i >= 0; i--)
            for (int j = i + 1; j < n && j <= i + nums[i]; j++)
                if (good[j]) { good[i] = true; break; }
        return good[0];
    }
};`,
      python: R`
class Solution:
    def canJump(self, nums: List[int]) -> bool:
        n = len(nums)
        good = [False] * n
        good[n - 1] = True                        # the goal
        for i in range(n - 2, -1, -1):
            for j in range(i + 1, min(n, i + nums[i] + 1)):
                if good[j]:
                    good[i] = True
                    break
        return good[0]`,
      java: R`
class Solution {
    public boolean canJump(int[] nums) {
        int n = nums.length;
        boolean[] good = new boolean[n];
        good[n - 1] = true;                       // the goal
        for (int i = n - 2; i >= 0; i--)
            for (int j = i + 1; j < n && j <= i + nums[i]; j++)
                if (good[j]) { good[i] = true; break; }
        return good[0];
    }
}`,
      javascript: R`
var canJump = function(nums) {
    const n = nums.length;
    const good = new Array(n).fill(false);
    good[n - 1] = true;                           // the goal
    for (let i = n - 2; i >= 0; i--)
        for (let j = i + 1; j < n && j <= i + nums[i]; j++)
            if (good[j]) { good[i] = true; break; }
    return good[0];
};`,
    },
  },
  optimized: {
    idea: "Scan left to right and keep the farthest reachable index.",
    steps: ["reach starts at 0.", "If the current index is beyond reach, return false.", "Otherwise set reach to max(reach, i + nums[i]).", "If the scan finishes, return true."],
    trace(nums) {
      const { frames, add } = recorder();
      let reach = 0;
      for (let i = 0; i < nums.length; i++) {
        if (i > reach) {
          add("Stuck", `Index ${i} is beyond the farthest reach ${reach}.`, [row("nums", nums, { i }, [i])], { reach });
          return { frames, result: false };
        }
        reach = Math.max(reach, i + nums[i]);
        add("Extend", `From index ${i} you can get to ${i + nums[i]}. Farthest reach is ${reach}.`, [row("nums", nums, { i, ...(reach < nums.length && { reach }) }, [i])], { reach });
      }
      return { frames, result: true };
    },
    works: "The check i > reach detects a gap. Otherwise the current position may push reach farther.",
    correct: "Every index up to reach is reachable, because shorter jumps are allowed. If we meet an index past reach, no earlier position can get there.",
    time: "O(n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    bool canJump(vector<int>& nums) {
        int reach = 0;                             // farthest reachable index
        for (int i = 0; i < nums.size(); i++) {
            if (i > reach) return false;           // there is a gap
            reach = max(reach, i + nums[i]);
        }
        return true;
    }
};`,
      python: R`
class Solution:
    def canJump(self, nums: List[int]) -> bool:
        reach = 0                        # farthest reachable index
        for i, jump in enumerate(nums):
            if i > reach:                # there is a gap
                return False
            reach = max(reach, i + jump)
        return True`,
      java: R`
class Solution {
    public boolean canJump(int[] nums) {
        int reach = 0;                             // farthest reachable index
        for (int i = 0; i < nums.length; i++) {
            if (i > reach) return false;           // there is a gap
            reach = Math.max(reach, i + nums[i]);
        }
        return true;
    }
}`,
      javascript: R`
var canJump = function(nums) {
    let reach = 0;                                 // farthest reachable index
    for (let i = 0; i < nums.length; i++) {
        if (i > reach) return false;               // there is a gap
        reach = Math.max(reach, i + nums[i]);
    }
    return true;
};`,
    },
  },
  edges: ["One position: already at the end, so true even if its value is 0.", "A 0 that can be jumped over is harmless.", "First value 0 with more than one position: false."],
  mistakes: ["Returning false at the first 0.", "Always taking the longest jump.", "Updating reach before checking i > reach."],
  takeaway: "Keep the farthest reach. A position past it means failure.",
  interview: "“The reachable indexes are one continuous range from 0, so I only track its right end. One pass, constant space.”",
  practice: "Next, find the fewest jumps (problem 45).",
  edgeArgs: [[[0]], [[0, 1]], [[2, 0, 0]]],
  random: rand => [many(rand, rand(1, 10), 0, 3)],
},
// ───────────────────────── 45 Jump Game II
{
  id: 45, pattern: "Greedy levels", related: [55, 134],
  name: "jump", params: [["nums", "int[]"]], returns: "int",
  problem: "You start at index 0. nums[i] is the longest jump from index i. Return the fewest jumps needed to reach the last index. The tests guarantee it can be reached.",
  examples: [
    { args: [[2, 3, 1, 1, 4]], expected: 2, note: "0 → 1 → 4." },
    { args: [[2, 3, 0, 1, 4]], expected: 2, note: "0 → 1 → 4 again." },
  ],
  constraints: ["Up to 10,000 positions.", "The end is always reachable, so no failure case is needed."],
  hints: ["Which indexes can you reach with exactly one jump?", "From that whole group, how far can the second jump go?", "When you finish a group, count one jump."],
  question: "Can we group positions by the number of jumps needed?",
  observation: "Positions reachable in 0, 1, 2… jumps form ranges side by side. The next range ends at the farthest reach from the current one.",
  brute: {
    idea: "For each position, store the fewest jumps to reach it, and update every position it can jump to.",
    steps: ["Index 0 needs 0 jumps.", "For each i, look at every landing j.", "Set jumps[j] to the smaller of its value and jumps[i] + 1."],
    trace(nums) {
      const { frames, add } = recorder();
      const n = nums.length, best = Array(n).fill("∞");
      best[0] = 0;
      add("Start", "Index 0 needs no jumps.", [row("nums", nums), row("jumps", best, {}, [0])]);
      for (let i = 0; i < n - 1; i++) {
        const changed = [];
        for (let j = i + 1; j < n && j <= i + nums[i]; j++) if (best[j] === "∞" || best[i] + 1 < best[j]) { best[j] = best[i] + 1; changed.push(j); }
        add("Spread", `Index ${i} needs ${best[i]} jumps. ${changed.length ? `Indexes ${changed.join(", ")} can now be reached with ${best[i] + 1}.` : "It improves nothing."}`, [row("nums", nums, { i }, [i]), row("jumps", best, { i }, changed)]);
      }
      return { frames, result: best[n - 1] };
    },
    works: "Each entry in jumps is final by the time the loop reaches it, because only earlier indexes can improve it.",
    improve: "Every index may update many others.", time: "O(n²)", space: "O(n)",
    code: {
      cpp: R`
class Solution {
public:
    int jump(vector<int>& nums) {
        int n = nums.size();
        vector<int> jumps(n, n);                    // n acts as "not reached"
        jumps[0] = 0;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n && j <= i + nums[i]; j++)
                jumps[j] = min(jumps[j], jumps[i] + 1);
        return jumps[n - 1];
    }
};`,
      python: R`
class Solution:
    def jump(self, nums: List[int]) -> int:
        n = len(nums)
        jumps = [n] * n                  # n acts as "not reached"
        jumps[0] = 0
        for i in range(n):
            for j in range(i + 1, min(n, i + nums[i] + 1)):
                jumps[j] = min(jumps[j], jumps[i] + 1)
        return jumps[n - 1]`,
      java: R`
class Solution {
    public int jump(int[] nums) {
        int n = nums.length;
        int[] jumps = new int[n];
        Arrays.fill(jumps, n);                      // n acts as "not reached"
        jumps[0] = 0;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n && j <= i + nums[i]; j++)
                jumps[j] = Math.min(jumps[j], jumps[i] + 1);
        return jumps[n - 1];
    }
}`,
      javascript: R`
var jump = function(nums) {
    const n = nums.length;
    const jumps = new Array(n).fill(n);             // n acts as "not reached"
    jumps[0] = 0;
    for (let i = 0; i < n; i++)
        for (let j = i + 1; j < n && j <= i + nums[i]; j++)
            jumps[j] = Math.min(jumps[j], jumps[i] + 1);
    return jumps[n - 1];
};`,
    },
  },
  optimized: {
    idea: "Track the end of the current jump's range and the farthest point the next jump can reach.",
    steps: ["Keep jumps = 0, end = 0, far = 0.", "For each index except the last, update far.", "When i reaches end, take a jump and set end = far."],
    trace(nums) {
      const { frames, add } = recorder();
      let jumps = 0, end = 0, far = 0;
      add("Start", "With 0 jumps only index 0 is covered.", [row("nums", nums)], { jumps, end, far });
      for (let i = 0; i < nums.length - 1; i++) {
        far = Math.max(far, i + nums[i]);
        const edge = i === end;
        if (edge) { jumps++; end = far; }
        add(edge ? "Jump" : "Look", edge ? `Index ${i} ends the current range. Take one jump; it covers up to ${end}.` : `From index ${i}, the next jump could reach ${far}.`, [row("nums", nums, { i }, [i])], { jumps, end, far });
      }
      return { frames, result: jumps };
    },
    works: "We do not decide where to land. We only decide when another jump becomes necessary.",
    correct: "After k jumps, the farthest covered index is as large as possible. To pass it you must use one more jump, so the count is the smallest possible.",
    time: "O(n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int jump(vector<int>& nums) {
        int jumps = 0, end = 0, far = 0;
        for (int i = 0; i + 1 < nums.size(); i++) {   // stop before the goal
            far = max(far, i + nums[i]);
            if (i == end) {                           // current range is used up
                jumps++;
                end = far;
            }
        }
        return jumps;
    }
};`,
      python: R`
class Solution:
    def jump(self, nums: List[int]) -> int:
        jumps = end = far = 0
        for i in range(len(nums) - 1):    # stop before the goal
            far = max(far, i + nums[i])
            if i == end:                  # current range is used up
                jumps += 1
                end = far
        return jumps`,
      java: R`
class Solution {
    public int jump(int[] nums) {
        int jumps = 0, end = 0, far = 0;
        for (int i = 0; i < nums.length - 1; i++) {   // stop before the goal
            far = Math.max(far, i + nums[i]);
            if (i == end) {                           // current range is used up
                jumps++;
                end = far;
            }
        }
        return jumps;
    }
}`,
      javascript: R`
var jump = function(nums) {
    let jumps = 0, end = 0, far = 0;
    for (let i = 0; i < nums.length - 1; i++) {       // stop before the goal
        far = Math.max(far, i + nums[i]);
        if (i === end) {                              // current range is used up
            jumps++;
            end = far;
        }
    }
    return jumps;
};`,
    },
  },
  edges: ["One position: 0 jumps.", "The first jump already reaches the end: 1.", "Zeros that are jumped over."],
  mistakes: ["Looping through the last index and counting an extra jump.", "Jumping to the largest value instead of the farthest reach.", "Updating end before far."],
  takeaway: "One jump = one range. Count when you reach the range's end.",
  interview: "“It is a breadth-first search on ranges. I track the current range end and the farthest next reach, so I get the minimum in one pass with constant space.”",
  practice: "Also return the indexes you landed on.",
  edgeArgs: [[[0]], [[1, 1, 1, 1]]],
  random: rand => { const n = rand(1, 10); return [Array.from({ length: n }, () => rand(1, 4))]; },
},
// ───────────────────────── 274 H-Index
{
  id: 274, pattern: "Counting buckets", related: [169, 135],
  name: "hIndex", params: [["citations", "int[]"]], returns: "int",
  problem: "citations[i] is how many times paper i was cited. The h-index is the largest h such that at least h papers have h or more citations each.",
  examples: [
    { args: [[3, 0, 6, 1, 5]], expected: 3, note: "Three papers (3, 6, 5) have at least 3 citations. Four papers with at least 4 do not exist." },
    { args: [[1, 3, 1]], expected: 1, note: "Only one paper has 2 or more citations." },
  ],
  constraints: ["n is up to 5,000, and h can never be more than n.", "Citations up to 1,000. Anything above n can be counted as n."],
  hints: ["What is the biggest possible answer?", "For a chosen h, count the papers with at least h citations.", "Put papers into buckets 0 to n, then add the buckets from the top."],
  question: "How many papers have at least h citations, for each h?",
  observation: "h never exceeds n, so a citation count above n behaves exactly like n. Only n + 1 buckets are needed.",
  brute: {
    idea: "Try h = n, n−1, … and count the papers that qualify. The first h that works is the answer.",
    steps: ["Start with h = n.", "Count citations that are at least h.", "If the count is at least h, return h; otherwise lower h."],
    trace(citations) {
      const { frames, add } = recorder();
      for (let h = citations.length; h >= 0; h--) {
        const hit = citations.map((c, i) => (c >= h ? i : -1)).filter(i => i >= 0);
        const ok = hit.length >= h;
        add(ok ? "Found" : "Try", `h = ${h}: ${hit.length} papers have at least ${h} citations. ${ok ? "That is enough." : "Not enough."}`, [row("citations", citations, {}, hit)], { h, papers: hit.length });
        if (ok) return { frames, result: h };
      }
      return { frames, result: 0 };
    },
    works: "Testing from the largest h means the first success is the best one.",
    improve: "Every h recounts the whole list.", time: "O(n²)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int hIndex(vector<int>& citations) {
        for (int h = citations.size(); h > 0; h--) {
            int papers = 0;
            for (int c : citations) papers += (c >= h);
            if (papers >= h) return h;          // first success is the largest
        }
        return 0;
    }
};`,
      python: R`
class Solution:
    def hIndex(self, citations: List[int]) -> int:
        for h in range(len(citations), 0, -1):
            papers = sum(1 for c in citations if c >= h)
            if papers >= h:          # first success is the largest
                return h
        return 0`,
      java: R`
class Solution {
    public int hIndex(int[] citations) {
        for (int h = citations.length; h > 0; h--) {
            int papers = 0;
            for (int c : citations) if (c >= h) papers++;
            if (papers >= h) return h;          // first success is the largest
        }
        return 0;
    }
}`,
      javascript: R`
var hIndex = function(citations) {
    for (let h = citations.length; h > 0; h--) {
        let papers = 0;
        for (const c of citations) if (c >= h) papers++;
        if (papers >= h) return h;              // first success is the largest
    }
    return 0;
};`,
    },
  },
  optimized: {
    idea: "Count papers in buckets, then walk from bucket n downwards, adding papers until the total is at least h.",
    steps: ["Make n + 1 buckets.", "Put each paper in bucket min(citations, n).", "From h = n down, add bucket[h] to a total.", "Return h when total ≥ h."],
    trace(citations) {
      const { frames, add } = recorder();
      const n = citations.length, bucket = Array(n + 1).fill(0);
      citations.forEach((c, i) => {
        const b = Math.min(c, n);
        bucket[b]++;
        add("Fill", `${c} citations goes into bucket ${b}.`, [row("citations", citations, { i }, [i]), row("bucket (index = citations)", bucket, {}, [b])]);
      });
      let papers = 0;
      for (let h = n; h >= 0; h--) {
        papers += bucket[h];
        const ok = papers >= h;
        add(ok ? "Answer" : "Add bucket", `${papers} papers have at least ${h} citations. ${ok ? `So h = ${h}.` : "Still fewer than h."}`, [row("bucket (index = citations)", bucket, { h }, [h])], { h, papers });
        if (ok) return { frames, result: h };
      }
      return { frames, result: 0 };
    },
    works: "The running total after adding bucket h equals the number of papers with at least h citations.",
    correct: "h is checked from high to low and the count of qualifying papers is exact, so the first h that passes is the largest.",
    time: "O(n)", space: "O(n)",
    code: {
      cpp: R`
class Solution {
public:
    int hIndex(vector<int>& citations) {
        int n = citations.size();
        vector<int> bucket(n + 1, 0);
        for (int c : citations) bucket[min(c, n)]++;   // above n counts as n
        int papers = 0;
        for (int h = n; h > 0; h--) {
            papers += bucket[h];                       // papers with >= h citations
            if (papers >= h) return h;
        }
        return 0;
    }
};`,
      python: R`
class Solution:
    def hIndex(self, citations: List[int]) -> int:
        n = len(citations)
        bucket = [0] * (n + 1)
        for c in citations:
            bucket[min(c, n)] += 1     # above n counts as n
        papers = 0
        for h in range(n, 0, -1):
            papers += bucket[h]        # papers with >= h citations
            if papers >= h:
                return h
        return 0`,
      java: R`
class Solution {
    public int hIndex(int[] citations) {
        int n = citations.length;
        int[] bucket = new int[n + 1];
        for (int c : citations) bucket[Math.min(c, n)]++;   // above n counts as n
        int papers = 0;
        for (int h = n; h > 0; h--) {
            papers += bucket[h];                            // papers with >= h citations
            if (papers >= h) return h;
        }
        return 0;
    }
}`,
      javascript: R`
var hIndex = function(citations) {
    const n = citations.length;
    const bucket = new Array(n + 1).fill(0);
    for (const c of citations) bucket[Math.min(c, n)]++;    // above n counts as n
    let papers = 0;
    for (let h = n; h > 0; h--) {
        papers += bucket[h];                                // papers with >= h citations
        if (papers >= h) return h;
    }
    return 0;
};`,
    },
  },
  alternative: "Sort from largest to smallest and count how many positions i (starting at 1) have citations ≥ i. It takes O(n log n) time and is easy to explain.",
  edges: ["All zeros: 0.", "All very large: n.", "One paper with at least 1 citation: 1."],
  mistakes: ["Returning a citation value instead of a paper count.", "Using > h instead of ≥ h.", "Making buckets as large as the biggest citation."],
  takeaway: "h ≤ n, so bucket the counts and sum from the top.",
  interview: "“Because h cannot exceed n, I count papers in n+1 buckets and accumulate from the top until the count reaches h. O(n) time and space.”",
  practice: "If the citations were already sorted, could you use binary search?",
  edgeArgs: [[[0]], [[100]], [[0, 0, 0]]],
  random: rand => [many(rand, rand(1, 10), 0, 14)],
},
// ───────────────────────── 238 Product Except Self
{
  id: 238, pattern: "Prefix and suffix", related: [42, 135],
  name: "productExceptSelf", params: [["nums", "int[]"]], returns: "int[]",
  problem: "For every position, return the product of all the other numbers. You must run in O(n) time and must not use division.",
  examples: [
    { args: [[1, 2, 3, 4]], expected: [24, 12, 8, 6], note: "For index 0: 2 × 3 × 4 = 24." },
    { args: [[-1, 1, 0, -3, 3]], expected: [0, 0, 9, 0, 0], note: "Only the zero's own position gets a non-zero product." },
  ],
  constraints: ["Up to 100,000 numbers: O(n²) is too slow.", "Division is not allowed, and zeros would break it anyway.", "The problem guarantees the products fit in a 32-bit integer."],
  hints: ["The answer at i has two parts: left of i and right of i.", "Can you build all left products in one pass?", "Store left products in the answer, then multiply right products from the back."],
  question: "What is “everything except me” made of?",
  observation: "It is (product of everything on my left) × (product of everything on my right).",
  brute: {
    idea: "For each index, multiply all other values.",
    steps: ["Choose index i.", "Multiply every nums[j] where j ≠ i.", "Store the product at i."],
    trace(nums) {
      const { frames, add } = recorder();
      const out = Array(nums.length).fill(null);
      for (let i = 0; i < nums.length; i++) {
        let p = 1;
        for (let j = 0; j < nums.length; j++) if (j !== i) p *= nums[j];
        out[i] = p + 0;
        add("Multiply others", `Skip index ${i} and multiply the rest: ${p + 0}.`, [row("nums", nums, { i }, nums.map((_, j) => j).filter(j => j !== i)), row("answer", out, { i }, [i])]);
      }
      return { frames, result: out };
    },
    works: "The condition j ≠ i leaves out the current value.",
    improve: "It repeats almost the same multiplications for every index.", time: "O(n²)", space: "O(1) besides the output",
    code: {
      cpp: R`
class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {
        int n = nums.size();
        vector<int> answer(n, 1);
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (i != j) answer[i] *= nums[j];   // skip myself
        return answer;
    }
};`,
      python: R`
class Solution:
    def productExceptSelf(self, nums: List[int]) -> List[int]:
        answer = [1] * len(nums)
        for i in range(len(nums)):
            for j in range(len(nums)):
                if i != j:                 # skip myself
                    answer[i] *= nums[j]
        return answer`,
      java: R`
class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] answer = new int[n];
        for (int i = 0; i < n; i++) {
            answer[i] = 1;
            for (int j = 0; j < n; j++)
                if (i != j) answer[i] *= nums[j];   // skip myself
        }
        return answer;
    }
}`,
      javascript: R`
var productExceptSelf = function(nums) {
    const answer = new Array(nums.length).fill(1);
    for (let i = 0; i < nums.length; i++)
        for (let j = 0; j < nums.length; j++)
            if (i !== j) answer[i] *= nums[j];      // skip myself
    return answer.map(v => v + 0);                  // turns -0 into 0
};`,
    },
  },
  optimized: {
    idea: "First pass stores the left product at each index. Second pass goes backwards and multiplies by the right product.",
    steps: ["left = 1. For each i: answer[i] = left, then left *= nums[i].", "right = 1. Going backwards: answer[i] *= right, then right *= nums[i]."],
    trace(nums) {
      const { frames, add } = recorder();
      const n = nums.length, out = Array(n).fill(null);
      let left = 1, right = 1;
      for (let i = 0; i < n; i++) {
        out[i] = left + 0;
        add("Left pass", `Everything left of index ${i} multiplies to ${left + 0}. Store it, then include ${nums[i]}.`, [row("nums", nums, { i }, [i]), row("answer", out, { i }, [i])], { left: left + 0 });
        left *= nums[i];
      }
      for (let i = n - 1; i >= 0; i--) {
        out[i] = out[i] * right + 0;
        add("Right pass", `Everything right of index ${i} multiplies to ${right + 0}. Now answer[${i}] = ${out[i]}.`, [row("nums", nums, { i }, [i]), row("answer", out, { i }, [i])], { right: right + 0 });
        right *= nums[i];
      }
      return { frames, result: out };
    },
    works: "We write the answer before including nums[i] in the running product, so nums[i] is never part of its own answer.",
    correct: "After both passes, answer[i] is the left product times the right product, which together cover every index except i exactly once.",
    time: "O(n)", space: "O(1) besides the output",
    code: {
      cpp: R`
class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {
        int n = nums.size();
        vector<int> answer(n, 1);
        long long left = 1, right = 1;
        for (int i = 0; i < n; i++) {
            answer[i] = left;           // product before i
            left *= nums[i];
        }
        for (int i = n - 1; i >= 0; i--) {
            answer[i] *= right;         // product after i
            right *= nums[i];
        }
        return answer;
    }
};`,
      python: R`
class Solution:
    def productExceptSelf(self, nums: List[int]) -> List[int]:
        n = len(nums)
        answer = [1] * n
        left = right = 1
        for i in range(n):
            answer[i] = left            # product before i
            left *= nums[i]
        for i in range(n - 1, -1, -1):
            answer[i] *= right          # product after i
            right *= nums[i]
        return answer`,
      java: R`
class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] answer = new int[n];
        long left = 1, right = 1;
        for (int i = 0; i < n; i++) {
            answer[i] = (int) left;           // product before i
            left *= nums[i];
        }
        for (int i = n - 1; i >= 0; i--) {
            answer[i] *= (int) right;         // product after i
            right *= nums[i];
        }
        return answer;
    }
}`,
      javascript: R`
var productExceptSelf = function(nums) {
    const n = nums.length;
    const answer = new Array(n).fill(1);
    let left = 1, right = 1;
    for (let i = 0; i < n; i++) {
        answer[i] = left;               // product before i
        left *= nums[i];
    }
    for (let i = n - 1; i >= 0; i--) {
        answer[i] *= right;             // product after i
        right *= nums[i];
    }
    return answer.map(v => v + 0);      // turns -0 into 0
};`,
    },
  },
  edges: ["One zero: only its position is non-zero.", "Two zeros: every answer is 0.", "Negative numbers change the sign."],
  mistakes: ["Dividing the total product.", "Multiplying nums[i] into the running product before storing.", "Using two extra arrays when the output can hold one of them."],
  takeaway: "Answer = left product × right product.",
  interview: "“I store prefix products in the output, then sweep backwards with a suffix product. O(n) time, constant extra space, and zeros need no special case.”",
  practice: "Solve the same idea for sums: sum of all other elements.",
  edgeArgs: [[[0, 0]], [[2, -3]]],
  random: rand => [many(rand, rand(2, 8), -4, 4)],
},
// ───────────────────────── 134 Gas Station
{
  id: 134, pattern: "Greedy restart", related: [45, 135],
  name: "canCompleteCircuit", params: [["gas", "int[]"], ["cost", "int[]"]], returns: "int",
  problem: "Stations stand on a circle. At station i you get gas[i] fuel, and driving to the next station uses cost[i]. Your tank starts empty. Return the station from which you can drive the full circle, or -1. If an answer exists it is unique.",
  examples: [
    { args: [[1, 2, 3, 4, 5], [3, 4, 5, 1, 2]], expected: 3, note: "Starting at station 3 the tank never goes below 0." },
    { args: [[2, 3, 4], [3, 4, 3]], expected: -1, note: "Total fuel 9 is less than total cost 10." },
  ],
  constraints: ["Up to 100,000 stations: trying every start fully is too slow.", "gas and cost have the same length, with non-negative values."],
  hints: ["Look at gas[i] − cost[i] at each station.", "If the total of all differences is negative, can any start work?", "If you run dry at station i, could a start between your start and i work?"],
  question: "When a trip fails, which starts can we rule out?",
  observation: "If you started at s and first run out after station i, every station from s to i also fails, because you reached each of them with fuel that was zero or more.",
  brute: {
    idea: "Try each station as the start and drive the circle.",
    steps: ["Choose a start.", "Add gas and subtract cost station by station.", "If the tank goes negative, try the next start.", "If all n legs succeed, return the start."],
    trace(gas, cost) {
      const { frames, add } = recorder();
      const n = gas.length, diff = gas.map((g, i) => g - cost[i]);
      for (let start = 0; start < n; start++) {
        let tank = 0, step = 0;
        for (; step < n; step++) {
          const i = (start + step) % n;
          tank += diff[i];
          add(tank < 0 ? "Out of fuel" : "Drive", `Start ${start}: at station ${i} get ${gas[i]}, spend ${cost[i]}. Tank = ${tank}.`, [row("gas − cost", diff, { start, i }, [i])], { tank });
          if (tank < 0) break;
        }
        if (step === n) return { frames, result: start };
      }
      return { frames, result: -1 };
    },
    works: "The modulo sign (%) wraps the index from the last station back to 0.",
    improve: "Each failed start repeats most of the same driving.", time: "O(n²)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
        int n = gas.size();
        for (int start = 0; start < n; start++) {
            int tank = 0, step = 0;
            for (; step < n; step++) {
                int i = (start + step) % n;          // wrap around the circle
                tank += gas[i] - cost[i];
                if (tank < 0) break;
            }
            if (step == n) return start;
        }
        return -1;
    }
};`,
      python: R`
class Solution:
    def canCompleteCircuit(self, gas: List[int], cost: List[int]) -> int:
        n = len(gas)
        for start in range(n):
            tank = 0
            for step in range(n):
                i = (start + step) % n     # wrap around the circle
                tank += gas[i] - cost[i]
                if tank < 0:
                    break
            else:                          # no break: full circle done
                return start
        return -1`,
      java: R`
class Solution {
    public int canCompleteCircuit(int[] gas, int[] cost) {
        int n = gas.length;
        for (int start = 0; start < n; start++) {
            int tank = 0, step = 0;
            for (; step < n; step++) {
                int i = (start + step) % n;          // wrap around the circle
                tank += gas[i] - cost[i];
                if (tank < 0) break;
            }
            if (step == n) return start;
        }
        return -1;
    }
}`,
      javascript: R`
var canCompleteCircuit = function(gas, cost) {
    const n = gas.length;
    for (let start = 0; start < n; start++) {
        let tank = 0, step = 0;
        for (; step < n; step++) {
            const i = (start + step) % n;            // wrap around the circle
            tank += gas[i] - cost[i];
            if (tank < 0) break;
        }
        if (step === n) return start;
    }
    return -1;
};`,
    },
  },
  optimized: {
    idea: "Scan once. When the tank goes negative, restart from the next station. Also keep the total difference to know whether any answer exists.",
    steps: ["Add each difference to total and tank.", "If tank < 0, set start = i + 1 and tank = 0.", "At the end return start if total ≥ 0, else -1."],
    trace(gas, cost) {
      const { frames, add } = recorder();
      const diff = gas.map((g, i) => g - cost[i]);
      let start = 0, tank = 0, total = 0;
      diff.forEach((d, i) => {
        total += d; tank += d;
        const fail = tank < 0;
        const shown = tank;
        if (fail) { start = i + 1; tank = 0; }
        add(fail ? "Restart" : "Keep going", fail ? `Tank is ${shown} after station ${i}. No start up to here works; try ${start}.` : `Station ${i} changes the tank by ${d}. Tank = ${tank}.`, [row("gas − cost", diff, { i, ...(start < diff.length && { start }) }, [i])], { tank, total });
      });
      const result = total >= 0 ? start : -1;
      add("Answer", total >= 0 ? `Total is ${total}, so station ${start} works.` : `Total is ${total}. There is not enough fuel anywhere, so return -1.`, [row("gas − cost", diff)], { total });
      return { frames, result };
    },
    works: "tank decides where to restart; total decides whether an answer exists at all.",
    correct: "A failure rules out every start in the failed stretch. If total ≥ 0, the surplus after the final start is at least as big as the shortage before it, so the circle can be completed.",
    time: "O(n)", space: "O(1)",
    code: {
      cpp: R`
class Solution {
public:
    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
        int start = 0, tank = 0, total = 0;
        for (int i = 0; i < gas.size(); i++) {
            int diff = gas[i] - cost[i];
            total += diff;
            tank += diff;
            if (tank < 0) {          // every start up to i fails
                start = i + 1;
                tank = 0;
            }
        }
        return total >= 0 ? start : -1;
    }
};`,
      python: R`
class Solution:
    def canCompleteCircuit(self, gas: List[int], cost: List[int]) -> int:
        start = tank = total = 0
        for i in range(len(gas)):
            diff = gas[i] - cost[i]
            total += diff
            tank += diff
            if tank < 0:            # every start up to i fails
                start = i + 1
                tank = 0
        return start if total >= 0 else -1`,
      java: R`
class Solution {
    public int canCompleteCircuit(int[] gas, int[] cost) {
        int start = 0, tank = 0, total = 0;
        for (int i = 0; i < gas.length; i++) {
            int diff = gas[i] - cost[i];
            total += diff;
            tank += diff;
            if (tank < 0) {          // every start up to i fails
                start = i + 1;
                tank = 0;
            }
        }
        return total >= 0 ? start : -1;
    }
}`,
      javascript: R`
var canCompleteCircuit = function(gas, cost) {
    let start = 0, tank = 0, total = 0;
    for (let i = 0; i < gas.length; i++) {
        const diff = gas[i] - cost[i];
        total += diff;
        tank += diff;
        if (tank < 0) {              // every start up to i fails
            start = i + 1;
            tank = 0;
        }
    }
    return total >= 0 ? start : -1;
};`,
    },
  },
  edges: ["One station: answer 0 if gas ≥ cost.", "Total fuel exactly equals total cost: an answer exists.", "The answer is the last station."],
  mistakes: ["Resetting total along with tank.", "Restarting at i instead of i + 1.", "Forgetting to return -1 when total < 0."],
  takeaway: "Ran dry? Skip past the whole stretch. total < 0 means impossible.",
  interview: "“I check feasibility with the total surplus. While scanning, a negative tank eliminates every start in that stretch, so I restart just after it. O(n) and O(1).”",
  practice: "Why does uniqueness matter for the brute-force and greedy answers to match?",
  edgeArgs: [[[5], [4]], [[3], [4]]],
  // Keep only inputs with at most one valid start, as the problem guarantees.
  random: rand => {
    for (;;) {
      const n = rand(1, 8), gas = many(rand, n, 0, 6), cost = many(rand, n, 0, 6);
      const valid = gas.filter((_, s) => { let t = 0; return gas.every((__, k) => (t += gas[(s + k) % n] - cost[(s + k) % n]) >= 0); });
      if (valid.length <= 1) return [gas, cost];
    }
  },
},
// ───────────────────────── 135 Candy
{
  id: 135, pattern: "Two-pass greedy", related: [238, 42],
  name: "candy", params: [["ratings", "int[]"]], returns: "int",
  problem: "Children stand in a line, each with a rating. Every child gets at least one candy. A child with a higher rating than a neighbour must get more candies than that neighbour. Return the fewest candies needed.",
  examples: [
    { args: [[1, 0, 2]], expected: 5, note: "Give 2, 1, 2." },
    { args: [[1, 2, 2]], expected: 4, note: "Give 1, 2, 1. Equal ratings have no rule between them." },
  ],
  constraints: ["Up to 20,000 children.", "Ratings go up to 20,000.", "Only direct neighbours are compared."],
  hints: ["Start by giving everyone one candy.", "First handle only the left neighbour.", "Then walk from the right, without breaking what the first pass fixed."],
  question: "Can we satisfy the left rule and the right rule separately?",
  observation: "One left-to-right pass fixes left neighbours. One right-to-left pass fixes right neighbours; taking the maximum keeps both true.",
  brute: {
    idea: "Start with one each. Keep scanning and fixing broken rules until nothing changes.",
    steps: ["Give everyone 1.", "If a child beats a neighbour but does not have more, give them neighbour + 1.", "Repeat full scans until no change happens."],
    trace(ratings) {
      const { frames, add } = recorder();
      const n = ratings.length, give = Array(n).fill(1);
      add("Start", "Everyone gets one candy.", [row("ratings", ratings), row("candies", give)]);
      let changed = true, pass = 0;
      while (changed) {
        changed = false; pass++;
        for (let i = 0; i < n; i++) for (const j of [i - 1, i + 1]) {
          if (j >= 0 && j < n && ratings[i] > ratings[j] && give[i] <= give[j]) {
            give[i] = give[j] + 1; changed = true;
            add(`Fix (scan ${pass})`, `Child ${i} rates higher than child ${j}, so needs ${give[i]}.`, [row("ratings", ratings, { i, j }, [i, j]), row("candies", give, { i }, [i])]);
          }
        }
      }
      const total = give.reduce((a, b) => a + b, 0);
      add("Done", `No rule is broken. Total = ${total}.`, [row("candies", give)], { total });
      return { frames, result: total };
    },
    works: "Counts only go up, and only when a rule forces it, so the final total is the smallest.",
    improve: "A long slope may need about n full scans.", time: "O(n²)", space: "O(n)",
    code: {
      cpp: R`
class Solution {
public:
    int candy(vector<int>& ratings) {
        int n = ratings.size();
        vector<int> give(n, 1);
        bool changed = true;
        while (changed) {                       // repeat until all rules hold
            changed = false;
            for (int i = 0; i < n; i++)
                for (int j : {i - 1, i + 1})
                    if (j >= 0 && j < n && ratings[i] > ratings[j] && give[i] <= give[j]) {
                        give[i] = give[j] + 1;
                        changed = true;
                    }
        }
        return accumulate(give.begin(), give.end(), 0);
    }
};`,
      python: R`
class Solution:
    def candy(self, ratings: List[int]) -> int:
        n = len(ratings)
        give = [1] * n
        changed = True
        while changed:                  # repeat until all rules hold
            changed = False
            for i in range(n):
                for j in (i - 1, i + 1):
                    if 0 <= j < n and ratings[i] > ratings[j] and give[i] <= give[j]:
                        give[i] = give[j] + 1
                        changed = True
        return sum(give)`,
      java: R`
class Solution {
    public int candy(int[] ratings) {
        int n = ratings.length;
        int[] give = new int[n];
        Arrays.fill(give, 1);
        boolean changed = true;
        while (changed) {                       // repeat until all rules hold
            changed = false;
            for (int i = 0; i < n; i++)
                for (int j : new int[]{i - 1, i + 1})
                    if (j >= 0 && j < n && ratings[i] > ratings[j] && give[i] <= give[j]) {
                        give[i] = give[j] + 1;
                        changed = true;
                    }
        }
        return Arrays.stream(give).sum();
    }
}`,
      javascript: R`
var candy = function(ratings) {
    const n = ratings.length;
    const give = new Array(n).fill(1);
    let changed = true;
    while (changed) {                           // repeat until all rules hold
        changed = false;
        for (let i = 0; i < n; i++)
            for (const j of [i - 1, i + 1])
                if (j >= 0 && j < n && ratings[i] > ratings[j] && give[i] <= give[j]) {
                    give[i] = give[j] + 1;
                    changed = true;
                }
    }
    return give.reduce((a, b) => a + b, 0);
};`,
    },
  },
  optimized: {
    idea: "Two passes: fix rising ratings from the left, then from the right using the maximum.",
    steps: ["Give everyone 1.", "Left to right: if rating[i] > rating[i−1], give[i] = give[i−1] + 1.", "Right to left: if rating[i] > rating[i+1], give[i] = max(give[i], give[i+1] + 1).", "Add all candies."],
    trace(ratings) {
      const { frames, add } = recorder();
      const n = ratings.length, give = Array(n).fill(1);
      add("Start", "Everyone gets one candy.", [row("ratings", ratings), row("candies", give)]);
      for (let i = 1; i < n; i++) {
        const up = ratings[i] > ratings[i - 1];
        if (up) give[i] = give[i - 1] + 1;
        add("Left to right", up ? `Child ${i} rates above the left child, so gets ${give[i]}.` : `Child ${i} does not rate above the left child. Keep ${give[i]}.`, [row("ratings", ratings, { i }, [i - 1, i]), row("candies", give, { i }, [i])]);
      }
      for (let i = n - 2; i >= 0; i--) {
        const up = ratings[i] > ratings[i + 1];
        if (up) give[i] = Math.max(give[i], give[i + 1] + 1);
        add("Right to left", up ? `Child ${i} rates above the right child. Take the larger requirement: ${give[i]}.` : `No right-side rule for child ${i}.`, [row("ratings", ratings, { i }, [i, i + 1]), row("candies", give, { i }, [i])]);
      }
      const total = give.reduce((a, b) => a + b, 0);
      add("Done", `Total candies = ${total}.`, [row("candies", give)], { total });
      return { frames, result: total };
    },
    works: "max keeps the larger of the two demands, so the second pass never breaks the first.",
    correct: "Each child's count equals the longest rising chain that ends at them from either side. Any valid plan needs at least that many.",
    time: "O(n)", space: "O(n)",
    code: {
      cpp: R`
class Solution {
public:
    int candy(vector<int>& ratings) {
        int n = ratings.size();
        vector<int> give(n, 1);
        for (int i = 1; i < n; i++)                 // left neighbour rule
            if (ratings[i] > ratings[i - 1]) give[i] = give[i - 1] + 1;
        for (int i = n - 2; i >= 0; i--)            // right neighbour rule
            if (ratings[i] > ratings[i + 1]) give[i] = max(give[i], give[i + 1] + 1);
        return accumulate(give.begin(), give.end(), 0);
    }
};`,
      python: R`
class Solution:
    def candy(self, ratings: List[int]) -> int:
        n = len(ratings)
        give = [1] * n
        for i in range(1, n):                 # left neighbour rule
            if ratings[i] > ratings[i - 1]:
                give[i] = give[i - 1] + 1
        for i in range(n - 2, -1, -1):        # right neighbour rule
            if ratings[i] > ratings[i + 1]:
                give[i] = max(give[i], give[i + 1] + 1)
        return sum(give)`,
      java: R`
class Solution {
    public int candy(int[] ratings) {
        int n = ratings.length;
        int[] give = new int[n];
        Arrays.fill(give, 1);
        for (int i = 1; i < n; i++)                 // left neighbour rule
            if (ratings[i] > ratings[i - 1]) give[i] = give[i - 1] + 1;
        for (int i = n - 2; i >= 0; i--)            // right neighbour rule
            if (ratings[i] > ratings[i + 1]) give[i] = Math.max(give[i], give[i + 1] + 1);
        return Arrays.stream(give).sum();
    }
}`,
      javascript: R`
var candy = function(ratings) {
    const n = ratings.length;
    const give = new Array(n).fill(1);
    for (let i = 1; i < n; i++)                     // left neighbour rule
        if (ratings[i] > ratings[i - 1]) give[i] = give[i - 1] + 1;
    for (let i = n - 2; i >= 0; i--)                // right neighbour rule
        if (ratings[i] > ratings[i + 1]) give[i] = Math.max(give[i], give[i + 1] + 1);
    return give.reduce((a, b) => a + b, 0);
};`,
    },
  },
  edges: ["One child: 1.", "All ratings equal: n.", "A long falling line."],
  mistakes: ["Trying to solve both sides in one simple pass.", "Overwriting instead of using max in the second pass.", "Forcing equal ratings to get equal candies."],
  takeaway: "Left pass, right pass, take the max.",
  interview: "“I satisfy left neighbours in a forward pass and right neighbours in a backward pass, taking the maximum. That gives the minimum in O(n) time and O(n) space.”",
  practice: "Can you solve it with O(1) space by counting up and down slopes?",
  edgeArgs: [[[5]], [[5, 4, 3, 2, 1]]],
  random: rand => [many(rand, rand(1, 10), 0, 5)],
},
];
