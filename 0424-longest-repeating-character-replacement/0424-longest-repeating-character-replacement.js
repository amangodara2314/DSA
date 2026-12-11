/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var characterReplacement = function(s, k) {
    let result = 0
    let low = 0
    let map = new Map()
    function getMaxFreq(charMap) {
        let maxCount = 0;
        for (const [char, count] of charMap) {
            if (count > maxCount) {
                maxCount = count;
            }
        }
        return maxCount;
    }

    for(let high = 0; high < s.length; high++){
        map.set(s[high],(map.get(s[high]) ?? 0) + 1)
        let maxFreq = getMaxFreq(map)
        let diff = (high - low + 1) - maxFreq;

        while(diff > k){
            map.set(s[low], map.get(s[low]) - 1)
            if(map.get(s[low]) <= 0) map.delete(s[low])
            low++
            maxFreq = getMaxFreq(map)
            diff = (high - low + 1) - maxFreq;
        }
       
        result = Math.max(high - low + 1, result)
    }

    return result
};