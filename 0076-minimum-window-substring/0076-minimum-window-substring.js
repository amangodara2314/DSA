/**
 * @param {string} s
 * @param {string} t
 * @return {string}
 */
var minWindow = function(s, t) {
    if(s.length < t.length) return ""
    if(s.length === t.length && s === t) {
        return s
    }

    let minLen = Infinity
    let startInd = 0
    let formed = 0
    let tMap = new Map()
    let sMap = new Map()

    for(let i = 0; i < t.length; i++){
        tMap.set(t[i], (tMap.get(t[i]) ?? 0) + 1 ) 
    }

    let required = tMap.size
    let low = 0

    for (let high = 0; high < s.length; high++){
        sMap.set(s[high], (sMap.get(s[high]) ?? 0) + 1);
        if(sMap.has(s[high]) && tMap.get(s[high]) === sMap.get(s[high])){
            formed++
        }

        while(formed === required){
            let windowLen = high - low + 1
            if(windowLen < minLen){
                minLen = windowLen
                startInd = low
            }
            if (
                tMap.has(s[low]) &&
                sMap.get(s[low]) === tMap.get(s[low])
            ) {
                formed--;
            }

            sMap.set(s[low], sMap.get(s[low]) - 1);

            if (sMap.get(s[low]) === 0) {
                sMap.delete(s[low]);
            }

            low++
        }
    }

    return minLen === Infinity ? "" : s.substring(startInd,minLen + startInd)
};