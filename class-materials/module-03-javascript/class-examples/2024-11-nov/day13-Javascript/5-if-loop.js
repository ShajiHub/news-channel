// simple if

let a = 200;
// you can change the value of variable during execution but not redeclare while using let
// let a=80;

let b = 90;
let c = 56;
//comparison operator < <= > >= ==
// scope based {}/ block based
// indendation in javascript is just for readability
if(a>b){
    console.log("A is bigger");
}else{
    console.log("B is bigger");
}

// nested if
// comparison operator 
// logical operator AND-&&  OR-||  NOT-!
let age = 20;
if(age>=30){
    console.log("Not eligible for YESS program but eligible for Employment services");
}else if(age>18){
    console.log("eligible for YESS program and Employment services");
    console.log("eligible for YESS program, YJC and youth program");
}else if(age>15 && age<30){
    console.log("eligible for YESS program, YJC and youth program");
}
else if(age>15 && age<18){
    console.log("eligible for YESS program, YJCS, and not for Employment services");
}else if(age>15 || age>30 || age> 56){
    console.log("Tutor me facilitator")
}

else{
    console.log("early early on, after school, youth program, seniors programs ");
}

//nested if - if else if
//Logical operator - AND - &&
//largest if 3 numbers
if(a > b && a > c){
    console.log("A is bigger");
}else if(b > c && b > a){
    console.log("B is bigger");
}else{
    console.log("C is bigger");
}

//Logical OR - ||
if(a > b || a > c){
    console.log("A is bigger ", a);
}else {
    console.log("Both conditions didn't satisfied")
}
//== <= >= != < > comparison operator
//operands and operators

if(a==b){
    console.log("Both are equal");
}else{
    console.log("Both are not equal");
}

//Logical NOT - !

if(a!=b){
    console.log("Both are not equal");
}else{
    console.log("Both are equal");
}


// 1. Basic if Statement

let temp = 30;

if (temp > 25) {
    console.log("It's a hot day!");
} else {
    console.log("It's not that hot today.");
}
// Explanation:
// This example checks if the temperature is greater than 25. If it is, it prints "It's a hot day!". Otherwise, it prints "It's not that hot today.".
// 2. Nested if Statement

let temperature = 18;

if (temperature > 20) {
    console.log("It's a warm day!");
} else {
    if (temperature > 10) {
        console.log("It's a cool day!");
    } else {
        console.log("It's a cold day!");
    }
}