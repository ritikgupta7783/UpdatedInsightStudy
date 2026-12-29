import java.util.Arrays;
public class MergeSortedArrayTest {
 static void brute(int[] a,int m,int[] b,int n){for(int j=0;j<n;j++)a[m+j]=b[j];Arrays.sort(a);}
 static void fast(int[] a,int m,int[] b,int n){int i=m-1,j=n-1,k=m+n-1;while(j>=0){if(i>=0&&a[i]>b[j])a[k--]=a[i--];else a[k--]=b[j--];}}
 public static void main(String[] z){int[][] a={{1,2,3,0,0,0},{1},{0},{4,5,6,0,0,0},{-3,0,4,0,0},{1,2,0,0}},b={{2,5,6},{},{1},{1,2,3},{-2,8},{2,2}},e={{1,2,2,3,5,6},{1},{1},{1,2,3,4,5,6},{-3,-2,0,4,8},{1,2,2,2}};int[] m={3,1,0,3,3,2},n={3,0,1,3,2,2};for(int x=0;x<a.length;x++){int[] p=a[x].clone(),q=a[x].clone();brute(p,m[x],b[x],n[x]);fast(q,m[x],b[x],n[x]);if(!Arrays.equals(p,e[x])||!Arrays.equals(q,e[x]))throw new AssertionError("case "+x);}}
}
