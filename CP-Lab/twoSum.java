
public class twoSum {
    public static int[] twosum(int[] nums, int target) {
        int n = nums.length;
        int[] ans = new int[2];
        for(int i = 0; i < n; i++) {
            for(int j = i+1; j < n; j++) {
                if(nums[i] + nums[j] == target) {
                    ans[0] = i;
                    ans[1] = j;
                    return ans;
                }
            }
        }
        return new int[] {-1,-1};
    }
    public static void main(String[] args) {
        int[] nums = new int[] {2,7,11,15};
        int target = 9;
        int[] ans = twosum(nums, target);
        System.out.println(ans[0] + " " + ans [1]);
    }
}
