/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function(nums) {
    let neg = []
    let pos = []
    let output = []

    for(let i = 0; i < nums.length; i++){
        if(nums[i] >= 0){
            pos.push(nums[i])
        }else{
            neg.push(nums[i])
        }
    }

    let posIndex = 0
    let negIndex = neg.length - 1

    while(posIndex < pos.length && negIndex >= 0){
        const negElem = Math.abs(neg[negIndex])
        const posElem = pos[posIndex]

        if(negElem > posElem){
            output.push(posElem*posElem)
            posIndex++
        }else{
            output.push(negElem*negElem)
            negIndex--
        }
    }

   while(negIndex >= 0) {
        const num = Math.abs(neg[negIndex])
        negIndex--
        output.push(num*num)
    } 

   while(posIndex < pos.length) {
        output.push(pos[posIndex] * pos[posIndex]) 
        posIndex++
    }

   return output
};