// Used to iterate over enumerable property keys, commonly object keys.

let student = {
    name: "Mayank",
    age: 19,
    course: "CSE"
};

for (let key in student) {
    console.log(key, student[key]);
}

// Output:
// name Mayank
// age 19
// course CSE