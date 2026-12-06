let temperature = 15

if(temperature >= 15){
    console.log("It's nice weather. Go for a walk");
}else{
    console.log("Weather is not great. Do some indoor games");
}

// if-else-if structure

if(temperature >= 15)
    {
    console.log("It's nice weather. Go for a walk");
    }
    else if(temperature >=0)
    {
    console.log("Weather is not great. Do some indoor games");
    }
    else
    {
    console.log("Work from home");
    }




// nested if

if (temperature > 30){
    console.log("It's a heat warning. use sunscreen and don't forget to take umbrella");
}else{
    if(temperature >10){
        console.log("May be it's spring or it can be rainy. Take the umbrella");
    }else{
        console.log("It's chill weather warning. Watch for slippery road");
    }
}
// comparison operators < <= > >= == ===
// == equals not strict
let traffic_light = "Green"
if(traffic_light == "Red"){
    console.log("Stop")
}else if(traffic_light == "Yellow"){
    console.log("slow down");
}else if(traffic_light == "Green"){
    console.log("go");
}else{
    console.log("Signal not working. use it as all way stop");
}


