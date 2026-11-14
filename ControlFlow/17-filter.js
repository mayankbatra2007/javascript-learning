// filter()
// Definition: filter() creates a new array containing only those elements that satisfy a given condition.
// - Returns a new array.
// - Original array remains unchanged.
// - Returns elements for which the condition is true.

const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const result = nums.filter((num) => {
    return num > 5;
});

console.log(result);

// Output:
// [6, 7, 8, 9, 10]

const nums2 = [1, 2, 3, 4, 5, 6, 7, 8];

const evenNums = nums2.filter(num => num % 2 === 0);

console.log(evenNums);

// [2, 4, 6, 8]

const newNums = [];

nums.forEach((num) => {
    if (num % 2 === 0) {
        newNums.push(num);
    }
});

console.log(newNums);