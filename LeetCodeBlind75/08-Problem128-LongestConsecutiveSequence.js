var longestConsecutive = function(nums) {
    let hashmap = new Map();
    for(let n of nums){
      hashmap.set(n,false);
    }
    // console.log(hashmap);

    let longestLength=0;
    for(let n of nums){

      let currentLength =1;
      let nextNumber = n+1;
      while(hashmap.has(nextNumber)&& (hashmap.get(nextNumber)==false)){
         hashmap.set(nextNumber,true);
         currentLength++;
         nextNumber++;
      }

      let prevNumber = n-1;
      while(hashmap.has(prevNumber)&& (hashmap.get(prevNumber)==false)){
        hashmap.set(prevNumber,true);
        currentLength++;
        prevNumber--;

      }

      longestLength = Math.max(currentLength,longestLength);

    }
    return longestLength;

};
let nums = [100,4,200,1,3,2]
console.log(longestConsecutive(nums));
