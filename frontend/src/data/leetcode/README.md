# Adding a LeetCode solution

1. Add the exact title, problem number and difficulty to the correct topic in `topInterview150.js`, preserving official order.
2. Create a module in `src/data/leetcode/` that exports `problem` and `snippets` (brute and optimized, each with C++, Python, Java and JavaScript implementations).
3. Add the new LeetCode problem number to `publishedProblemIds` in `topInterview150.js` when its explanation is ready to publish.
4. The problem page discovers data modules automatically with Vite `import.meta.glob`; no new page component or route code is required.
5. Verify the route, search, mobile layout, code-copy action, language snippets, lint and production build.

Only Merge Sorted Array (88) is published in this initial release; all other catalogue entries remain Coming Soon.
