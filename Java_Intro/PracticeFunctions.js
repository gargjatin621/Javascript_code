const prompt = require('prompt-sync')();

//1. Odd and even number 
// let num = Number(prompt("Enter the nunmber "));
// function oddeven(num){
//     if(num%2==0){
//         console.log("Number is even ")
//     }
//     else{
//         console.log("Number is odd")
//     }
// }
// oddeven(num);


//2. Square of a number 
// let num = Number(prompt("Enter the nunmber "));
// function sqaure(num) {
//     console.log( num*num);
// }

// sqaure(num);


//3.larger number
// let num1 = Number(prompt("Enter the 1st nunmber "));
// let num2 = Number(prompt("Enter the 2nd nunmber "));

// function larger(num1,num2){
//     console.log("The larger number is " + Math.max(num1,num2))
// }

// larger(num1,num2);


//4.reverse of string 
// let name  = prompt("Enter your name : ")
// let rev = "";
// function reve(name){
// for(let i=name.length-1;i>=0;i--){
//  rev = rev + name[i];
// }
// console.log(rev);
// }

// reve(name);


//5.Factorial of number ;
// let num = Number(prompt("Enter the nunmber "));
// function factorial(num) {
//     let fact = 1;

//     for (let i = 1; i <= num; i++) {
//         fact = fact * i;
//     }

//     return fact;
// }
// factorial(num)

//6. prime number 
// let num = Number(prompt("Enter the nunmber "));

// function prime(num){
 
//     for(let i =3 ;i<=num;i++){
//         if(num%i==0 ){
//             console.log("Number is Not prime");
//             break ;
//         }
//         else{
//             console.log("Number is Prime ");
//             break;

//         }
//     }

// }

// prime(num);

//7.add using func expression
//  let num1 = Number(prompt("Enter the 1st nunmber "));
//  let num2 = Number(prompt("Enter the 2nd nunmber "));


// let add = (num1,num2)=>{
//     console.log( num1+num2)
// }
// add(num1,num2)


//8. cube of number using arrow func 
// let num = Number(prompt("Enter the nunmber "));

// let cub = (num)=>{
//     console.log(num**3);
// }
// cub(num);


//9. arrow function to return obj
// let details = ()=>{
//     var student = {
//         name : "Jatin",
//         id : 12,
//         mobile : 123,
//     }
//     console.log(student);
// }
// details();



//10. This between regular and arrow function 
//regular func

// var student = {
//         name : "Jatin",
//         id : 12,
//         mobile : 123,
//         details : function (){
//             console.log(this.name)
//         }
// }
// student.details();

//arrow fun
// var student = {
//         name : "Jatin",
//         id : 12,
//         mobile : 123,
//         details : ()=>{
//             console.log(this.name)
//         }
// }
// student.details();



//11.si using default rate value 
//  let p = Number(prompt("Enter the Amount "));
//   let t = Number(prompt("Enter the time "));

//   function simple(p,t,r=3){
//     console.log((p*r*t)/100);
//   }

//   simple(p,t);

//12.add any number of args
//  let a = prompt("Enter the nunmber ");
//  let num = a.split(" ").map(Number);
//  console.log(num);
//  function ad(...num){
//      let sum =0 ;
//     for(let x of num){

//         sum = sum + x;
//     }
//     return sum;
//  }
// console.log( ad(...num));

//13. Pass an array of values into a func using spread operator 
// let a = [1,2,3,4,5,6]

// function showarr(...a){
//    for(let i=0;i<6;i++){
//     console.log(a[i]);
//    }
// }
// showarr(...a)



//14. write a function that prints a student name and unlimited marks using spread opeartor 
// let name = (prompt("Enter your name "));
// let a = (prompt("Enter the number "));
// let mar = a.split("").map(Number);

// function stud(name , ...a){
//     console.log(" The name of student is " + name );
//     console.log(" The marks are " + a )
// }

// stud(name , ...a);

//15. create a fun that accept another func as an arg and execute it 

// Function that accepts another function
// function executeFunction(greet) {
//     console.log("Executing the passed function...");
//     greet();   // calling the function
// }

// // Another function to pass
// function greet() {
//     console.log("Hello Student!");
// }

// // Passing function as argument
// executeFunction(greet);

//16. write a func operate(a,b,operation ) that perform calculation based on callback
// Main function
// function operate(a, b, operation) {
//     return operation(a, b);   // calling callback
// }

// // Callback functions
// function add(x, y) {
//     return x + y;
// }

// function multiply(x, y) {
//     return x * y;
// }

// // Function calls
// console.log("Addition:", operate(5, 3, add));
// console.log("Multiplication:", operate(5, 3, multiply));



//20. 

// let outFunc=( c=0)=>{
//     let inFunc=()=>
//     {
       
//         console.log(`Function called=${++c} times`);
//     }
//     inFunc();
//     inFunc();
// }
// outFunc();
// outFunc();

