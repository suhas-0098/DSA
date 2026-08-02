var containsDuplicate = function(nums) {

   const intSet = new Set();
   for(let i=0;i<nums.length;i++){
    if(intSet.has(nums[i])){
        return true;
    }
    intSet.add(nums[i]);
   }
   return false;
    
};

let nums = [1,2,3,1];
console.log(containsDuplicate(nums));