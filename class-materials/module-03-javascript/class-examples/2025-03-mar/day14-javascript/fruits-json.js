// let fruits = ["apple","banana", "kiwi"];
const fruitInfo = {
    "fruits" : [
        {
            "name" : "Apple",
            "color" : "red",
            "price" : 20,
            "is_citrus" : false
        },
        {
            "name" : "Orange",
            "color" : "orange",
            "price" : 50,
            "is_citrus" : true
        }
    ]
}

const apple = fruitInfo.fruits[0];
console.log(apple);
console.log(apple["name"]);