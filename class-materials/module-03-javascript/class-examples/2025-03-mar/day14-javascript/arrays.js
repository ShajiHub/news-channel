//arrays
let fruit = "apple";
console.log(fruit);

let fruits = ["apple","banana", "kiwi"];
console.log(fruits);
console.log(fruits[2]);

console.log(fruits.length);

fruits.push("orange");

console.log(fruits);
fruits.pop("orange");

console.log(fruits);

console.log(fruits.length);
fruits.unshift("tomato"); // add in the beginning
console.log(fruits);
fruits.shift("tomato"); // remove from the beginning
fruits[2] = "guava"
console.log(fruits);