// iteration
// intitialize, condition, incrementor
let i = 1;

while(i<5){//1 2 3 4 5
    console.log(i);//1 2 3 4
    i++;//2 3 4 5
}
// i++ means i = i + 1;
console.log("From for loop");

for(let i=1; i<=5; i++){// i=1 2 3 4 5 6

    console.log(i); // 1 2 3 4 5
}
console.log("Reverse order");
for(let i=5; i>1; i--){// i=5 4 3 2 1

    console.log(i); // 5 4 3 2 1
}

let fname = "John";
// strings can be handled as arrays in javascript
console.log(fname[0]);

fruits = ["apple","cherry","banana"];
// array index will always start with 0
console.log(fruits[0]);
// push will add in the end
fruits.push("berry");
console.log(fruits);
fruits[1] = "pears";
console.log(fruits);

// remove last item
fruits.pop();
console.log(fruits);
// remove first item
fruits.shift();
console.log(fruits);
