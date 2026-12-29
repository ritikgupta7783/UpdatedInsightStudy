import assert from "node:assert/strict";
const brute=(a,m,b,n)=>{for(let j=0;j<n;j++)a[m+j]=b[j];a.sort((x,y)=>x-y);return a};
const fast=(a,m,b,n)=>{let i=m-1,j=n-1,k=m+n-1;while(j>=0){if(i>=0&&a[i]>b[j])a[k--]=a[i--];else a[k--]=b[j--]}return a};
const cases=[[[1,2,3,0,0,0],3,[2,5,6],3,[1,2,2,3,5,6]],[[1],1,[],0,[1]],[[0],0,[1],1,[1]],[[4,5,6,0,0,0],3,[1,2,3],3,[1,2,3,4,5,6]],[[-3,0,4,0,0],3,[-2,8],2,[-3,-2,0,4,8]]];
for(const[a,m,b,n,e]of cases){assert.deepEqual(brute([...a],m,[...b],n),e);assert.deepEqual(fast([...a],m,[...b],n),e)}
console.log("PASS: both algorithm variants passed five cases, including m=0 and n=0.");
