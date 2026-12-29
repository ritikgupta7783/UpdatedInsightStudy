#include <algorithm>
#include <cassert>
#include <iostream>
#include <random>
#include <vector>
using namespace std;
int brute(vector<int>& a,int val){int len=a.size(),i=0;while(i<len){if(a[i]==val){for(int j=i;j+1<len;j++)a[j]=a[j+1];--len;}else ++i;}return len;}
int optimized(vector<int>& a,int val){int w=0;for(int r=0;r<(int)a.size();r++)if(a[r]!=val)a[w++]=a[r];return w;}
void check(int(*fn)(vector<int>&,int),vector<int> a,int val){auto expected=a;expected.erase(remove(expected.begin(),expected.end(),val),expected.end());int k=fn(a,val);assert(k==(int)expected.size());sort(a.begin(),a.begin()+k);sort(expected.begin(),expected.end());assert(equal(expected.begin(),expected.end(),a.begin()));}
int main(){mt19937 rng(27);for(auto fn:{brute,optimized}){check(fn,{},0);check(fn,{1},1);check(fn,{1},2);check(fn,{3,2,2,3},3);check(fn,{0,1,2,2,3,0,4,2},2);for(int t=0;t<500;t++){int n=rng()%101,val=rng()%101;vector<int>a(n);for(int&x:a)x=rng()%51;check(fn,a,val);}}cout<<"C++ tests passed: fixed + 500 random cases per approach.\n";}