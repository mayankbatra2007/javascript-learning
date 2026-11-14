// educe()
// Definition: reduce() executes a callback function on every array element and reduces the array to a single accumulated result.
// - Returns one accumulated value.
// - Used for calculating sums, products, totals, etc.
// - Takes an accumulator and current value.

const nums = [1, 2, 3, 4, 5];

const result = nums.reduce((acc, curr) => {
    return acc + curr;
}, 0);

console.log(result);

// Output: 15

const cart = [
    { item: "Laptop", price: 50000 },
    { item: "Mouse", price: 500 },
    { item: "Keyboard", price: 1500 }
];

const total = cart.reduce((acc, item) => {
    return acc + item.price;
}, 0);

console.log(total);

// Output: 52000