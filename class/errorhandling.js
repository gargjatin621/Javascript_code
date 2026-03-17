//ERROR HANDLING 
//try 
//catch
//finally 
//custom error

//errors 
//range error 
//syntax error 
//runtime error


const { futimesSync, chownSync, access } = require("node:fs")
const { compose } = require("node:stream")

// error contains three things 
// name 
// message 
// stack

// try{
    //code that may cause error
// }catch(error){
    //code to handle error 
// }finally {
    // code that always run 
// }

// try{
//     console.log(a);
// }catch(error){
//     console.log("ERROR OCCURED ");
//     console.log(error.name);
//     console.log(error.message);
//     console.log(error.stack);

// }

//try catch

// console.log("CODE STARTED ")

// try{
//     console.log("We are inside try ");
//     console.log("try to print " + a );
//     console.log("This line will not execute ");
// }
// catch(error){
//     console.log("Error caught successfully ");
//     console.log("Error name " , error.name);
//     console.log("Error message " , error.message);
//     console.log("Error Stack " , error.stack);

// }
//     console.log("We are outside try and catch " );


//e instance of 

// try{
//     console.log("We are inside try ");
//     console.log("try to print " + a );
//     console.log("This line will not execute ");
// }
// catch(error){
//     if(error instanceof ReferenceError){

//     console.log("Error caught successfully ");
//     console.log("Error name " , error.name);
//     console.log("Error message " , error.message);
//     // console.log("Error Stack " , error.stack);
//     }
// }
//     console.log("We are outside try and catch " );


// try catch finally 

// function testfinally(){
//     try{
//         console.log("Inside try");
//         return "Returning from try ";
//     }catch(error){
//         console.log("inside catch");
//     }finally{
//         return "inside finally" ;
//     }
// }

// let result = testfinally();
// console.log("functioned returned " , result);


//custom error 
// function checkage(age){
//     if(age<18){
//         throw new Error("Age must be 18 and above ");
//     }return "accessgranted ";
// }
// try{
//     let result = checkage(12);
//     console.log(result);
// }catch(err){
//     console.log(err);
// }


//custom class error 

// class validationerror extends Error{
//     constructor(message){
//         super(message);
        // this.name = "Validation Error ";
//     }
// }

// function emailvarification(email){
//     if(!email.includes("@")){
//         throw new validationerror("Enter the valid email format")
//     }
//     return "valid email  ";
    
// }
// try{
//     console.log(" the correct email is " + emailvarification(jatin.com))
// }
// catch(error){
//     if(error instanceof validationerror){
//     console.log("validation : ", error);
//     console.log(error.name);
//     console.log(error.message);
//     }
//     else{
//         console.log("unknown error : "  ,error.message );
//     }

// }



// //
// class uname extends Error{
//     constructor(message){
//         super(message);
//         this.name = "username error";
//     }
// }
// class pass extends Error{
//     constructor(message){
//         super(message);
//         this.name = "Password error";
//     }
// }
// function check(username , Password){
//     if(username != "david" ){
//         throw new uname("Enter the correct username");
//     }if(Password != "test123"){
//         throw new pass("Enter the correct password ")
//     } 
//     return "correct user name and password";
// }
// try{
//     console.log("enter the username and password " , check("avid","te123"))
// }
// catch(error){
//     if(error instanceof uname){
//         console.log("username error1 : " , error.message)
//     }else if(error instanceof pass){
//         console.log("username error2 : " , error.message)
//     }
//     else{
//         console.log("unknown error : " , error.message);
//     }
// }

//user withdraw amount and if balanace is less 500 through custom error "please maintain minimum balance in aaccount "
//in deposit if user is adding 00 error message "please enter valid amount  "

// class BankAccount {
//   constructor(balance) {
//     this.balance = balance;
//   }

//   // Withdraw function
//   withdraw(amount) {
//     try {
//       if (this.balance - amount < 500) {
//         throw new Error("Please maintain minimum balance in account");
//       }

//       this.balance -= amount;
//       console.log("Withdraw successful");
//       console.log("Remaining Balance:", this.balance);
//     } catch (error) {
//       console.log(error.message);
//     }
//   }

//   // Deposit function
//   deposit(amount) {
//     try {
//       if (amount <= 0) {
//         throw new Error("Please enter valid amount");
//       }

//       this.balance += amount;
//       console.log("Deposit successful");
//       console.log("Updated Balance:", this.balance);
//     } catch (error) {
//       console.log(error.message);
//     }
//   }
// }

// // Example
// let user = new BankAccount(2000);

// user.withdraw(1700); // Error: Please maintain minimum balance in account
// user.deposit(0);     // Error: Please enter valid amount
// user.deposit(500);   // Deposit successful

//debugger 
//breakpoints in details 
//custom classes 


