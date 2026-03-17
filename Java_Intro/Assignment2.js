//Assignment - 2 
const prompt = require('prompt-sync')();

// 1. Declare variables using different keywords and display their values and types.
// // Declaring variables using var
// var name = "Jatin";
// var age = 22;

// // Declaring variables using let
// let isStudent = true;
// let marks = 85.5;

// // Declaring variables using const
// const country = "India";
// const pi = 3.14;

// console.log("Using var:");
// console.log("Name:", name, "  Type:", typeof name);
// console.log("Age:", age, "  Type:", typeof age);

// console.log("\nUsing let:");
// console.log("Is Student:", isStudent, "  Type:", typeof isStudent);
// console.log("Marks:", marks, "  Type:", typeof marks);

// console.log("\nUsing const:");
// console.log("Country:", country, "  Type:", typeof country);
// console.log("Pi:", pi, "  Type:", typeof pi);
//-----------------------

//2. Write a program to swap two numbers with and without using a third variable
// let a = 10 ;
// let b = 20;

// //Swap using third variable 
// let temp ; 
// temp = b;
// b = a;
// a = temp ;
// console.log("A is :" + a) ;
// console.log("B is :" + b); 

// Swap without using third variable 
// a = a+b;
// b = a - b;
// a = a - b ;
// console.log("A is :" + a) ;
// console.log("B is :" + b); 
//-------------------

//3. Accept a number and display whether it is even or odd.
// let num = Number(prompt("Enter the number : "))

// if(num % 2 == 0 ){
//     console.log(num + " Number is Even ")
// }else{
//     console.log(num + " Number is odd")
// }
//---------------------

//4. Compare two values using both loose and strict equality and print the results
// Declare two values
// let value1 = 5;
// let value2 = "5";

// // Loose equality comparison
// console.log("Loose Equality (==):", value1 == value2);

// // Strict equality comparison
// console.log("Strict Equality (===):", value1 === value2);
//------------

//5.Demonstrate implicit type conversion by performing arithmetic between strings and numbers.
// String and Number
// let num1 = "10";
// let num2 = 5;

// // Addition
// let addition = num1 + num2;

// // Subtraction
// let subtraction = num1 - num2;

// // Multiplication
// let multiplication = num1 * num2;

// // Division
// let division = num1 / num2;

// console.log("Value of num1:", num1, "| Type:", typeof num1);
// console.log("Value of num2:", num2, "| Type:", typeof num2);

// console.log("\nAddition (\"10\" + 5):", addition, "| Type:", typeof addition);
// console.log("Subtraction (\"10\" - 5):", subtraction, "| Type:", typeof subtraction);
// console.log("Multiplication (\"10\" * 5):", multiplication, "| Type:", typeof multiplication);
// console.log("Division (\"10\" / 5):", division, "| Type:", typeof division);

//6.Convert a string input into number, boolean, and string types explicitly and print the results
// Take user input (works in browser)
// let input = prompt("Enter a value:");

// // Explicit conversions
// let numberValue = Number(input);
// let booleanValue = Boolean(input);
// let stringValue = String(input);

// // Display results
// console.log("Original Value:", input, "| Type:", typeof input);

// console.log("Converted to Number:", numberValue, "| Type:", typeof numberValue);
// console.log("Converted to Boolean:", booleanValue, "| Type:", typeof booleanValue);
// console.log("Converted to String:", stringValue, "| Type:", typeof stringValue);

//7.Write a program to find the largest among three numbers
// let a = Number(prompt("Enter first number:"));
// let b = Number(prompt("Enter second number:"));
// let c = Number(prompt("Enter third number:"));

// let largest;

// if (a >= b && a >= c) {
//     largest = a;
// } else if (b >= a && b >= c) {
//     largest = b;
// } else {
//     largest = c;
// }

// console.log("Largest number is:", largest);


//8.Evaluate and display the result of a complex expression using arithmetic operators and explain
// the order of execution
// Complex expression
// let result = 10 + 5 * 2 - (8 / 4) + 3 ** 2;
//left to right with brackets will solve first 
// console.log("Result of the expression:", result);

//9. Write a program that shows the difference between pre-increment and post-increment
// Pre-increment example
// let a = 5;
// console.log("Initial value of a:", a);

// console.log("Pre-increment (++a):", ++a); // increments first, then prints
// console.log("Value of a after pre-increment:", a);

// // Post-increment example
// let b = 5;
// console.log("\nInitial value of b:", b);

