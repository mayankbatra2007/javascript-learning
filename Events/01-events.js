// Events
// the change in the state of an object is called Event
// mouse events click
// kwyboard events
// etc

let btn1 = document.querySelector("btn-1");
btn1.onclick = () => {
    console.log("clicked btn1");
};
let box = document.querySelector("div");
box.onmouseover = () => {
    console.log("div over");
};
// js file written code has more priority then the inline js code
