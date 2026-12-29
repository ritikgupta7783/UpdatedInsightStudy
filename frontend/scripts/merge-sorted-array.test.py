from copy import deepcopy
def brute(a,m,b,n):
    a[m:m+n]=b[:n]
    a.sort()
def fast(a,m,b,n):
    i,j,k=m-1,n-1,m+n-1
    while j>=0:
        if i>=0 and a[i]>b[j]:
            a[k]=a[i]; i-=1
        else:
            a[k]=b[j]; j-=1
        k-=1
cases=[([1,2,3,0,0,0],3,[2,5,6],3,[1,2,2,3,5,6]),([1],1,[],0,[1]),([0],0,[1],1,[1]),([4,5,6,0,0,0],3,[1,2,3],3,[1,2,3,4,5,6]),([-3,0,4,0,0],3,[-2,8],2,[-3,-2,0,4,8]),([1,2,0,0],2,[2,2],2,[1,2,2,2])]
for a,m,b,n,e in cases:
    x,y=deepcopy(a),deepcopy(a); brute(x,m,b,n); fast(y,m,b,n); assert x==e and y==e
