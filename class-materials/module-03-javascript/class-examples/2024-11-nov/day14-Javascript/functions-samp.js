function greet(name, timeOfDay) {
    return `Good ${timeOfDay}, ${name}!`;
}

console.log(greet("Alice", "morning")); // Output: "Good morning, Alice!"



// User-Defined Function Using Predefined Functions:
// Function to calculate the area of a circle
function calculateCircleArea(radius) {
    if (radius <= 0) {
        return "Invalid radius";
    }
    return (Math.PI * Math.pow(radius, 2)).toFixed(2); // Predefined: Math.PI and Math.pow
}

console.log(calculateCircleArea(5)); // Output: 78.54
console.log(calculateCircleArea(-3)); // Output: "Invalid radius"


// User-Defined Function for Capitalizing Words in a Sentence:

function capitalizeWords(sentence) {
    return sentence
        .split(" ") // Predefined: Split the sentence into words
        .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize each word
        .join(" "); // Predefined: Join the words back into a sentence
}

console.log(capitalizeWords("hello world from javascript"));
// Output: "Hello World From Javascript"


// User Input + Predefined Function Example:
function greetUser() {
    const name = prompt("What is your name?");
    alert(`Hello, ${name}!`);
}

greetUser();


function temperatureFeedback(temperature) {
    switch (true) {
        case temperature < 0:
            console.log("It's freezing! Stay indoors.");
            break;
        case temperature >= 0 && temperature <= 15:
            console.log("It's cold. Wear a jacket.");
            break;
        case temperature > 15 && temperature <= 30:
            console.log("The weather is pleasant.");
            break;
        case temperature > 30:
            console.log("It's hot! Stay hydrated.");
            break;
        default:
            console.log("Invalid temperature.");
    }
}

temperatureFeedback(-5);  // Output: "It's freezing! Stay indoors."
temperatureFeedback(10);  // Output: "It's cold. Wear a jacket."
temperatureFeedback(25);  // Output: "The weather is pleasant."
temperatureFeedback(35);  // Output: "It's hot! Stay hydrated."