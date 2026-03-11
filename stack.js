let stack = [];

function push(){

let value = document.getElementById("value").value;

if(value === ""){
alert("Please enter a value");
return;
}

stack.push(value);

document.getElementById("value").value = "";

displayStack();
}

function pop(){

if(stack.length === 0){
alert("Stack is empty");
return;
}

stack.pop();

displayStack();
}

function displayStack(){

let container = document.getElementById("stackContainer");

container.innerHTML = "";

stack.forEach(function(item){

let element = document.createElement("div");

element.className = "stack-item";

element.innerText = item;

container.appendChild(element);

});

}