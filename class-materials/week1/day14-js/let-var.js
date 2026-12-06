
// In JavaScript, let and var are used to declare variables, but they have important differences:

// Scope:

// var: Has function scope. A variable declared with var is accessible throughout the entire function in which it is declared.
// let: Has block scope. A variable declared with let is only accessible within the block (i.e., the pair of curly braces {}) in which it is declared.
// Hoisting:

// var: Variables declared with var are hoisted to the top of their function scope, meaning they are accessible before their declaration, but their value is undefined until the actual declaration is encountered.
// let: Variables declared with let are also hoisted, but they are not initialized. Accessing them before the declaration results in a ReferenceError.
// Redeclaration:

// var: Can be redeclared within the same scope without error.
// let: Cannot be redeclared within the same scope. Attempting to do so results in a SyntaxError.
// Global Object Property:

// var: When declared in the global scope, var creates a property on the global object (e.g., window in browsers).
// let: When declared in the global scope, let does not create a property on the global object.

function varExample() {
  if (true) {
    var x = 10;
  }
  console.log(x); // 10, because var is function scoped
}

function letExample() {
  if (true) {
    let y = 10;
  }
//   console.log(y); 
  // ReferenceError, because let is block scoped
}

varExample();
letExample();

console.log(a); // undefined, due to hoisting
var a = 5;

// console.log(b); 
// ReferenceError, cannot access 'b' before initialization
let b = 5;
// Redeclaration:


var c = 10;
var c = 20; // No error

let d = 10;
// let d = 20;
 // SyntaxError: Identifier 'd' has already been declared
