// To Mainpulate the HTML
// use Selectors

// Before modifying HTML elements, we need to select them. 

// selecting by id : getElementById() -> select using its ID
let ids = document.getElementById("myid");// return single ele, if not exits return null
console.log(ids);
console.log(ids.innerText);
// change the ids
ids.innerText = 'Welcome to DOM';


// selecting by class
let classes = document.getElementsByClassName("myclass");
console.log(classes);
console.log(classes[0]);
console.log(classes[1]);
// change classes
for(let i = 0; i < classes.length; i++){
    classes[i].style.color = "red";
}// Returns an HTMLCollection.
// access elements using indexes.

// selecting with tag
let tags = document.getElementsByTagName("p");
console.log(tags);
for(let t of tags){
    t.style.color = "blue";
}// Returns an HTMLCollection.


// querySelectors() -> Selects the first element matching a CSS selector.
let heads = document.querySelector('#myid');
// return only first matching ele
// return null if not matches

// querySelectorAll() -> select all eles matching a css selector
let allclasses = document.querySelectorAll(".myclass");
// returns a nodelist
// can contain mutliple eles
// static collection