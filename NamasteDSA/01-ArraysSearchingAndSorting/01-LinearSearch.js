function linearSearch(nums,key){
  for(let n of nums){
    if(n===key){
      return true;
    }
  }
  return false;

}
const nums=[1,2,3,4,5,6];
const key = 10;
console.log(linearSearch(nums,key));
