#include <algorithm>
#include <cassert>
#include <vector>
using namespace std;
void brute(vector<int>& a,int m,vector<int>& b,int n){for(int j=0;j<n;j++)a[m+j]=b[j];sort(a.begin(),a.end());}
void fast(vector<int>& a,int m,vector<int>& b,int n){int i=m-1,j=n-1,k=m+n-1;while(j>=0){if(i>=0&&a[i]>b[j])a[k--]=a[i--];else a[k--]=b[j--];}}
int main(){vector<vector<int>> a={{1,2,3,0,0,0},{1},{0},{4,5,6,0,0,0},{-3,0,4,0,0},{1,2,0,0}};vector<int> ms={3,1,0,3,3,2},ns={3,0,1,3,2,2};vector<vector<int>> b={{2,5,6},{},{1},{1,2,3},{-2,8},{2,2}},e={{1,2,2,3,5,6},{1},{1},{1,2,3,4,5,6},{-3,-2,0,4,8},{1,2,2,2}};for(int x=0;x<6;x++){auto p=a[x],q=a[x];brute(p,ms[x],b[x],ns[x]);fast(q,ms[x],b[x],ns[x]);assert(p==e[x]&&q==e[x]);} }
