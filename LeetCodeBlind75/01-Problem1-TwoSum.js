// Brute Force Solution TC : O(n^2)
var twoSum = function(nums, target) {

    for(let i =0;i<nums.length;i++){
        for(let j = i+1;j<nums.length;j++){
            if(target==(nums[i]+nums[j])){
             return [i,j];
            }
        }
    }
    return [];
};
let nums = [2,7,11,15];
let target = 9;
console.log(twoSum(nums,target));

// using HashTable TC : O(n) SC : O(n)

var twoSumHashing = function(nums, target) {

  const res = new Map();
      for(let i =0;i<nums.length;i++){
        let difference = target - nums[i];

        if(res.has(difference)){
          return [res.get(difference),i];
        }
        res.set(nums[i], i);
      }

      return [];

    
};
console.log(twoSumHashing(nums,target));


