/**
 * @param {number} target
 * @param {number[]} nums
 * @return {number}
 */
var minSubArrayLen = function(target, nums) {
    let result = Infinity
    let sum = 0
    let low = 0 
    let high = 0

    sum += nums[low]

    while(high < nums.length && low < nums.length){
        if(sum == target){
            result = Math.min((high-low)+1, result)
            sum -= nums[low++] 
            sum += nums[++high]
            continue
        }
         if(sum > target){
            result = Math.min((high-low)+1, result)
            sum -= nums[low++]
            if(high === low) continue
        }else{
            sum += nums[++high]
        }
    }

    return result === Infinity ? 0 : result
};