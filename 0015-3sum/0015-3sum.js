/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(nums) {
    nums.sort((a,b)=>a-b)
    const output = []

    for(let i = 0; i < nums.length - 2; i++){
        if (i > 0 && nums[i] === nums[i-1]) continue;
        if(nums[i] > 0) break
        let l = i + 1
        let r = nums.length - 1


        while(l < r){
            const sum = nums[l] + nums[r] + nums[i]

            if(sum === 0){
                output.push([nums[l],nums[r],nums[i]])
                l++
                r--
                while(nums[l] === nums[l-1] && l < r) l++
                while(nums[r] === nums[r+1] && l < r) r--
            }else if(sum > 0){
                r--
            }else{
                l++
            }
        }
    }
    return output
};