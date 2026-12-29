export const problem={
title:"Merge Sorted Array",number:88,difficulty:"Easy",url:"https://leetcode.com/problems/merge-sorted-array/",
description:"You are given two sorted integer arrays. The first array has enough empty space at its end to hold every value from the second array. Combine all meaningful values into the first array so the final result is sorted, in-place.",
examples:[["nums1=[1,2,3,0,0,0], m=3, nums2=[2,5,6], n=3","[1,2,2,3,5,6]","The meaningful values from both arrays become one sorted array."],["nums1=[1], m=1, nums2=[], n=0","[1]","There are no values to append."],["nums1=[0], m=0, nums2=[1], n=1","[1]","The first array has no meaningful values, so nums2 supplies the answer."]],
constraints:["nums1.length = m + n","nums2.length = n","0 <= m, n <= 200","1 <= m + n <= 200","-10^9 <= nums1[i], nums2[j] <= 10^9","Both arrays are sorted in non-decreasing order."],
intuition:"The first array already has spare slots at the back. Filling from the front could overwrite values we have not compared. Instead, compare the largest remaining values and place the larger one in the last free position. Moving backward keeps unread values safe.",
bruteSteps:["Copy nums2[0..n-1] into nums1 starting at index m.","Sort all m+n values in nums1.","The first array now contains the merged result."],
bruteRows:[["Action","nums1"],["Start","[1,2,3,0,0,0]"],["Copy nums2","[1,2,3,2,5,6]"],["Sort","[1,2,2,3,5,6]"]],
bruteComplexity:"Time O((m+n) log(m+n)). Auxiliary sorting memory: C++ std::sort O(log(m+n)) stack; Python list.sort (Timsort) up to O(m+n) temporary memory; Java Arrays.sort(int[]) O(log(m+n)) stack for primitive arrays; JavaScript Array.sort space is implementation-dependent (V8 uses Timsort and may require O(m+n) auxiliary memory).",
fastSteps:["Set i=m-1, j=n-1 and k=m+n-1.","While j>=0, compare nums1[i] and nums2[j].","Place the larger value at nums1[k], then move the pointer used and decrement k.","Stop when nums2 is exhausted. Any remaining nums1 values are already in place."],
fastRows:[["i","j","k","chosen value","nums1"],["2","2","5","6 from nums2","[1,2,3,0,0,6]"],["2","1","4","5 from nums2","[1,2,3,0,5,6]"],["2","0","3","3 from nums1","[1,2,3,3,5,6]"],["1","0","2","2 from nums2","[1,2,2,3,5,6]"]],
fastComplexity:"Time O(m+n), since each pointer moves only backward. Auxiliary space O(1), because the merge happens in nums1 without another array.",
edges:["m=0: copy all of nums2 into nums1.","n=0: nums1 is already the answer.","All nums1 values are smaller than nums2, or all nums2 values are smaller than nums1.","Duplicates and negative values."],
mistakes:["Using k=m+n instead of m+n-1 (off-by-one).","Starting from the front and overwriting unread nums1 values.","Looping only while i>=0; nums2 may still contain values.","Copying leftover nums1 values unnecessarily; they are already in place."],
takeaway:"When merging into a destination array with free space at the end, fill from the back. The largest remaining value belongs in the last open slot."
};
export const snippets = {
brute:{
cpp:"class Solution {\npublic:\n void merge(vector<int>& nums1,int m,vector<int>& nums2,int n){\n  for(int j=0;j<n;++j) nums1[m+j]=nums2[j];\n  sort(nums1.begin(),nums1.end());\n }\n};",
python:"class Solution:\n    def merge(self, nums1: List[int], m: int, nums2: List[int], n: int) -> None:\n        nums1[m:m+n] = nums2\n        nums1.sort()",
java:"class Solution {\n public void merge(int[] nums1,int m,int[] nums2,int n){\n  for(int j=0;j<n;j++) nums1[m+j]=nums2[j];\n  Arrays.sort(nums1);\n }\n}",
javascript:"var merge = function(nums1,m,nums2,n){\n for(let j=0;j<n;j++) nums1[m+j]=nums2[j];\n nums1.sort((a,b)=>a-b);\n};"
},
fast:{
cpp:"class Solution {\npublic:\n void merge(vector<int>& nums1,int m,vector<int>& nums2,int n){\n  int i=m-1,j=n-1,k=m+n-1;\n  while(j>=0){\n   if(i>=0&&nums1[i]>nums2[j]) nums1[k--]=nums1[i--];\n   else nums1[k--]=nums2[j--];\n  }\n }\n};",
python:"class Solution:\n    def merge(self, nums1: List[int], m: int, nums2: List[int], n: int) -> None:\n        i,j,k=m-1,n-1,m+n-1\n        while j>=0:\n            if i>=0 and nums1[i]>nums2[j]:\n                nums1[k]=nums1[i]; i-=1\n            else:\n                nums1[k]=nums2[j]; j-=1\n            k-=1",
java:"class Solution {\n public void merge(int[] nums1,int m,int[] nums2,int n){\n  int i=m-1,j=n-1,k=m+n-1;\n  while(j>=0){\n   if(i>=0&&nums1[i]>nums2[j]) nums1[k--]=nums1[i--];\n   else nums1[k--]=nums2[j--];\n  }\n }\n}",
javascript:"var merge = function(nums1,m,nums2,n){\n let i=m-1,j=n-1,k=m+n-1;\n while(j>=0){\n  if(i>=0&&nums1[i]>nums2[j]) nums1[k--]=nums1[i--];\n  else nums1[k--]=nums2[j--];\n }\n};"
}
};