// console.log("Post-increment (b++):", b++); // prints first, then increments
// console.log("Value of b after post-increment:", b);


//10. Demonstrate assignment operators (+=, -=, *=, /=) with examples.
// let x = 10;

// console.log("Initial value:", x);

// += operator
// x += 5;     // x = x + 5
// console.log("After x += 5:", x);

// -= operator
// x -= 3;     // x = x - 3
// console.log("After x -= 3:", x);

// *= operator
// x *= 2;     // x = x * 2
// console.log("After x *= 2:", x);

// /= operator
// x /= 4;     // x = x / 4
// console.log("After x /= 4:", x);

//11. Write a program that calculates the area of a circle using user input.
// let radius = Number(prompt("Enter the radius of the circle:"));
// const pi = 3.14159;
// let area = pi * radius * radius;

// console.log("Area of the circle is:", area);


//12.Write a program to check whether a number lies within a given range
// let number = Number(prompt("Enter a number:"));
// let lower = Number(prompt("Enter lower limit:"));
// let upper = Number(prompt("Enter upper limit:"));

// if (number >= lower && number <= upper) {
//     console.log("The number lies within the range.");
// } else {
//     console.log("The number does not lie within the range.");
// }


//13. Demonstrate logical operator behavior using different boolean combinations.

// let a = true;
// let b = false;

// console.log("a =", a);
// console.log("b =", b);

// // Logical AND (&&)
// console.log("\nLogical AND (a && b):", a && b);
// console.log("true && true:", true && true);
// console.log("true && false:", true && false);
// console.log("false && false:", false && false);

// // Logical OR (||)
// console.log("\nLogical OR (a || b):", a || b);
// console.log("true || true:", true || true);
// console.log("true || false:", true || false);
// console.log("false || false:", false || false);

// // Logical NOT (!)
// console.log("\nLogical NOT (!a):", !a);
// console.log("!true:", !true);
// console.log("!false:", !false);


//14.Show the result of comparing null, undefined, and 0 using equality operators..

// console.log("null == undefined:", null == undefined);
// console.log("null === undefined:", null === undefined);

// console.log("null == 0:", null == 0);
// console.log("null === 0:", null === 0);

// console.log("undefined == 0:", undefined == 0);
// console.log("undefined === 0:", undefined === 0);

//15. Create a constant object and modify its properties. Observe the behavior.
// Create a constant object
// const student = {
//     name: "Jatin",
//     age: 20,
//     course: "BCA"
// };

// console.log("Original object:", student);

// // Modify properties
// student.age = 21;
// student.course = "MCA";

// console.log("After modifying properties:", student);


//16.Display the result of dividing by zero and explain the output type
// let result1 = 10 / 0;
// let result2 = -10 / 0;
// let result3 = 0 / 0;

// console.log("10 / 0 =", result1, "| Type:", typeof result1);
// console.log("-10 / 0 =", result2, "| Type:", typeof result2);
// console.log("0 / 0 =", result3, "| Type:", typeof result3);

//17.  Show how typeof behaves for various values including arrays and null.
// let num = 11;
// let str = "Hello";
// let bool = true;
// let undef;
// let nul = null;
// let arr = [1, 2, 3];
// let obj = { name: "Jatin" };
// let func = function() {};

// console.log("Number:", typeof num);
// console.log("String:", typeof str);
// console.log("Boolean:", typeof bool);
// console.log("Undefined:", typeof undef);
// console.log("Null:", typeof nul);
// console.log("Array:", typeof arr);
// console.log("Object:", typeof obj);
// console.log("Function:", typeof func);


//18. Write a program that evaluates multiple relational conditions using logical operators.
// 

//19.  Demonstrate the difference between NaN comparisons and check its type.
// let value = NaN;
// console.log("NaN == NaN:", NaN == NaN);
// console.log("NaN === NaN:", NaN === NaN);

// console.log("Type of NaN:", typeof NaN);



//20. Write a program to calculate gross salary using arithmetic and assignment operators.

// let basic = Number(prompt("Enter Basic Salary:"));

// // Calculate HRA and DA using arithmetic operators
// let hra = basic * 0.20;
// let da = basic * 0.10;

// let gross = basic;
// gross += hra;
// gross += da;

// console.log("Basic Salary:", basic);
// console.log("HRA (20%):", hra);
// console.log("DA (10%):", da);
// console.log("Gross Salary:", gross);