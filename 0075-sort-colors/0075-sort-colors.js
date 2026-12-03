/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var sortColors = function(nums) {
    let mid = 0
    let low = 0
    let high = nums.length - 1

    const swap = (i,j)=>{
        const temp = nums[i]
        nums[i] = nums[j]
        nums[j] = temp
    }

    while(mid <= high){
        if(nums[mid] === 1){
            mid++
        }else if(nums[mid] === 0){
            swap(mid,low)
            low++
            mid++
        }else{
            swap(mid,high)
            high--
        }
    }
};