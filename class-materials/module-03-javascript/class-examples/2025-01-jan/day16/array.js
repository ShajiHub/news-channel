// let fruit1 = "apple";
// let anothr_fruit = "banana";
// let third_fruit = "kiwi";
// camel case myVariableName - variables,function names objects
// pascal case MyVariableName - class names
// snake case my_variable_name  variables
// upper snake case MY_VARIABLE_NAME constant
//kebab case rrain case my-variable-name

// arrays index start with 0
let fruits = ["apple","banana","kiwi"];
console.log(fruits);
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits.length);
fruits.push("orange");//add in the end
console.log(fruits.length);
console.log(fruits);
fruits.pop("orange");//delete in the end
console.log(fruits.length);
console.log(fruits);

fruits.unshift("orange");//add in the beginning
console.log(fruits.length);
console.log(fruits);

fruits.shift("orange");//remove in the beginning
console.log(fruits.length);
console.log(fruits);