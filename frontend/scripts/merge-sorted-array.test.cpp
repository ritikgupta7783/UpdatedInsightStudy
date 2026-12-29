#include <algorithm>
#include <cassert>
#include <random>
#include <vector>
using namespace std;

void brute(vector<int>& a, int m, const vector<int>& b, int n) {
    for (int j = 0; j < n; ++j) a[m + j] = b[j];
    for (int end = m + n - 1; end > 0; --end)
        for (int i = 0; i < end; ++i)
            if (a[i] > a[i + 1]) swap(a[i], a[i + 1]);
}
void fast(vector<int>& a, int m, const vector<int>& b, int n) {
    int i=m-1,j=n-1,k=m+n-1;
    while(j>=0) { if(i>=0 && a[i]>b[j]) a[k--]=a[i--]; else a[k--]=b[j--]; }
}
int main() {
    mt19937 rng(880088);
    uniform_int_distribution<int> count(0,8), value(-50,50);
    for (int test=0; test<500; ++test) {
        int m=count(rng), n=count(rng); if(m+n==0) { --test; continue; }
        vector<int> left(m), right(n);
        for(auto& x:left) x=value(rng); for(auto& x:right) x=value(rng);
        sort(left.begin(),left.end()); sort(right.begin(),right.end());
        vector<int> expected=left; expected.insert(expected.end(),right.begin(),right.end()); sort(expected.begin(),expected.end());
        vector<int> original=left; original.resize(m+n,0); vector<int> a=original, b=original;
        brute(a,m,right,n); fast(b,m,right,n); assert(a==expected && b==expected);
    }
}
