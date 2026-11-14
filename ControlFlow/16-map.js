// map() creates a new array by performing an operation on every element of the original array

// Returns a new array.
// Orignal array reamins unchanged
// Used for transforming array elements.
const nums = [1, 2, 3, 4, 5];

const result = nums.map((num) => {
    return num * 10;
});

console.log(result);

// Output:
// [10, 20, 30, 40, 50]
// 
// Using Arrow Function (Short Syntax):
const result2 = nums.map(num => num * 10);

console.log(result2);

//  Convert names to uppercase:

const names = ["mayank", "rahul", "aman"];

const newNames = names.map(name => name.toUpperCase());

console.log(newNames);

// ["MAYANK", "RAHUL", "AMAN"]