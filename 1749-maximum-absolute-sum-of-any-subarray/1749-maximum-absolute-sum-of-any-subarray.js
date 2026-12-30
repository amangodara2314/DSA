/**
 * @param {number[]} nums
 * @return {number}
 */
var maxAbsoluteSum = function(nums) {
    let result = Math.abs(nums[0])
    let minSum = nums[0]
    let maxSum = nums[0]

    for(let i = 1; i < nums.length; i++){
        minSum = Math.min(nums[i], nums[i] + minSum)
        maxSum = Math.max(nums[i], nums[i] + maxSum)

        result = Math.max(Math.abs(result),Math.abs(maxSum), Math.abs(minSum))
    } 

    return result
};