// ES6 arrow function
// get_grade = () => {
    
// }
// it's for simpler syntax or shorter way

// function get_grade(mark){
    get_grade = (mark) => {
    // let grade;
    switch(true) {
        case mark >= 90 && mark <= 100:
        
        console.log("Grade is A");
        break;
        case mark >= 80 && mark <= 90:
        
        console.log("Grade is B");
        break;
        case mark >= 70 && mark <= 80:
        
        console.log("Grade is C");
        break;
        case mark >= 60 && mark <= 70:
        
        console.log("Grade is D");
        break;
        case mark >= 0 && mark <= 10:
        
        console.log("Fail");
        break;
        default:
        
        console.log("Invalid value or mark");
        break;
    }


}

get_grade(90);
get_grade(67);
get_grade(52);
get_grade(89);
get_grade(5);
get_grade("John");





