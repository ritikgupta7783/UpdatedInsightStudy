#include <algorithm>
#include <cassert>
#include <iostream>
#include <random>
#include <vector>
using namespace std;
int brute(vector<int>& a){int len=a.size(),i=0;while(i+1<len){if(a[i]==a[i+1]){for(int j=i+1;j+1<len;j++)a[j]=a[j+1];--len;}else ++i;}return len;}
int optimized(vector<int>& a){if(a.empty())return 0;int w=1;for(int r=1;r<(int)a.size();r++)if(a[r]!=a[w-1])a[w++]=a[r];return w;}
void check(int(*fn)(vector<int>&),vector<int> a){auto expected=a;expected.erase(unique(expected.begin(),expected.end()),expected.end());int k=fn(a);assert(k==(int)expected.size());assert(equal(expected.begin(),expected.end(),a.begin()));}
int main(){mt19937 rng(26);for(auto fn:{brute,optimized}){check(fn,{1});check(fn,{1,1});check(fn,{1,2,3});check(fn,{1,1,2});check(fn,{0,0,1,1,1,2,2,3,3,4});check(fn,{-100,-100,-1,0,0,100});for(int t=0;t<500;t++){int n=1+rng()%201;vector<int>a(n);for(int&x:a)x=(int)(rng()%201)-100;sort(a.begin(),a.end());check(fn,a);}check(fn,{});if(fn==optimized){vector<int> large(30000);for(int i=0;i<30000;i++)large[i]=i/300;check(fn,large);}}cout<<"C++ Remove Duplicates tests passed: fixed + 500 randomized sorted arrays per approach.\n";}