/**
 * @param {number[]} nums
 * @return {number[][]}
 */
// function threeSum(nums) {

//     let result = []
//     let seen = new Set()

//     for (let i = 0; i < nums.length; i++) {

//         for (let j = i + 1; j < nums.length; j++) {

//             for (let k = j + 1; k < nums.length; k++) {

//                 if (nums[i] + nums[j] + nums[k] === 0) {
//                     // result.push([nums[i], nums[j], nums[k]]);
//                     let triplet = [nums[i], nums[j], nums[k]];

//                     triplet.sort((a, b) => a - b);

//                     let key = JSON.stringify(triplet)
//                     if(!seen.has(key)){
//                         result.push(triplet)
//                         seen.add(key)
//                     }   
//                 }

//             }
//         }
//     }
//     return result
// }
// let nums = [-1,0,1,2,-1,-4]
// console.log(threeSum(nums))


var threeSum = function(nums) {

    let result = [];

    // Step 1: Sort the array
    nums.sort((a, b) => a - b);

    // Step 2: Fix one number
    for (let i = 0; i < nums.length - 2; i++) {

        // Skip duplicate numbers
        if (i > 0 && nums[i] === nums[i - 1]) {
            continue;
        }

        // Step 3: Two pointers
        let left = i + 1;
        let right = nums.length - 1;

        while (left < right) {

            let sum = nums[i] + nums[left] + nums[right];

            if (sum === 0) {

                // Store triplet
                result.push([nums[i], nums[left], nums[right]]);

                left++;
                right--;

                // Skip duplicate left values
                while (left < right && nums[left] === nums[left - 1]) {
                    left++;
                }

                // Skip duplicate right values
                while (left < right && nums[right] === nums[right + 1]) {
                    right--;
                }

            } 
            else if (sum < 0) {

                left++;

            } 
            else {

                right--;
            }
        }
    }

    return result;
};