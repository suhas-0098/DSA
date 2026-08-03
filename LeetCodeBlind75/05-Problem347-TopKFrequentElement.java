import java.util.*;
class Solution347 {
    public int[] topKFrequent(int[] nums, int k) {

        HashMap<Integer,Integer> frequencyMap = new HashMap<>();

        for(int n:nums){
            frequencyMap.put(n,frequencyMap.getOrDefault(n,0)+1);
        }

        List<Integer>[] bucket = new List[nums.length+1];

        for (int key : frequencyMap.keySet()) {
      int frequency = frequencyMap.get(key);
      if (bucket[frequency] == null) {
        bucket[frequency] = new ArrayList<>();
      }
      bucket[frequency].add(key);
    }

    List<Integer> topK = new ArrayList<>();
    for (int pos = bucket.length - 1;pos >= 0 && topK.size() < k; pos--) {
      if (bucket[pos] != null) {
        topK.addAll(bucket[pos]);
      }
    }

    return topK.stream().mapToInt(i -> i).toArray();

  }

        
    
}