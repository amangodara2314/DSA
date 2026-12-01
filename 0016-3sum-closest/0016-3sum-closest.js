/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var threeSumClosest = function(nums, target) {
    nums.sort((a,b) => a - b)
    let output = nums[0] + nums[1] + nums[2];

    for(let i = 0; i < nums.length - 2; i++){
        if(i > 0 && nums[i-1] === nums[i]) continue
        let l = i + 1
        let r = nums.length - 1

        while(l < r){
            const sum = nums[i] + nums[l] + nums[r]

            const diff = Math.abs(target - sum)
            const prevDiff = Math.abs(target - output)

            closest = Math.min(diff, prevDiff)

            output = prevDiff === closest ? output : sum 

            if(sum > target){
                r--
                while(l > r && nums[r] === nums[r+1]) r--
            }else{
                l++
                while(l > r && nums[l] === nums[l-1]) l++
            }

        }
    }
    return output
};