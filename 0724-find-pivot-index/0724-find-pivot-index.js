/**
 * @param {number[]} nums
 * @return {number}
 */
var pivotIndex = function(nums) {
    let prefix = 0, suffix = 0, sum = 0;

    for (let i = 0; i < nums.length; i++) {
        sum = sum + nums[i];
    }

    for (let i = 0; i < nums.length; i++) {
        suffix = sum - prefix - nums[i];
        if (prefix === suffix) return i;
        prefix = prefix + nums[i];
    }

    return -1;
};