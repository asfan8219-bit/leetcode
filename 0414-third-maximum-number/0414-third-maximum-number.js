/**
 * @param {number[]} nums
 * @return {number}
 */
var thirdMax = function(nums) {

    let maxfirst = -Infinity;
    let secondmax = -Infinity;
    let thirdmax = -Infinity;

    for (let i = 0; i < nums.length; i++) {

        // First maximum
        if (nums[i] > maxfirst) {

            thirdmax = secondmax;
            secondmax = maxfirst;
            maxfirst = nums[i];

        }

        // Second maximum
        else if (nums[i] > secondmax && nums[i] < maxfirst) {

            thirdmax = secondmax;
            secondmax = nums[i];

        }

        // Third maximum
        else if (nums[i] > thirdmax && nums[i] < secondmax) {

            thirdmax = nums[i];

        }
    }

    if (thirdmax === -Infinity) {
        return maxfirst;
    }

    return thirdmax;
};
