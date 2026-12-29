function brute(nums, val) { let i=0; while(i<nums.length){ if(nums[i]===val) nums.splice(i,1); else i++; } return nums.length; }
function optimized(nums, val) { let write=0; for(let read=0;read<nums.length;read++){ if(nums[read]!==val){ nums[write]=nums[read]; write++; } } return write; }
function check(fn, input, val) { const expected=input.filter(x=>x!==val).sort((a,b)=>a-b); const nums=[...input]; const k=fn(nums,val); if(k!==expected.length || nums.slice(0,k).sort((a,b)=>a-b).join(",")!==expected.join(",")) throw new Error(JSON.stringify({input,val,nums,k,expected})); }
for(const fn of [brute,optimized]) {
  for(const [a,v] of [[[],0],[[1],1],[[1],2],[[3,2,2,3],3],[[0,1,2,2,3,0,4,2],2],[[5,5,5],5],[[1,2,3],9]]) check(fn,a,v);
  let seed=27; const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed;};
  for(let t=0;t<500;t++){const n=rand()%101;const a=Array.from({length:n},()=>rand()%51);check(fn,a,rand()%101);}
}
console.log("Remove Element JavaScript tests passed: fixed cases + 500 randomized cases per approach.");