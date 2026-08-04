var isPalindrome = function(s) {
    let cleanstr = s.replace(/[^a-zA-Z0-9]/g,"");
    cleanstr = cleanstr.toLowerCase();
    let left =0;
    let right=cleanstr.length-1;

    while(left<right){
        if(cleanstr[left]!=cleanstr[right]){
            return false;
        }
        left++;
        right--;
    }
    return true;
    
};
const str ="race a car";
console.log(isPalindrome(str));
