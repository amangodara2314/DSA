/**
 * @param {number[]} arr
 * @return {number}
 */
var maximumSum = function(arr) {
    if(arr.length === 1) return arr[0]
    let noDeletion = arr[0]
    let result = noDeletion
    let oneDeletion = -Infinity

    for(let i = 1; i < arr.length; i++){
        oneDeletion = Math.max(noDeletion, oneDeletion + arr[i])

        noDeletion = Math.max(arr[i],noDeletion+arr[i])

        result = Math.max(result, noDeletion, oneDeletion)
    }

    return result
};