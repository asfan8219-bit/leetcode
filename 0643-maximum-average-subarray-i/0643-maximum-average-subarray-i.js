/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findMaxAverage = function(nums, k) {

    let maximum = -Infinity;

    for (let i = 0; i <= nums.length - k; i++) {

        let sum = 0;

        for (let j = i; j < i + k; j++) {
            sum = sum + nums[j];
        }

        let average = sum / k;

        if (average > maximum) {
            maximum = average;
        }
    }

    return maximum;
};