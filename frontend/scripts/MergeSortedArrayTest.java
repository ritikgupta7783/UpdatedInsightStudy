import java.util.Arrays;
import java.util.Random;

public class MergeSortedArrayTest {
    static void brute(int[] a,int m,int[] b,int n) {
        for(int j=0;j<n;j++) a[m+j]=b[j];
        for(int end=m+n-1;end>0;end--)
            for(int i=0;i<end;i++) if(a[i]>a[i+1]) { int t=a[i];a[i]=a[i+1];a[i+1]=t; }
    }
    static void fast(int[] a,int m,int[] b,int n) {
        int i=m-1,j=n-1,k=m+n-1;
        while(j>=0) { if(i>=0&&a[i]>b[j]) a[k--]=a[i--]; else a[k--]=b[j--]; }
    }
    public static void main(String[] args) {
        Random random=new Random(880088);
        for(int test=0;test<500;test++) {
            int m=random.nextInt(9),n=random.nextInt(9);
            if(m+n==0) { test--; continue; }
            int[] left=new int[m],right=new int[n];
            for(int i=0;i<m;i++) left[i]=random.nextInt(101)-50;
            for(int i=0;i<n;i++) right[i]=random.nextInt(101)-50;
            Arrays.sort(left);Arrays.sort(right);
            int[] expected=new int[m+n];System.arraycopy(left,0,expected,0,m);System.arraycopy(right,0,expected,m,n);Arrays.sort(expected);
            int[] original=new int[m+n];System.arraycopy(left,0,original,0,m);
            int[] a=original.clone(),b=original.clone();brute(a,m,right,n);fast(b,m,right,n);
            if(!Arrays.equals(a,expected)||!Arrays.equals(b,expected)) throw new AssertionError("random case "+test);
        }
    }
}
