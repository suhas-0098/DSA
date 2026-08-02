import java.util.HashSet;

class Duplicates {
    public static boolean containsDuplicate(int[] nums) {

     HashSet<Integer> intSet = new HashSet<>();
     for(int n:nums){
        if(intSet.contains(n)){
            return true;
        }
        intSet.add(n);
     }
     return false;
       
    }
    public static void main(String[] args) {
      int[] nums = new int[]{1,2,3,1};
      System.out.println(containsDuplicate(nums));
    }
}