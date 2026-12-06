let f_name = "John";
let l_name = "Doe";
//  = assign 

let first_message = "Hello,"
let greetings = "Welcome to JavaScript programming";

console.log(first_message, f_name, l_name+ ".",greetings, 'Today\'s topic is template literal');
// interpolation willl work only with template literal
console.log(`Hello, ${f_name} ${l_name}. ${greetings} Today's topic is template literal`);

console.log(first_message+" "+greetings);
console.log(first_message,greetings);