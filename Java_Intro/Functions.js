//WHat is Hoisting ?
//var is hoisted 
// let and const is not hoisted 
//function expression 
//Ananymous function
//Arrow Function 
//Spread and rest in js 
//global scope , function scope , block scope 
//Closure and lexical scope 


// function  sum(a,b){
//     console.log( a+b);

// }
// sum(1,4);

// console.log(a);

//named function 
// function hello(){
//     console.log("I am Function ")
// }
// hello();

// ananymous Function using varible call 
// var a = function (){
//     console.log("I am unnamed function called using variable ")
// }
// a();

// called using other function (Callback function )
// setTimeout(function(){
//     console.log("I am calling function using other function")
// },3000)

//calling unamed function immediately after 
// (function (){
//     console.log("Function called immediately ")
// })();



//Arrow Functions 
// var add = (a,b,c ) => {
//     console.log(a+b+c);
// }
// add(2,55,7,)


// var obj = {
//     name : "JATIN",
//     greet : function(){
//         console.log(this.name );
//     }
// }
// // console.log(obj.name);
// obj.greet();


// let obj1 = {
//     name : "Jatin",
//     greet :  ()=>{
//         console.log(this.name)
//     }
// }
// obj1.greet();

// let roll = {
//     name : " jatin ",
//     id : "1",
//     number : function() {
//         console.log(this.id);
//     }
// }
// roll.number();


  //CLOSURES
//   function init() {
//   var name = "Mozilla"; // name is a local variable created by init
//   function displayName() {
//     // displayName() is the inner function, that forms a closure
//     console.log(name); // use variable declared in the parent function
//   }
//  name ="jatin" // name stores references that is why override 
//   displayName();
// }
// init();



//LEXICAL SCOPE 

// function outerFunction() {
//   const outerVariable = 'I am in the outer scope';

//   function innerFunction() {
//     // innerFunction can access outerVariable because of lexical scoping
//     console.log(outerVariable);
//   }

//   innerFunction();
// }

// outerFunction(); // Output: I am in the outer scope
// // console.log(outerVariable); // ReferenceError: outerVariable is not defined (cannot access inner scope from outer/global scope)
