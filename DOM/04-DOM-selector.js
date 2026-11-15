// how to select HTML elements using JavaScript.

// 1. getElementById() : selects an ele using its ID
let heading = document.getElementById("heading");
console.log(heading);
console.log(heading.innerText);

// 2. getElementsByClassName()
let paras = document.getElementsByClassName("para");
console.log(paras);
console.log(paras[0]);
console.log(paras[1]);
// Returns an HTMLCollection.

// 3. getElementsByTagName()
// selects eles using their HTML tag name

let paragraphs = document.getElementsByTagName("p");
console.log(paragraphs);

