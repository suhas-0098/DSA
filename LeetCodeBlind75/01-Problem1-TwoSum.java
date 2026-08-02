import java.util.HashMap;

class Solution {
    public static int[] twoSum(int[] nums, int target) {
        for(int i=0;i<nums.length;i++){
            for(int j=i+1;j<nums.length;j++){
                if(target==(nums[i]+nums[j])){
                    return new int[]{i,j};
                }
            }
        }
        return new int[]{};
    }
    public static int[] twoSumHashing(int[] nums, int target){
      HashMap<Integer,Integer> res = new HashMap<>();
      for(int i =0;i<nums.length;i++){
        int difference = target - nums[i];

        if(res.containsKey(difference)){
          return new int[]{res.get(difference),i};
        }
        res.put(nums[i], i);
      }

      return new int[]{};
    }
    public static void main(String[] args){
      int[] nums = new int[]{2,7,11,15};
      int target = 9;
      // Brute Force Solution TC : O(n^2)
      int[] res = twoSum(nums, target);
      for(int n:res){
        System.out.println(n);
      }
      // using HashTable TC : O(n) SC : O(n)// using HashTable TC : O(n) SC : O(n)
      int[] res1 = twoSumHashing(nums, target);
      for(int n:res1){
        System.out.println(n);
      }

    }
}

