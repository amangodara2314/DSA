/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubArray = function(nums) {
    let result = -Infinity
    let count = 0
    for(let i = 0; i < nums.length; i++){
        let merge = nums[i] + count
        count = Math.max(merge, nums[i])
        result = Math.max(count, result)
    }

    return result
};