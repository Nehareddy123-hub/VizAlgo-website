let list = [];

function insert(){

let value = document.getElementById("value").value;

if(value === ""){
alert("Please enter a value");
return;
}

list.push(value);

document.getElementById("value").value = "";

displayList();
}


function remove(){

if(list.length === 0){
alert("List is empty");
return;
}

list.pop();

displayList();
}


function displayList(){

let container = document.getElementById("listContainer");

container.innerHTML = "";

list.forEach(function(item, index){

let node = document.createElement("div");

node.className = "node";

node.innerText = item;

container.appendChild(node);

if(index < list.length - 1){

let arrow = document.createElement("span");

arrow.className = "arrow";

arrow.innerText = "→";

container.appendChild(arrow);

}

});

}