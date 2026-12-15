// getAttribute() and setAttribute()

// Attributes provide additional information about HTML elements.

<img id="photo" src="old.jpg" alt="Old image"></img>

let img = document.querySelector("#photo");

// get attribute
console.log(img.getAttribute("src"));

// chnage attribute
img.setAttribute("src", "new.jpg");

// change alt
img.setAttribute("alt", "new Image");

// getAttribute() -> get attribute value
// setattribute() -> sets or updates attribute
// removeAttribute() -> removes attribute
// hasAttribute() -> check whether the attribute exists

console.log(img.hasAttribute("src"));

img.removeAttribute("alt");