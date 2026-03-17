//1. Program to calculate SI 
 const prompt = require('prompt-sync')();
// let p = Number(prompt("Enter the amount "));
// let r = Number(prompt("Enter the rate"));
// let t = Number(prompt("Enter the time"));
// let si = (p*r*t)/100;
// console.log("SI :- " +si);

//2. Program to cal area and parameter of circle 
// let rad = prompt("Enter the radius ");
// let area  = (3.14)*rad*rad;
// let para = 2*3.14*rad ; 
// console.log("Area :- " + area);
// console.log("Parameter :- " + para );


//3. Program to convert celsius to Fahrenheit
// let celsius = prompt("Enter temperature in Celsius:");
// celsius = Number(celsius);
// let fahrenheit = (celsius * 9/5) + 32;
// console.log("Temperature in Fahrenheit:", fahrenheit);

//4. Program to chcek if a year is leap year 
// Take input from user
// let year = Number(prompt("Enter a year:"));
// if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
//     console.log(year + " is a Leap Year");
// } else {
//     console.log(year + " is NOT a Leap Year");
// }

//5. To check number is positive , negative or zero 
// let num  = Number(prompt("Enter the Number :- "))
// if(num > 0){
//     console.log("NUMBER IS POSITIVE ");
// }else if(num < 0 ){
//     console.log("NUMBER IS NEGATIVE ");
// }else{
//     console.log("NUMBER IS ZERO ");
// }

//6. Program to find largest of tree number 
// Take input from user
// let a = Number(prompt("Enter first number:"));
// let b = Number(prompt("Enter second number:"));
// let c = Number(prompt("Enter third number:"));

// // Find largest number
// let largest;

// if (a >= b && a >= c) {
//     largest = a;
// } else if (b >= a && b >= c) {
//     largest = b;
// } else {
//     largest = c;
// }

// console.log("Largest number is:", largest);

//7. To cal total marks and percentage 
// let a = Number(prompt("Enter the marks in hindi "));
// let b = Number(prompt("Enter the marks in English"));
// let c = Number(prompt("Enter the marks in Maths "));
// let d = Number(prompt("Enter the marks in Science "));
// let total = (a+b+c+d);
// let percent = total/4 ;
// console.log("Total marks is :- " + total );
// console.log("Percentage is " + percent + " %");

//8. To Check whether student is passed or fail 
// let marks = Number(prompt("Enter student marks:"));

// if (marks >= 33) {
//     console.log("Student is Passed");
// } else {
//     console.log("Student is Failed");
// }

//9. Program to find gross salary 
// (Assumption: HRA = 20% of basic salary, DA = 50% of basic salary)
// let basic = Number(prompt("Enter Basic Salary:"));
// let hra = basic * 0.20;
// let da = basic * 0.50;

// let grossSalary = basic + hra + da;

// console.log("Basic Salary:", basic);
// console.log("HRA:", hra);
// console.log("DA:", da);
// console.log("Gross Salary:", grossSalary);

//10. Program to check number is odd or even 
// let num = Number(prompt("Enter a number:"));
// if (num % 2 === 0) {
//     console.log("Number is Even");
// } else {
//     console.log("Number is Odd");
// }

//11. Program to compare == or ===

// let a = 10;
// let b = "10";

// // Using ==
// if (a == b) {
//     console.log("a == b is TRUE (values are equal)");
// } else {
//     console.log("a == b is FALSE");
// }

// if (a === b) {
//     console.log("a === b is TRUE");
// } else {
//     console.log("a === b is FALSE (datatype or value not equal)");
// }

//12 Program to demonstrate pre increment and post increment operator 
// // Initial value
// let x = 5;
// // Pre-increment
// console.log("Pre-increment (++x):", ++x);  // increment first, then print
// // Post-increment
// console.log("Post-increment (x++):", x++); // print first, then increment
// // Final value
// console.log("Final value of x:", x);


//13 . Program to demonstrate pre decrement and post decrement operator
// Initial value
// let x = 5;
// // Pre-decrement
// console.log("Pre-decrement (--x):", --x);  // decreases first, then prints
// // Post-decrement
// console.log("Post-decrement (x--):", x--); // prints first, then decreases
// // Final value
// console.log("Final value of x:", x);


//14. Program to verify login condition using logical AND and OR operatot 
// Stored login credentials
// let correctUser = "admin";
// let correctPass = "1234";

// // Take input from user
// let username = prompt("Enter Username:");
// let password = prompt("Enter Password:");

// // Login verification using AND (&&)
// if (username === correctUser && password === correctPass) {
//     console.log("Login Successful");
// } else {
//     console.log("Login Failed");
// }

//15 . Program to check number lies in given range 
// // Take inputs from user
// let num = Number(prompt("Enter a number:"));
// let min = Number(prompt("Enter minimum value of range:"));
// let max = Number(prompt("Enter maximum value of range:"));

// // Check range
// if (num >= min && num <= max) {
//     console.log("Number lies within the range");
// } else {
//     console.log("Number does NOT lie within the range");
// }