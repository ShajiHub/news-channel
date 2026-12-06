/*

ES6 vs ES5:

ES5 is an abbreviation of ECMAScript 5 and also known as ECMAScript 2009.
The sixth edition of the ECMAScript standard is ES6 or ECMAScript 6.
It is also known as ECMAScript 2015
ES6 is a major enhancement in the JS language that allows us to write programs for complex applications.

*/

/*

SCOPE:
"Block of code" means inside of curly braces { }
When we declare a variable outside {}, it has GLOBAL scope. The entire program can see it and has access to it.
When a variable is declared inside {}, it has LOCAL or BLOCK scope.
You can have variables with the same name, one global, one local, but this can cause problems.

*/


/*

LET AND CONST:
    A new feature of ES6 is the new variable declaration "let" and "const"
    Prior to ES6, "var" was used for variarble declaration. There are issues with var though

    LET: 
      "let" is preferred for variable declaration
      let is block scoped, meaning a variable declared using let is only available for use within that block
      let can be updated but not re-declared
      let can be updated to a new value, similar to the previous var, within its scope
      However, a let variable cannot be re-declared within its scope

      ex. let name = "John"; let name = "Baptist"; // This will return an error. 
      ex. let name = "John"; name = "Baptist";  // This is okay and name is updated to the value "Baptist"

    CONST:
      "const" declarations are block scoped, similar to let, and can only be accessed within the block they were declared
      const CANNOT be updated or re-declared 
      variables declared with const remain the same within its scope
      These 2 examples both throw an error:
      ex. const name = "John"; name = "Baptist";  // Error
      ex. const name = "John"; const name = "Baptist";  // Error

*/

/*

FUNCTIONS:

    A function is a set of statements that performs a task or calculates a value.
    To use a function it is important to define it somewhere in the scope from which you wish to call it. 

*/

// The old way of declaring a function
// Declare a function with a parameter:  pass argument(s) into the brackets
// The function uses these arguments to run some calculations

function areaCircle(r){
    // Everything in JS is an object, and JS provides us with useful built in objects
    // Look at the Math Object
    let area = Math.PI * r * r;  // pi x r squared
    console.log(area);
    area = area.toFixed(3);  // toFixed rounds the area to 3 decimal places and converts it to a string
    console.log(area);
}

// Call the function by passing an argument into it
areaCircle(6);

// const areaCircle = r => {}

// ARROW FUNCTION - MODERN ES6
// The syntax is a bit shorter since it omits the function keyword
// Preferred way of creating a function
// Uses the fat arrow => equals sign followed by right angle bracket (greater than)

        /*

        function() becomes ()=>
        function(x) becomes (x)=> or x =>
        function(x, y) becomes (x, y)=>

        */

// This function is declared with 2 parameters: a and b
const mathExamples = (a, b) => {
    console.log(a * b);  // +, -, *, /
    console.log(9 % 3);  // % - divides 2 numbers and returns the remainder
    const quotient = 10 / 3;
    console.log(quotient);
    const roundedQuotient = Math.round(quotient);  // Math.round "returns" the value of a number rounded to the nearest integer
    console.log(roundedQuotient);
    console.log(Math.PI);
}

// Call the function by passing in 2 arguments
mathExamples(5, 4);

// We can use functions to change styling of an element
changeToPink = () => {
    document.getElementById("my-heading").style.color = "hotpink";
    // or document.querySelector("#my-heading");
}

// ANNONYMOUS FUNCTION - a function without a name
// Not always need to Call a function
// We can trigger a function by tying it to an event such as an onclick event 
document.getElementById("my-button").onclick = () => {
    changeToPink();
    console.log("Button Clicked!");
    // Add any other code you want to happen when the user clicks the button
}

