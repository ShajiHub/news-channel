// user defined functions
let j = 100;
let isValid = true;
const PI = 3.14;

for(let i=0; i<=5; i++){ //0 1 2 3 4 5 6
    console.log("Hello");
    console.log(`Value of i is ${i} `); //0 1 2 3 4 5
}

// A parameter is a variable defined in the function declaration or definition.
// An argument is the actual value passed to the function when it is called.

let date = new Date();
// creating / implementing function
function greet(first_name,time_of_the_day){//parameter
     return `Good ${time_of_the_day}, ${first_name}`
    // return `Good ${time_of_the_day}, ${first_name}, ${date.getFullYear()}`
}


//function call

console.log(greet("Kowsalya","Afternoon")); //arguments
console.log(greet("Ahmed","Morning")); //arguments
console.log(greet("Fahim","Evening")); //arguments

// area of the circle
// Area of circle formula = π × r2

function area_of_circle(radius){
    if(radius <= 0){
        return "Invalid radius";
    }
    return (Math.PI * Math.pow(radius,2)).toFixed(4);
}

console.log(area_of_circle(5));



function area_of_circle_1(radius){
    if(radius <= 0){
        return "Invalid radius";
    }
    return (PI * radius * radius).toFixed(4);
}

console.log(area_of_circle_1(5));

// ES6 way is arrow function

// function greet(first_name,time_of_the_day)

greet = (first_name,time_of_the_day) => {//parameter
    return `Good ${time_of_the_day}, ${first_name}`
   // return `Good ${time_of_the_day}, ${first_name}, ${date.getFullYear()}`
}

//function call

console.log(greet("Kowsalya","Afternoon"));

// difference

// class regular_function {
//     constructor() {
//         this.info = "From Regular function";
//     }
// }

// arrow_function = () => {
//     this.info = "From Arrow function";
// }

// const obj1 = new regular_function();
// console.log(obj1.info);
// const obj2 = new arrow_function();
// console.log(obj2.info);