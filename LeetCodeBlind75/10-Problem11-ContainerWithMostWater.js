var maxArea = function(height) {

  let left = 0;
  let right = height.length-1;
  let max_area = -99999999;

  while(left<right){
    
    let min_value = Math.min(height[left],height[right]);
    let area = min_value*(right-left);
    max_area = Math.max(area,max_area);

    if(height[left]<height[right]){
      left++;
    }
    else{
      right--;
    }


  }

  return max_area;
}

let height = [1,8,6,2,5,4,8,3,7];
console.log(maxArea(height))