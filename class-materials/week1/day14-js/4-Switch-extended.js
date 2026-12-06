function getGrade(score) {
    let grade;
    
    switch (true) {
      case score >= 90 && score <= 100:
        grade = "A";
        break;
      case score >= 80 && score < 90:
        grade = "B";
        break;
      case score >= 70 && score < 80:
        grade = "C";
        break;
      case score >= 60 && score < 70:
        grade = "D";
        break;
      case score >= 0 && score < 60:
        grade = "F";
        break;
      default:
        grade = "Invalid score";
    }
    
    return grade;
  }
  
  // Test the function
  console.log(getGrade(95)); // Output: A
  console.log(getGrade(82)); // Output: B
  console.log(getGrade(45)); // Output: F
  console.log(getGrade(-5)); // Output: Invalid score

  function calculateDiscount(membershipType, purchaseAmount) {
    let discount;
  
    switch (membershipType) {
      case "Gold":
        if (purchaseAmount > 100) {
          discount = "20%";
        } else {
          discount = "15%";
        }
        break;
  
      case "Silver":
        if (purchaseAmount > 100) {
          discount = "10%";
        } else {
          discount = "5%";
        }
        break;
  
      case "Bronze":
        if (purchaseAmount > 100) {
          discount = "5%";
        } else {
          discount = "2%";
        }
        break;
  
      default:
        discount = "No discount";
    }
  
    return discount;
  }
  
  // Test the function
  console.log(calculateDiscount("Gold", 120)); // Output: 20%
  console.log(calculateDiscount("Silver", 80)); // Output: 5%
  console.log(calculateDiscount("Bronze", 150)); // Output: 5%
  console.log(calculateDiscount("None", 50)); // Output: No discount
  
//   example 3

let day = "Tuesday";
let isSunny = true;
let activity;

switch (day) {
  case "Monday":
    if (isSunny) {
        activity = "Do inperson presentation.";
      } else {
        activity = "Do online presentation.";
      }
      break;
  case "Tuesday":
  case "Wednesday":
  case "Thursday":
  case "Friday":
    if (isSunny) {
      activity = "Go for a walk during lunch break.";
    } else {
      activity = "Stay indoors and focus on work.";
    }
    break;

  case "Saturday":
  case "Sunday":
    if (isSunny) {
      activity = "Have a picnic in the park.";
    } else {
      activity = "Watch movies at home.";
    }
    break;

  default:
    activity = "Invalid day.";
}

console.log(activity); // Output depends on day and isSunny
