//1.Leap Year question 
 const prompt = require('prompt-sync')();
// let year = Number(prompt("Enter the Year "))

// if(year % 4 === 0 && year % 100 != 0) || (year % 400 === 0){
//     console.log("This is Leap Year")
// }else{
//     console.log("This is not Leap Year")
// }


//2. Enter marks of student an print A,B,C,F
// let marks = Number(prompt("Enter the marks of student "))

// if (marks > 90){
//     console.log("Your Grade is A ");
// }
// else if (marks > 80 && marks <= 90){
//     console.log("Your Grade is B ");
// }
// else if (marks > 70 && marks <= 80){
//     console.log("Your Grade is C ");
// }
// else{
//     console.log("Your Grade is F")
// }


//3. Take number between 10 and 50  and check if it is even
// let num = Number(prompt("Enter the number between 10 and 50 "))

// if (num >10 && num < 50 ){
//     console.log("It lies between 10 and 50 ");
//     if(num % 2 === 0 ){
//         console.log(" It is an Even number ");
//     }
// }else{
//     console.log("Number is out of range ")
// }


//4.Take username and password and compare with predefined credentials

// const user  = String(prompt("Enter your username "));
// const pass = Number(prompt("Enter the password "));

// const admin = "username"
// const password = "123"

// if ((user == admin ) && ( pass == password)){
//     console.log("user login successful ")
// }
// else{
//     console.log("Enter correct Username and password ")
// }


//5. take 3 number and print the largest 
// let num1 = Number(prompt("Enter the first number "));
// let num2 = Number(prompt("Enter the Second number "));
// let num3 = Number(prompt("Enter the Third number "));

// if(num1 >= num2 && num1 > num3){
//     console.log(num1 + " is the largest nunber ")
// }else if(num2> num1 && num2 >=num3)
//  {
// console.log(num2 + " is the largest nunber ");
// }else{
//     console.log(num3 + " is the largest nunber ");
// }


//6. enter a char and check if it is vowel or consonent 
// let char = prompt("Enter the Character ").toLowerCase();
// if(char == "a" || char == "e" || char == "i" || char == "o" || char == "u"){
//     console.log(char + " is a vowel")
// } else{
//     console.log(char + " is a Consonent");
// }


//7. To check positive , negative or zero 
//  let num = Number(prompt("Enter the number "));
//  if(num > 0){
//     console.log(num + " is Positive ")
//  }else if ( num < 0 ){
//     console.log(num + " is Negative ")
//  }else{
//     console.log(num + " is Zero ")
//  }


//8. Input 2 number and operator
// let num1 = Number(prompt("Enter the first number "));
// let num2 = Number(prompt("Enter the Second number "));
// let op = prompt("Enter the Operator ")

// if (op == "+" ){
//     console.log(num1+num2);
// }else if (op == "-" ){
//     console.log(num1-num2);
// }else if (op == "*" ){
//     console.log(num1*num2);
// }else{
//     console.log(num1/num2);
// }


//9. week days 
// let days = Number(prompt("Enter Days number between 1 and 7 "));
//  switch(days){
//     case 1: 
//     console.log("Day is Monday");
//     break;
//     case 2: 
//     console.log("Day is Tuesday");
//     break;
//     case 3: 
//     console.log("Day is Wednesday");
//     break;
//     case 4: 
//     console.log("Day is Thursday");
//     break;
//     case 5: 
//     console.log("Day is Friday");
//     break;
//     case 6: 
//     console.log("Day is Saturday");
//     break;
//     case 7: 
//     console.log("Day is Sunday");
//     break;
//  }


//10. enter total bill and apply discount 
// let amount  = Number(prompt("Enter the total amount "));
// let disc  ;
// if (amount>1000){
//     disc = Number(prompt("Enter the discount "));
//     console.log("Final amount is " + (amount - ((disc*amount)/100)));
// }
// else {
//     console.log("final amount is " + amount) ; 
// }




// let arr = [ 1,2,3,4,5,6];
// for(let x of arr )// for of 
// {
//     console.log(x);
// }

// const student = {
//      name : "jatin",
//      age : 22
// }
// for (let x in student){
//     console.log(x);
// }

// const student = {
//      name : "jatin",
//      age : 22
// }
// for (let x of  Object.values(student)){
//     console.log(x);
// }

// const student = {
//      name : "jatin",
//      age : 22
// }
// for (let x of  Object.entries(student)){
//     console.log(x);
// }


//LOOPS 

//1. print even number between 1 and 50 
// for(let i = 1; i<50; i++){
//     if(i%2==0){
//         console.log("Even numbers are " + i);
//     }
// }


//2. SUM of natural numbers 
// let num = Number(prompt("Enter the number "));
// let sum = 0 ;

// for (let i=0;i<=num;i++){
//     sum = sum + i ;
// }
// console.log(sum);


//3. Factorial number 
// let num = Number(prompt("Enter the number "));
// let fact = 1;
//  for (let i=1; i<= num ; i++ ){
//     fact = fact * i ;
//  }
//  console.log(fact);


//4. Fibonacci Series 
// let num = Number(prompt("Enter the number "));
// let num1 = 0;
// let num2 = 1;
// console.log(num1);
// console.log(num2); 
// let fact ;
// for (let i=2 ; i<num ; i++){
// console.log((fact= num1+num2));
// num1 = num2 ;
// num2 = fact ;

// }


//5. reverse a number 
// let num = Number(prompt("Enter the number "));
// let rev = 0;
// while (num>0){
//  let rem = num % 10;
//  rev = 10*rev + rem;
//  num = Math.floor(num/10);
// }
// console.log(rev)

//6.









