// Q1 create new btn ele, give it text "click me", background color or red and text color of white
// insert the button as the first ele inside the body tag
let newBtn = document.createElement("button");
let bdy = document.querySelector("body");
bdy.append(newBtn);
newBtn.innerText = "Click me";
newBtn.style.backgroundColor = "red";
newBtn.style.color = "white";


// Q2 
let para = document.querySelector("p");
let cls = para.getAttribute("class");

// cls.setAttribute("class", "newpara");

// this override fully

console.log(para.classList);

para.classList.add("newpara");