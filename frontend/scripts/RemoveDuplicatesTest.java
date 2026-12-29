import java.util.*;
public class RemoveDuplicatesTest {
    interface Solver { int run(int[] nums); }
    static int brute(int[] nums) {
        int length=nums.length, i=0;
        while(i+1<length) {
            if(nums[i]==nums[i+1]) {
                for(int j=i+1;j+1<length;j++) nums[j]=nums[j+1];
                length--;
            } else i++;
        }
        return length;
    }
    static int optimized(int[] nums) {
        if(nums.length==0) return 0;
        int write=1;
        for(int read=1;read<nums.length;read++) if(nums[read]!=nums[write-1]) nums[write++]=nums[read];
        return write;
    }
    static void check(Solver fn, int[] input) {
        int[] nums=input.clone();
        int[] expected=Arrays.stream(input).distinct().toArray();
        int k=fn.run(nums);
        if(k!=expected.length || !Arrays.equals(Arrays.copyOf(nums,k),expected)) throw new AssertionError("incorrect prefix");
    }
    public static void main(String[] args) {
        Random rng=new Random(26);
        for(Solver fn:new Solver[]{RemoveDuplicatesTest::brute,RemoveDuplicatesTest::optimized}) {
            check(fn,new int[]{1}); check(fn,new int[]{1,1}); check(fn,new int[]{1,2,3});
            check(fn,new int[]{1,1,2}); check(fn,new int[]{0,0,1,1,1,2,2,3,3,4});
            check(fn,new int[]{-100,-100,-1,0,0,100});
            for(int t=0;t<500;t++) {
                int n=1+rng.nextInt(200); int[] a=new int[n];
                for(int i=0;i<n;i++) a[i]=rng.nextInt(201)-100;
                Arrays.sort(a); check(fn,a);
            }
            check(fn,new int[]{}); if(fn==RemoveDuplicatesTest::optimized){int[] large=new int[30000];for(int i=0;i<large.length;i++)large[i]=i/300;check(fn,large);}
        }
        System.out.println("Java Remove Duplicates tests passed: fixed + 500 randomized sorted arrays per approach.");
    }
}