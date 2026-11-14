// JavaScript converts values into Boolean when used in conditions.
// Falsy values:
// 1. false
// 2. 0
// 3. -0
// 4. 0n
// 5. ""
// 6. null
// 7. undefined
// 8. NaN

if (0) {
    console.log("Truthy");
} else {
    console.log("Falsy");
}

// Output: Falsy

// Truthy examples:
if ("Hello") console.log("Truthy");
if (100) console.log("Truthy");
if ([]) console.log("Truthy");
if ({}) console.log("Truthy");
// Remember: Empty arrays [] and empty objects {} are truthy in JavaScript.