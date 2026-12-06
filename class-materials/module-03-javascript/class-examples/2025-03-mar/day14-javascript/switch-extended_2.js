mark = 70;
if (mark >= 90 && mark <=100) {
    console.log( "A");
} else if (mark >= 80 && mark <=90) {
    console.log( "B");
} else if (mark >= 70 && mark <= 80) {
    console.log( "C");
} else if (mark >= 60 && mark <= 70) {
    console.log( "D");
} else {
    console.log( "F");
}

// logical and - && - both condition has to satisfy
// logical not - || - any one condition 
day = "saturday"
if (day === "saturday" || day === "sunday") {
    console.log( "It's a weekend!");
}
console.log( "It's a weekday.");
//logical not - !

switch(true){
    case mark >= 90 && mark <=100:
        console.log( "A");
        break;  
    case mark >= 80 && mark <=90:
        console.log( "B");
        break;  
    case mark >= 70 && mark <=80:
        console.log( "C");
        break;  
    case mark >= 60 && mark <=70:
        console.log( "D");
        break;  
    // continue with your logic
}