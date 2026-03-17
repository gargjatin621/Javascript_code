//1. Program to declare and print a variable using var 
 var a = 10;
 console.log(10);


 //2. Program to declare and print a variable using let 
 let b = 20;
 console.log(b);

 //3. Program to declare and print a variable using const 
 const c = 30;
 console.log(c);

 //4.Program to reassign a value to let variable 
 let d = 30;
 d = 40; 
 console.log(d);

//  5. Program to show redeclaration behavior of var 
var e = 10 ; 
var e = 50;
console.log(e);

// 6. Program to demonstrate block scope using let 

function block(){
    if(true){
        let f =13 ;
        console.log(f);
    }
    //console.log(f); // BLOCK SCOPE 
}
 block();
//console.log(f);

// 7 . Program to demonstrate function scope using var  

function func(){
    var g = 11;
    console.log(g);

}
 func();
//console.log(g); //FUNCTION SCOPE 


//8.   Program to store and print multiple varibles in one output 
// Storing multiple variables
let name = "Jatin";
let age = 22;
let course = "JavaScript";
let city = "Panchkula ";

// Printing all variables in one output
console.log("Name: " + name + ", Age: " + age + ", Course: " + course + ", City: " + city);

//9. Program to swap values of two variables 
let h = 10 ;
let j = 20 ;
let temp = h ;
h = j ;
j = temp ;
console.log("After swap : ") 
console.log("h : " + h) ;
console.log("j : " + j ); 

//10 . Program to declare a varible without assigning value 

let k;

console.log("Value of k:", k);
