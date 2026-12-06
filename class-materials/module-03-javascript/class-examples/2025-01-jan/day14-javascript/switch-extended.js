let dayName = "TueSdaY";
// let day_name = dayName.toLowerCase();

switch(dayName.toLowerCase()){//parameter
    case 'monday':
    case 'tuesday':
    case 'Wednesday':
    case 'Thursday':
    case 'Friday':
        console.log("Weekdays");
        break;
    case 'Saturday':
    case 'Sunday':
        console.log("Have a happy weekend");
        break;
      
    default:
        console.log("Please enter valid day");
        break;
}

