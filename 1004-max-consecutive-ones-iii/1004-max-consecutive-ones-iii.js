/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var longestOnes = function(nums, k) {
    if(nums.length === k) return k
    let result = 0
    let low = 0
    let zeros = 0
    let ones = 0

    for(let high = 0; high < nums.length; high++){
        if(nums[high] === 1){
            ones++
        }else{
            zeros++
        }

        if(zeros > k){
            if(nums[low] === 1) ones--
            else zeros--
            low++
        }

        result = Math.max(high - low + 1, result)
    }

    return result
};

