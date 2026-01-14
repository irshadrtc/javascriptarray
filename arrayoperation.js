let arr = ["irshad","ishu","yes","bro"];
for(let ele of arr){
    console.log(ele);

}

for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}


arr.forEach((ele)=>{
    return 2*ele;
});

console.log(arr);

let newarr = arr.map((ele)=>{
    return ele+1;
})
// console.log(newarr);   

// javascript tostring method which return array element separeted by comma
const fruits = ["Banana", "Orange", "Apple", "Mango"];
console.log(fruits);
 let na = fruits.toString();
//  console.log(na);
 let something = fruits.at(2);
//  console.log(something);

// finding the element index using indexof
 let i = fruits.indexOf("Orange");
//  console.log(i);
//  console.log( fruits.includes("Banana"));
fruits.sort();
// console.log(fruits);
fruits.toSorted();
// console.log(fruits);

const points =[12,20,4,1];
// this will sort it according to string here we need to use numeric sort
points.sort();
// console.log(points);

points.sort(function(a,b){
    return a-b
});
// console.log(points);

const numbers = [45, 4, 9, 16, 25];
let txt = "";
numbers.forEach(myFunction);

function myFunction(value) {
  txt += value + "<br>";
}
// console.log(txt);

const num = [10,12,20,30,40];
 const yes = num.map((item)=>{
    return 2*item;
});
// console.log(yes);

const myArr = [1, 2, 3, 4, 5, 6];
const yourArr = myArr.flatMap((x) => x * 2);
// console.log(yourArr);

const kya = ["mohd","irshad","hi"];
const kya2 = ["bolo","kya","hua"];
//  let ele = kya.concat(kya2);
//  console.log(ele);
kya.copyWithin(2,0);
// console.log(kya);

// create entries

// Create an Array
const fruitwala = ["Banana", "Orange", "Apple", "Mango"];

// Create an Iterator
const list = fruits.entries();

// List the Entries
let text = "";
for (let x of list) {
  text += x;
}

// use of every
// Create an Array
const ages = [32, 33, 16, 40];

// Create a Test Function

function checkAge(age) {
  return age> document.getElementById("ageshow").value;
}

function checkAge(age) {
  return age> 18;
}


// Are all ages over 18?
  ages.every(checkAge);
// console.log(ages.every(checkAge));

// function functionCheck(){
//      document.getElementById("demo").innerHTML= ages.filter(checkAge);
// }

// function functionCheck(){
//      document.getElementById("demo").innerHTML= ages.find(checkAge);
// }

// const agesh = [4, 12, 16, 20];

// function checkAge(age) {
//   return age > document.getElementById("ageToCheck").value;
// }

// function myFunction() {
//   document.getElementById("demo").innerHTML = ages.find(checkAge);
// }

//array.from example

let texts = "ABCDEFG";
//  console.log(Array.from(text));

const myNumbers = [1,2,3,4];
const myArrs = Array.from(myNumbers, (x) => x * 2);
// console.log(myArr);

const fruit= ["Banana", "Orange", "Apple", "Mango"];
let text1 = fruits.join(",");
// console.log(text);

//prototype using we can add or change teh property
Array.prototype.myUcase = function() {
  for (let i = 0; i < this.length; i++) {
    this[i] = this[i].toUpperCase();
  }
};

var fruitsk = ["Banana", "Orange", "Apple", "Mango"];
fruits.myUcase();
// console.log(fruits);


// push method add new value to the array at the end

const names = ["irshad","hi","hello"];
names.push("ishu","kya");
// console.log(names);

const pointsw = [10,12,8,7];
let total =0;
function myfunction(total,val){
     return total+val;
}
points.reduce(myfunction)
// console.log(total);


// rest operator

let  rest;
const arr1 = [1,2,3,4,5,6,7,8];

[ ...rest] = arr1;
// console.log(rest);

//use of slice method

const fruithai = ["Banana", "Orange", "Lemon", "Apple", "Mango"];
const citrus = fruits.slice(1, 3);
console.log(citrus);

//use of splice method

// Create an Array
const fruitswala = ["Banana", "Orange", "Apple", "Mango"];

// At position 2, add "Lemon" and "Kiwi":

fruits.splice(2, 0, "Lemon", "Kiwi");
// console.log(fruits);

const number = [23,55,21,87,56];
let minValue = Math.min(...number);
let maxValue = Math.max(...number);


//iterating on nested object

const users = [
  { id: 1, name: 'Alice', role: 'user' },
  { id: 2, name: 'Bob', role: 'admin' },
  { id: 3, name: 'Charlie', role: 'user' }
];

users.forEach(function(user) {
  console.log(user.name); // Access the 'name' property of each object
});

// Using an arrow function (modern syntax):
users.forEach(user => {
  console.log(`User ID: ${user.id}, Role: ${user.role}`);
});

