
// predefined functions
console.log(Math.sqrt(25));
console.log(Math.round(34.35));
console.log(Math.ceil(25.6));
console.log(Math.floor(25.6));
console.log(Math.floor(29.6));
console.log(Math.floor(77.6));
console.log(Math.min(10,20));
// 34.35

// user defined functions
// function function_name(){

// }
// A parameter is a variable defined in the function declaration or definition.
// An argument is the actual value passed to the function when it is called.
// implement function
function greeting_message(){
    console.log("Welcome to Javascript programming");
}

//function call

greeting_message();

function greeting_message_to_user(user_name){// parameter
    console.log("Welcome to Javascript programming",user_name+" !");
}

//function call

greeting_message_to_user("Asia");//argument

function greeting_message_progamming_language(user_name, p_name){// parameter
    console.log("Welcome to "+p_name+" programming",user_name+" !");
}

//function call

greeting_message_progamming_language("Asia","Javascript");//argument

// with return type

function calc(s_name,math,eng,french){
    if(math > eng && math > french){
        // console.log("A is bigger");
        return `${s_name} got Highest mark in Maths`;
    }else if(eng > math && eng > french){
        // console.log("B is bigger");
        return `${s_name} got Highest mark in English`;
    }else{
        // console.log("C is bigger");
        return `${s_name} got Highest mark in French`;
    }
}

//function call

console.log(calc('Sharukh',80,90,67));
console.log(calc('Asia',89,70,57));
console.log(calc('Mashair',65,70,97));
console.log(calc('Apoorva',50,80,97));
console.log(calc('Sridhar',67,94,67));