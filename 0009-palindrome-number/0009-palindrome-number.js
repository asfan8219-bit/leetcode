/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function(x) {

    let str = String(x)

    let left = 0
    let right = str.length-1

    for(let i=left; i<right; i++){
        if(str[i]===str[right]){
            left++
            right--
       
    }else{
       return false
    }
    } 
    return true 
    
};