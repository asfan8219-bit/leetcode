/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums,target){
    let map = new Map()

    for(let i=0; i<nums.length; i++){
        let complete = target - nums[i]

        if(map.has(complete)){
            return[map.get(complete),i]
        }
        map.set(nums[i],i)
    }
}
let nums = [2, 7, 11, 15];
let target = 9;

console.log(twoSum(nums, target));