// create ele before insert and dlt

let el = document.createElement("button");

el.innerText = "Click me";

// to display on screen add it to dom using insert
let div = document.querySelector("div");
div.append(el); // add at end

div.prepend(el); // add at start

div.before(el); // add before the node (outside)

div.after(el); // add after the node (outside)

// div -> node

// append(el) -> add at end of node
// prepend(el) -> add at end of node
// before(el) -> add before the node outside
// after(el) -> add after the node outside

// node.remove()
// removes the node

el.remove();