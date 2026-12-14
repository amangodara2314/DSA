/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var numSubarrayProductLessThanK = function(nums, k) {
    if (k <= 1) return 0;
    if(nums.length === 1 && nums[0] > k) return 0
    let product = 1
    let count = 0
    let low = 0

    for(let high = 0; high < nums.length; high++){
        product = product * nums[high]
        
        while(product >= k){
            product = product / nums[low]
            low++
        }
        count += high - low + 1
    }
    return count
};