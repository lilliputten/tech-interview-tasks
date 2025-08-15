// @ts-check

/**
 * @param {number[]} nums - Sorted list of numbers
 * @param {number} target - Value to search in the list
 * @returns Index of the found item, or `-1` otherwise
 */
function binarySearch(nums, target) {
    let left = 0;
    let right = nums.length - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (nums[mid] === target) {
            return mid;
        }
        if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return -1;
}

// Test cases
console.log(binarySearch([-1, 0, 3, 5, 9, 12], 9)); // 4
console.log(binarySearch([1, 2, 3, 4], 5)); // -1
