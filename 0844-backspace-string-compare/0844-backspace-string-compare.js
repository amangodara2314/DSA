/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var backspaceCompare = function(s, t) {

    function getNextValidIndex(str, ptr) {
        let backspaces = 0;

        while (ptr >= 0) {
            if (str[ptr] === "#") {
                backspaces++;
            } else if (backspaces > 0) {
                backspaces--;
            } else {
                break;
            }

            ptr--;
        }

        return ptr;
    }

    let sPtr = s.length - 1;
    let tPtr = t.length - 1;

    while (sPtr >= 0 || tPtr >= 0) {

        sPtr = getNextValidIndex(s, sPtr);
        tPtr = getNextValidIndex(t, tPtr);

        if (sPtr < 0 || tPtr < 0) {
            return sPtr === tPtr;
        }

        if (s[sPtr] !== t[tPtr]) {
            return false;
        }

        sPtr--;
        tPtr--;
    }

    return true;
};