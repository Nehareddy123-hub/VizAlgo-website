function getNumbers(){

let input = document.getElementById("numbers").value;

let arr = input.split(",").map(Number);

return arr;

}

function display(arr){

document.getElementById("output").innerText = arr.join(", ");

}

function bubbleSort(){

let arr = getNumbers();

for(let i=0;i<arr.length;i++){

for(let j=0;j<arr.length-i-1;j++){

if(arr[j] > arr[j+1]){

let temp = arr[j];
arr[j] = arr[j+1];
arr[j+1] = temp;

}

}

}

display(arr);

}

function selectionSort(){

let arr = getNumbers();

for(let i=0;i<arr.length;i++){

let min = i;

for(let j=i+1;j<arr.length;j++){

if(arr[j] < arr[min]){
min = j;
}

}

let temp = arr[i];
arr[i] = arr[min];
arr[min] = temp;

}

display(arr);

}

function insertionSort(){

let arr = getNumbers();

for(let i=1;i<arr.length;i++){

let key = arr[i];
let j = i-1;

while(j >= 0 && arr[j] > key){

arr[j+1] = arr[j];
j--;

}

arr[j+1] = key;

}

display(arr);

}