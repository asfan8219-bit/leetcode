/**
 * @param {number[]} nums
 * @param {number} k
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var rotate = function(nums, k) {
     k = k % nums.length
    let temp = []

    for(let i=nums.length-k; i<nums.length; i++){
        temp.push(nums[i])
    }
    for(let i=0; i<nums.length-k; i++){
        temp.push(nums[i])
    }
    for(let i=0; i<temp.length; i++){
        nums[i] = temp[i]
    }
    return temp
    
};