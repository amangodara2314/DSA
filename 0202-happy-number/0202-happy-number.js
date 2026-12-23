/**
 * @param {number} n
 * @return {boolean}
 */

function sumOfEachSq(num){
    let sum = 0
    while(num > 0){
        let lastNum = num % 10
        sum = sum + lastNum*lastNum
        num = parseInt(num/10)
    }

    return sum
}
var isHappy = function(n) {
    let slow = n
    let fast = n

    while(fast !== 1){
        slow = sumOfEachSq(slow)
        fast = sumOfEachSq(fast)
        fast = sumOfEachSq(fast)

        if(slow === fast && slow !== 1){
            return false
        }
    }

    return true
};