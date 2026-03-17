const { chownSync } = require('node:fs');

//ASSIGNMENT - 3
const prompt = require('prompt-sync')();
//1. Write a program that checks whether a number is positive, negative, or zero and prints an
// appropriate message.
// let n = Number(prompt("Enter number:"));
// if (n > 0) console.log("Number is Positive");
// else if (n < 0) console.log("Number is Negative");
// else console.log("Zero");


//2.Accept marks of a student and print the grade based on multiple conditions using nested
// decision logic.
// let marks = Number(prompt("Enter marks:"));
// if (marks >= 50) {
//     if (marks >= 80) console.log("Grade A");
//     else if (marks >= 60) console.log("Grade B");
//     else console.log("Grade C");
// } else console.log("Fail");

//3. Input three numbers and print the second largest among them.
// let a = Number(prompt("Enter first number:"));
// let b = Number(prompt("Enter second number:"));
// let c = Number(prompt("Enter third number:"));
//     if ((a >= b && a <= c) || (a <= b && a >= c)) {
//     console.log("Second largest is : " + a) ;
//     } else if ((b >= a && b <= c) || (b <= a && b >= c)) {
//         console.log("Second largest is : " + b) ;
//     } else {
//         console.log("Second largest is : " + c) ;
//     }


//4. Write a program to display numbers from 1 to 100 that are divisible by both 3 and 5.
// for(let i=1;i<=100;i++){
//     if(i%3==0 && i%5==0) console.log(i);
// }


//5.Input a year and determine whether it is a leap year.
// let year = Number(prompt("Enter year:"));
// if((year%4==0 && year%100!=0) || year%400==0)
//     console.log("Leap Year");
// else console.log("Not Leap Year");


//6. Accept a number and print whether it is prime using iteration and conditional checks
// let num = Number(prompt("Enter number:"));
// let prime = true;
// for(let i=2;i<=Math.sqrt(num);i++){
//     if(num%i==0) prime=false;
// }
// console.log(prime && num>1 ? "Prime":"Not Prime");


//7.  Write a program to print the multiplication table of a given number up to 10 using loops.
// let n = Number(prompt("Enter number:"));
// for(let i=1;i<=10;i++)
//     console.log(`${n} x ${i} = ${n*i}`);


//8. print the sum of all even numbers between 1 and N entered by the user
// let N = Number(prompt("Enter Number :"));
// let sum=0;
// for(let i=2;i<=N;i+=2) sum+=i;
// console.log("Sum:",sum);

//9. Accept a number and print its digits in reverse order using looping control.
// let n = Number(prompt("Enter number:"));
// let rev=0;
// while(n>0){
//     rev=rev*10+n%10;
//     n=Math.floor(n/10);
// }
// console.log("Reverse:",rev);


//10. Display the Fibonacci series up to N terms using loop constructs.
// let n = Number(prompt("Enter terms:"));
// let a=0,b=1;
// for(let i=1;i<=n;i++){
//     console.log(a);
//     [a,b]=[b,a+b];
// }


//11 Write a program that repeatedly asks for input until the user enters a valid number within a
// specified range
// 
// let x;
// do{
//     x=Number(prompt("Enter number between 1-10 : "));
// }while(x<1 || x>10);
// console.log("Valid:",x);


//12. Create a menu-driven calculator that performs operations based on user choice using selection
// statements.
// let a=Number(prompt("A:"));
// let b=Number(prompt("B:"));
// let ch=prompt("1:+ 2:- 3:* 4:/");
// switch(ch){
//     case "1": console.log(a+b); break;
//     case "2": console.log(a-b); break;
//     case "3": console.log(a*b); break;
//     case "4": console.log(a/b); break;
// }


//13.Print a pattern of stars forming a right-angle triangle using nested loops.
// let a = Number(prompt("Enter the number "));
// let star = 1;
// for(let i=0;i<a;i++){
//     for (let j=0;j<star;j++){
//         process.stdout.write("* ");
//     }
//     process.stdout.write('\n');
//     star++;
// }


//14.Write a program that counts how many vowels and consonants exist in an input string using
// iteration and branching.
// let s = prompt("Enter string:- ").toLowerCase();
// let v=0,c=0;
// for(let ch of s){
//     if("aeiou".includes(ch)) v++;
//     else if(ch>='a'&&ch<='z') c++;
// }
// console.log("Vowels:",v,"Consonants:",c);


//15.   Simulate login attempts where the user gets only three chances to enter correct credentials
// before termination.
// let user="admin", pass="1234";
// for(let i=1;i<=3;i++){
//     let u=prompt("Username:");
//     let p=prompt("Password:");
//     if(u==user && p==pass){
//         console.log("Login Successful");
//         break;
//     } else if(i==3) console.log("Account Locked");
// }


//-------------------------