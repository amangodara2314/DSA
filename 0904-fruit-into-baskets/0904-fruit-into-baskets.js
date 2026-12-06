/**
 * @param {number[]} fruits
 * @return {number}
 */
var totalFruit = function(fruits) {
    if(fruits.length <= 2){
        return fruits.length
    }
    let result = 0
    let left = 0
    const map = new Map()

    for(let right = 0; right < fruits.length; right++){
        let currRightTree = fruits[right]

        map.set(currRightTree, (map.get(currRightTree) ?? 0) + 1)

        while(map.size > 2){
            const currLeftTree = fruits[left]
            map.set(currLeftTree,(map.get(currLeftTree) ?? 0) - 1)
            if(map.get(currLeftTree) <= 0){
                map.delete(currLeftTree)
            }
            left++
        }
        result = Math.max(right - left + 1, result)
    }


    return result
};