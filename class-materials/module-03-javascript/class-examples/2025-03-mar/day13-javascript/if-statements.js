// conditional statements
// if loop

//simple if
let temperature = 20;

// if (temperature >= 10){
//     console.log("Great waether. Go for a walk!");
// }

if (temperature >= 10){
    console.log("Great weather. Go for a walk!");
}else{
    console.log("Weather is not great. Stay indoors!");
}


// if-else-if structure
if (temperature >= 15){
    console.log("Great waether. Go for a walk!");
}else if(temperature >=0){
    console.log("Weather is not great. play indoor games!");
}else{
    console.log("Work from home");
}

// nested if
if(temperature > 30){
    console.log("It's a heat warning. don't forget to take umbrella ans sunscreen lotion");
}else{
    if(temperature > 10){
        console.log("May be it's spring or it can be rainy. Take the umbrella with you")
    }else{
        console.log("It's chill weather warning. Watch for slippery roads")
    }
}

// comparison operators
// == <= >= === < > <>
// == equals not strict - perform type coercion/conversion
// === strictly equals 

let a = 5;
let A = 5;
let b = "5";
// if(a==b){// convert the values to the same type before comparison
//     console.log("both are equal")
// }

if(a===b){// checks both value and type. does not perform type coercion/conversion.
    console.log("both are equal");
}else{
    console.log("Both are not equal"); // strictly equals will check aalong with data type
}

// traffic light

let traffic_light = "Green";
if(traffic_light.toLowerCase() == "red"){
    console.log("Stop");
}else if(traffic_light.toLowerCase() == "yellow"){
    console.log("slow down");
}else if(traffic_light.toLowerCase() == "green"){
    console.log("go");
}else{
    console.log("Signal not working. use it as all way stop");
}