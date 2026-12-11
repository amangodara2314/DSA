/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    if(!s.length) return 0
    let result = 0 
    let low = 0
    let map = new Map()

    for(let high = 0; high < s.length; high++){
        map.set(s[high],(map.get(s[high]) ?? 0) + 1)

        while(map.size < high - low + 1){
            map.set(s[low], (map.get(s[low]) ?? 0) - 1)
            if(map.get(s[low]) <= 0) map.delete(s[low])
            low++
        }

        result = Math.max(high - low + 1,result)
    }

    return result
};