// 1. Variables and Data Types

let fname = "Alice";       // String
let age = 25;             // Number
let isStudent = true;     // Boolean
let userInfo = null;      // Null

console.log(fname);        // Outputs: Alice
console.log(age);         // Outputs: 25
console.log(isStudent);   // Outputs: true
console.log(userInfo);    // Outputs: null


// 2. Basic Arithmetic Operations

let a = 10;
let b = 5;

console.log(a + b);  // Addition: 15
console.log(a - b);  // Subtraction: 5
console.log(a * b);  // Multiplication: 50
console.log(a / b);  // Division: 2
console.log(a % b);  // Modulus (remainder): 0


// 3. Functions

function greet(name) {
    return `Hello, ${name}!`;
}

let greetingMessage = greet("Bob");
console.log(greetingMessage);  // Outputs: Hello, Bob!


// 4. Conditional Statements (if-else)

let score = 85;

if (score >= 90) {
    console.log("You got an A!");
} else if (score >= 80) {
    console.log("You got a B!");
} else {
    console.log("You need to work harder.");
}

// 5. Loops (for loop)

for (let i = 1; i <= 5; i++) {
    console.log(i);  // Outputs numbers 1 to 5
}

// 6. Arrays


let fruits = ["Apple", "Banana", "Cherry"];

console.log(fruits[0]);  // Outputs: Apple
console.log(fruits.length);  // Outputs: 3

// 7. Objects


let person = {
    name: "Alice",
    age: 25,
    greet: function() {
        return `Hello, my name is ${this.name}.`;
    }
};

console.log(person.name);  // Outputs: Alice
console.log(person.greet());  // Outputs: Hello, my name is Alice.

// 8. Array Iteration (forEach)


let colors = ["Red", "Green", "Blue"];

colors.forEach(function(color) {
    console.log(color);  // Outputs: Red, Green, Blue
});
// 9. Arrow Functions


let add = (x, y) => x + y;

console.log(add(5, 10));  // Outputs: 15

// 10. Template Literals

let uname = "Charlie";
let uage = 28;

let message = `Hi, I'm ${uname} and I'm ${uage} years old.`;
console.log(message);  // Outputs: Hi, I'm Charlie and I'm 28 years old.

// 11. Switch Statement

let fruit = "Banana";

switch (fruit) {
    case "Apple":
        console.log("It's an apple!");
        break;
    case "Banana":
        console.log("It's a banana!");
        break;
    case "Cherry":
        console.log("It's a cherry!");
        break;
    default:
        console.log("Unknown fruit");
}