/*


Create a function called calculateThis that will perform the following mathematical operation and output both the answer and the rounded answer in the console:

 (a + 5b)(3+a)+(b/pi)-(2a)(b-7) where a = 15 and b = 23.

 */

 const calculateThis = (a, b) => {
    const answer = (a + 5*b)*(3 + a) + (b / Math.PI) - (2*a)*(b - 7);
    const roundedAnswer = Math.round(answer);
    console.log(answer);
    console.log(roundedAnswer);
 }

 calculateThis(15, 23);



 /* 
  CONTROL FLOW: 
    Control Flow is the order in which the computer executes statements in a script. 
    Code runs in order from the first line in the file to the last line, 
    unless the computer runs into things that change the control flow. 
    Conditionals and Loops are such things that change the control flow. 
*/

// CONDITIONALS
// These are ways you can have your code make decisions under different scenarios

const bouncer = (age) => {
    // The condition will be, if the age is greater than or equal to 21, let the user enter
    // if no greater than or equal to 21, kick them out
    // Use the IF statement
    if (age >= 21) {
        // When the condition in the if statement () is true, this block of code will run. Otherwise it'll be skipped.
        // example of return values in functions (Just like how Math.round() returns values)
        // return values always represent the END of a function
        return "Welcome, please enjoy!";
    }
    // You can add an else to the if statement, this is called an if else statement
    return "Sorry, you're going to have to leave.";
}

// Call the function
console.log(bouncer(25));

const greeting = (username) => {
    if (username === "Michelle") {
        return "Hey Michelle, what's up?";
    } else if (username === "David") {
        return "Welcome back David!";
    } 
    return "Hello, how are you?";
}

// Call the function
console.log(greeting("David"));


/*

Create a function called yourTermAverage that takes 3 grade values between 0 and 100. 
Based on the average of these 3 grades output the correct response in the console. 
  Criteria:
    1. If average is less than 50 then output "Boo! You failed!"
    2. If average is 50 then output "Phew, barely passed!"
    3. If average is between 51 and 80 then output "Need a little more practice but you made it."
    3. If average is 80 or higher then output "Excellent!"

Test it out with console.log(yourTermAverage(80, 80, 79));

*/

const yourTermAverage = (x, y, z) => {
    const avg = (x + y + z)/3;
    console.log(avg);
    if (avg <= 49) {
        return "Boo! You failed!";
    } else if (avg === 50) {
        return "Phew, barely passed!";
    } else if (avg >= 80) {
        return "Excellent!";
    } else if (avg > 50) {
        return "Need a little more practice but you made it.";
    }
}

console.log(yourTermAverage(80, 80, 79));
console.log(yourTermAverage(49, 30, 59));


// SWITCH CASE STATEMENTS

// Function to get the day of the week from the user
const getDayOfWeek = () => {
    let day = prompt("Enter a day of the week:");
    return day;
}

// Function to display the message based on the day
const displayMessage = (day) => {
    switch(day.toLowerCase()) {
        case 'monday':
            console.log("Start of the work week!");
            break;
        case 'tuesday':
            console.log("Second day of the work week.");
            break;
        case 'wednesday':
            console.log("Midweek already!");
            break;
        case 'thursday':
            console.log("Almost the weekend.");
            break;
        case 'friday':
            console.log("Last workday of the week!");
            break;
        case 'saturday':
            console.log("Weekend time!");
            break;
        case 'sunday':
            console.log("Relax, it's Sunday.");
            break;
        default:
            console.log("Invalid day entered. Try again!");
    }
}

// Main function to run the program
const main = () => {
    let day = getDayOfWeek();
    displayMessage(day);
}

// Run the entire program
main();



/*
    Rewrite the previous "greet" function more appropriately using the switch statement.

    NOTE: You don't need the break statement when you use return values in cases. If you use a break statement, then you need to alert or console.log to see the response once it breaks.
*/


const greet2 = (username) => {
    switch(username) {
        case "Michelle":
            return "Hey Michelle, what's up?";
        case "David":
            return "Welcome back David!";
        default:
            return "Hello, how are you?";
    }
}

// Call the function
console.log(greet2("Michelle"));