// node.addEventListener(event, callback)
// event -> actula event name
// callback -> function ke andar function
// when event called , callback exec

btn1.addEventListener("click", () => {
    console.log("btn 1 hello");
});
// wgen btn1 clicked the function callback exec

// Node.removeEventListener(event, callback){}
btn1.removeEventListener("click", () => {
    console.log("remove");
});