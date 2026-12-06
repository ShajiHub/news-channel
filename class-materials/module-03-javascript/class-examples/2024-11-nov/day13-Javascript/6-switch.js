let dayName = 3;

switch(dayName){// argument
    case 1:
        console.log("Today is Monday");
        break;
    case 2:
        console.log("Today is Tuesday");
        break;
    case 3:
        console.log("Today is Wednesday");
        break;
    case 4:
        console.log("Today is Thursday");
        break;
    case 5:
        console.log("Today is Friday");
        break;
    case 6:
        console.log("Today is Saturday");
        break;
    case 7:
        console.log("Today is Sunday");
        break;
    default:
        console.log("Please provide the number between 1 - 7");
        break;


}

console.log("You have quitted the switch block");


let a = 200;
let b = 90;
let c = 56;
//largest if 3 numbers
if(a > b && a > c){
    console.log("A is bigger");
}else if(b > c && b > a){
    console.log("B is bigger");
}else{
    console.log("C is bigger");
}