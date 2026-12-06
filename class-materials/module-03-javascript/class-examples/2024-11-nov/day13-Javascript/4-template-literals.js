let f_name = "Alice";
// let greetings = "Welcome to Javascript Programming";
// console.log(greetings, f_name, "Today's topic is template literal");

let greeting = 'Welcome to Javascript Programming.';
console.log(greeting, f_name, '. Today\'s topic is template literal');
//template literal and interpolation
let greetings = `Welcome to Javascript Programming ${f_name}. 
Today's topic is template literal.`;
console.log(greetings);

// Declaring variables
let firstName = "John";
let lastName = "Doe";
let age = 30;

// Using template literals with interpolation
let greet = `Hello, my name is ${firstName} ${lastName} and I am ${age} years old.`;

console.log(greet);