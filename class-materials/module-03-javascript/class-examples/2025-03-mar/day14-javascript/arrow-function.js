//arrow function - ES6 way

greetings = () => {
    console.log("welcome to day 14 javascript learning!");
}

// function call

greetings();

find_grade = (mark) => {//parameter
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
}
find_grade(90);// argument


find_grade_with_name = (mark,student_name) => {//parameter
    if (mark >= 90 && mark <=100) {
        console.log( `${student_name} got grade A`);
    } else if (mark >= 80 && mark <=90) {
        console.log( `${student_name} got grade B`);
    } else if (mark >= 70 && mark <= 80) {
        console.log( `${student_name} got grade C`);
    } else if (mark >= 60 && mark <= 70) {
        console.log( `${student_name} got grade D`);
    } else {
        console.log( `${student_name} got grade F`);
    }
}
find_grade_with_name(90,"Areeba");// argument