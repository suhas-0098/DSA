/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let minp=prices[0];
    let maxp = 0;

    for(let i =0;i<prices.length;i++){
        if(prices[i]-minp>maxp){
            maxp=prices[i]-minp;
        }
        if(prices[i]<minp){
            minp=prices[i]
        }
    }
    return maxp
    
};

let prices = [7,1,5,3,6,4];
console.log(maxProfit(prices))
