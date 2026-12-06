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


function getGrade(marks) {
    switch (true) {
        case marks >= 90 && marks <= 100:
            return "A+ (Excellent)";
        case marks >= 80 && marks < 90:
            return "A (Very Good)";
        case marks >= 70 && marks < 80:
            return "B (Good)";
        case marks >= 60 && marks < 70:
            return "C (Average)";
        case marks >= 50 && marks < 60:
            return "D (Pass)";
        case marks >= 0 && marks < 50:
            return "F (Fail)";
        default:
            return "Invalid marks! Please enter a value between 0 and 100.";
    }
}

console.log(getGrade(95)); // Output: "A+ (Excellent)"
console.log(getGrade(72)); // Output: "B (Good)"
console.log(getGrade(45)); // Output: "F (Fail)"
console.log(getGrade(150)); // Output: "Invalid marks! Please enter a value between 0 and 100."
