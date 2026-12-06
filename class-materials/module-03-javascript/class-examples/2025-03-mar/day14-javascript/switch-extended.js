let dayName = "Monday";

switch(dayName.toLowerCase()){
    case 'monday':
    case 'tuesday':
    case 'wednesday':
    case 'thursday':
    case 'friday':
    console.log("This is weekday and go for a walk/work/shopping!");
    break;
    case 'saturday':
    case 'sunday':
    console.log("Hey it's weekend! take rest/do laundry/check appoinments");
    break;
    default:
        console.log("Please enter a valid day");
        break;
}