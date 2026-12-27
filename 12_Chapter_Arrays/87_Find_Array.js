let nums = [1, 3, 4, 5, 10, 7, 8, 2];
nums.find((n) => n > 3); // returns 4
console.log(nums.find((n) => n > 3)); // Output: 4, 5

// Find index
let index = nums.findIndex((n) => n > 3);
console.log(index); // Output: 3

nums.findLast((n) => n > 3); // returns 5   
console.log(nums.findLast((n) => n > 3)); // Output: 5
console.log(nums.findLastIndex((n) => n > 3)); // Output: 5