/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubarraySumCircular = function(nums) {
    let totalSum = nums[0]
    let minSum = totalSum, maxSum = totalSum, currMin = totalSum, currMax = totalSum

    for(let i = 1; i < nums.length; i++){
        currMin = Math.min(nums[i], currMin + nums[i])
        minSum = Math.min(currMin, minSum)

        currMax = Math.max(nums[i], nums[i] + currMax)
        maxSum = Math.max(maxSum, currMax)

        totalSum += nums[i]
    }

    return maxSum > 0 ? Math.max(maxSum, totalSum - minSum)  : maxSum
};