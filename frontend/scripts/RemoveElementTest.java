import java.util.*;
public class RemoveElementTest {
    interface Solver { int run(int[] nums, int val); }
    static int brute(int[] nums, int val) {
        int length=nums.length, i=0;
        while(i<length) {
            if(nums[i]==val) {
                for(int j=i;j+1<length;j++) nums[j]=nums[j+1];
                length--;
            } else i++;
        }
        return length;
    }
    static int optimized(int[] nums, int val) {
        int write=0;
        for(int read=0;read<nums.length;read++) if(nums[read]!=val) nums[write++]=nums[read];
        return write;
    }
    static void check(Solver fn, int[] input, int val) {
        int[] nums=input.clone();
        int[] expected=Arrays.stream(input).filter(x->x!=val).sorted().toArray();
        int k=fn.run(nums,val);
        if(k!=expected.length) throw new AssertionError("wrong k");
        int[] actual=Arrays.copyOf(nums,k); Arrays.sort(actual);
        if(!Arrays.equals(actual,expected)) throw new AssertionError("wrong prefix");
    }
    public static void main(String[] args) {
        Random rng=new Random(27);
        for(Solver fn:new Solver[]{RemoveElementTest::brute,RemoveElementTest::optimized}) {
            check(fn,new int[]{},0); check(fn,new int[]{1},1); check(fn,new int[]{1},2);
            check(fn,new int[]{3,2,2,3},3); check(fn,new int[]{0,1,2,2,3,0,4,2},2);
            for(int t=0;t<500;t++) {
                int n=rng.nextInt(101), val=rng.nextInt(101); int[] a=new int[n];
                for(int i=0;i<n;i++) a[i]=rng.nextInt(51);
                check(fn,a,val);
            }
        }
        System.out.println("Java tests passed: fixed + 500 random cases per approach.");
    }
}