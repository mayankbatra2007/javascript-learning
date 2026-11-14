const coding = ["JavaScript", "Java", "Python", "C++"];

// Print each element
coding.forEach(function (item) {
    console.log(item);
});

// Output:
// JavaScript
// Java
// Python
// C++

// Definition: forEach() executes a function once for each element of an array.
// Used for iterating over arrays.
// Does not return a new array.
// Mainly used when you want to perform an action for every element.


// Using Arrow Function:
coding.forEach((item) => {
    console.log(item);
});

// Using Index and Array:
coding.forEach((item, index, arr) => {
    console.log(item, index, arr);
});

// item  -> Current element
// index -> Current index
// arr   -> Original array

// Using an Existing Function:
function printMe(item) {
    console.log(item);
}

coding.forEach(printMe);

// Important: forEach() returns undefined, not a new array.

