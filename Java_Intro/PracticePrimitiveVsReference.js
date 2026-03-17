//1. Program to show value copy behaviour of primitive data type 
// Primitive data type example
let a = 10;
let b = a;   // Value of 'a' copied to 'b'

// Changing value of b
b = 20;

console.log("Value of a:", a);
console.log("Value of b:", b);

//2. Program to show reference copy behaviour of 0bject 
// Creating an object
let obj = {
    name: "Jatin",
    age: 22
};

// Reference copy
let obj2 = obj;

// Modifying obj2
obj2.age = 25;

// Printing both objects
console.log("obj1:", obj);
console.log("obj2:", obj2);

//3. Program to compare two primitive values 
let x = 50;
let y = 50;

console.log("x == y:", x == y);     // compares values
console.log("x === y:", x === y);   // compares value and datatype

//4. Program to compare two object with same data 
// Creating two objects with same data
let obj1 = {
    name: "Jatin",
    age: 22
};

let obj3 = {
    name: "Jatin",
    age: 22
};

// Comparing objects
if (obj1 === obj3) {
    console.log("Objects are equal");
} else {
    console.log("Objects are NOT equal");
}