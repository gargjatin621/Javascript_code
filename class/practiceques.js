const { error } = require("node:console");
const { findPackageJSON } = require("node:module");
const { message } = require("prompt");

//1. Create a division calculator that handles arithmatic Exception for divisuion by zero 
// function division(a,b){
//     try{
//     if(b==0){
//         throw new Error(console.log("Division by Zero is not possible "));
//     }
//     console.log("result after division is " , (a/b));
// }catch(error){
//     console.log(error.message);
//     console.log(error);
// }finally{
//     console.log("division is completed ");
// }
// }
// division(10,2);
// division(10,0);


//2. catch array elements safely and catch Indexoutofboundexception ;

// function func(a,b){
//     try{
//         if(b<0 || b>a.length){
//             throw new Error("IndexOutOfBoundIndex error occured ");
//         }else{
//             console.log(a[b]);
//         }
//     }catch(error){
//         console.log(error.message);
//         console.log(error);
//     }

// }

// let a=[1,2,3,4,5,6];
// func(a,9);


//3. Convert a string into int and handle numberformatexception
// function conversion(a){
//       try {
//     let num = Number(a);
//     if (isNaN(num)) {
//       throw new Error("NumberFormatException: Invalid number format");
//     }
//     console.log("Converted Integer:", num);
//   } catch(error){
//         console.log(error.message);
//         console.log(error);
//     }
// }

// let a = "jatin";
// conversion(a);


//4. create a custom invalidageexception and throw it from a person class constructor if age<18 ;
// class invalidageexception extends Error {
//     constructor (message){
//         super(message);
//     }
// }

// class person{
//     constructor(name,age){
//         if(age <= 18){
//             throw new invalidageexception("Enter the age above 18")
//         }else{
//             this.name = name;
//             this.age = age;
//         }
//     }
// }
// try{
//     let p1 = new person("jatin",16)
//     console.log(p1);
// }catch(error){
//     console.log(error.message);
//     console.log(error);

// }


//5.create a student marks and grade system that throw InvalidMarksException if marks<0 or >100 and display grade otherwise 
// class InvalidMarksException extends Error{
//     constructor(message){
//         super(message);
//     }
// }
// function garding(a){
//     try{
//         if(a<0 || a>100){
//             throw new InvalidMarksException("Enter the correct marks ")
//         }else{
//             if(a>90){console.log("A")}
//             else if (a>80 && a<90){console.log("B")}
//             else{console.log("C")};

//         }
//     }
//     catch(error){
//         console.log(error);
//         console.log(error.message);
//     }

// }

// let a = 50;
// garding(a);


//6. create a bank withdrawl system that throw error on InsufficientBalanceException if withdrawl> balance;

// class InsufficientBalanceException extends Error{
//     constructor(message){
//         super(message);
//     }
// }
// function balacecheck(a,b){
// try{
//     if(a>b){
//         throw new InsufficientBalanceException("Enter the valid withdrawl amount ");
//     }else{
//         b = b-a ;
//         console.log("after withdrawl balance is :- " , b);
//     }
// }catch(error){
//     // console.log(error);
//     console.log(error.message);
// }


// }



// let withd = 500;
// let balance  = 2000;
// balacecheck(withd,balance)


//7. // Custom Error Class
// class EnrollmentError extends Error {
//     constructor(message) {
//         super(message);
//         this.name = "EnrollmentError";
//     }
// }

// // Course Constructor
// function Course(courseName, capacity) {
//     this.courseName = courseName;
//     this.capacity = capacity;
//     this.students = [];
// }

// // Enroll Method
// Course.prototype.enroll = function(studentName) {

//     // Check if student already enrolled
//     if (this.students.includes(studentName)) {
//         throw new EnrollmentError("Student is already enrolled in the course");
//     }

//     // Check if course is full
//     if (this.students.length >= this.capacity) {
//         throw new EnrollmentError("Course is full");
//     }

//     this.students.push(studentName);
//     console.log(studentName + " enrolled in " + this.courseName);
// };

// // Display Students
// Course.prototype.displayStudents = function() {
//     console.log("Students in", this.courseName, ":", this.students);
// };


// // Create Course
// let course1 = new Course("JavaScript", 2);


// // Enrollment Operations
// try {
//     course1.enroll("Jatin");
//     course1.enroll("Rahul");
//     course1.enroll("Jatin");   // already enrolled error
// } catch (error) {
//     console.log(error.name + ": " + error.message);
// }

// try {
//     course1.enroll("Aman");    // course full error
// } catch (error) {
//     console.log(error.name + ": " + error.message);
// }


// // Display Final Students
// course1.displayStudents();



//-----------------------------
//CLASSES AND OBJECT PRACTICE QUESTIONS 

//1. create a bankaccount with deposit() and withdraw() and displaybalance();
//use multiple object for for different account 

// class bankaccount {
//     balance = 10000;
//     deposit(a){
//         this.balance = this.balance + a;
//         console.log(this.balance);
//     }
//     withdraw(a){
//         if(a > this.balance){
//             console.log("bank balance is insufficient");
//         }else{
//             this.balance = this.balance - a
//             console.log(this.balance);
//         }
//     }
//     displaybalance(){
//         console.log(this.balance);
//     }
// }
// let b1 = new bankaccount();
// b1.deposit(1000);
// b1.withdraw(2000);
// b1.displaybalance();




//2. create a book class with title , author , and isbn and a library class to add / remove book and display catalog.

class book{
    title;
    author;
    isbn;
    
    constructor(title,author,isbn){
        this.author = author;
        this.title =  title;
        this.isbn = isbn ; 
    }
}
class library extends book{
    //  a = [];
    abook;
    constructor(title , author,isbn ,abook){
        super(title,author,isbn);
        this.abook = abook ;
    }
    check(){
for(let i=0;i<arguments.length;i++){
    if(a[i]===)
}
}


}