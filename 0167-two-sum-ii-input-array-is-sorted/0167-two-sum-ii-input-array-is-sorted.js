/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(numbers, target) {
  let i = 0
  let j = numbers.length - 1

  while(i < j){
    const sum = numbers[i] + numbers[j]
    if(sum === target){
        return [++i,++j]
    }else if(sum > target){
        j--
    }else{
        i++
    }
  }

  return null
};