/**
 * @param {number[]} nums
 * @return {number}
 */
var findUnsortedSubarray = function(nums) {
    if(nums.length < 2) return 0
    let left = null
    let right = null

    let maxSeen = nums[0]
    for(let i = 1; i < nums.length; i++){
        if(nums[i] < maxSeen){
            right = i
        }else{
            maxSeen = nums[i]
        }
    }

    if(right === null) return 0

    let minSeen = nums[nums.length - 1]
    for(let i = nums.length - 2; i >= 0; i--){
        if(nums[i] > minSeen){
            left = i
        }else{
            minSeen = nums[i]
        }
    }

    return left === null ? 0 : right - left + 1
};