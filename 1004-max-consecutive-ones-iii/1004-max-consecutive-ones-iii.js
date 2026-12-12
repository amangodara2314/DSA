/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var longestOnes = function(nums, k) {
    if(nums.length === k) return k
    let result = 0
    let low = 0
    let map = new Map()

    for(let high = 0; high < nums.length; high++){
        map.set(nums[high],(map.get(nums[high]) ?? 0) + 1)
        let windowLength = high - low + 1
        let zeroFreq = map.get(0) ?? 0

        while(zeroFreq > k){
            map.set(nums[low],(map.get(nums[low]) ?? 0) - 1)
            if(map.get(nums[low]) <= 0) map.delete(nums[low])
            zeroFreq = map.get(0) ?? 0
            low++
            windowLength = high - low + 1
        }

        result = Math.max(windowLength, result)
    }

    return result
};

