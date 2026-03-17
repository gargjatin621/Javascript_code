//1. Program to convert string into a number
let a = "10";
console.log(Number(a));
console.log("Type:", typeof(Number(a)));

//2. Program to check type before and after conversion 
a = "10";
console.log(Number(a));
console.log("Type:", typeof(a));
console.log("Type:", typeof(Number(a)));


//3. Program to convert a number into String
let b = 20;
console.log(b );
console.log("Type : " + typeof(String(b)));

//4. Program to demonstrate implicit type conversion 
let result1 = "5" + 2;   // Number converted to string
let result2 = "5" - 2;   // String converted to number
let result3 = true + 1;  // Boolean converted to number

console.log(" '5' + 2 =", result1, "Type:", typeof result1);
console.log(" '5' - 2 =", result2, "Type:", typeof result2);
console.log(" true + 1 =", result3, "Type:", typeof result3);


//5. Program to demonstrate explicit type conversion 
let str = "123";
let num = Number(str);   // Convert string to number
let boolValue = Boolean(1);  // Convert number to boolean
let numToStr = String(456);  // Convert number to string

console.log("String to Number:", num, "Type:", typeof num);
console.log("Number to Boolean:", boolValue, "Type:", typeof boolValue);
console.log("Number to String:", numToStr, "Type:", typeof numToStr);