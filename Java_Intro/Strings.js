//String is immutable 
//array and object is mutable 
//mabl

const { log, profileEnd } = require('node:console');
const { chownSync, truncate } = require('node:fs');
const { compose } = require('node:stream');

// let name = "jatin";
// // name = "garg";
// console.log(name + " garg");
// console.log(name.concat("garg"))
// console.log(name)
// console.log(`garg ${name}`);
const prompt = require('prompt-sync')();
//1. Count number of char in string 
// let name  = "Jatin"
// console.log(name.length);


//2. Write a program to reverse a string using built in and non builtin func 
// let name  = prompt("Enter your name :")
// // console.log(name.split("").reverse().join(""));
// let rev = "";
// for(let i=(name.length-1);i>=0;i--){
//     rev = rev + name[i];
// }
// console.log(rev);


//3.String is palindrome 
//  let name  = prompt("Enter the string :")
//  let rev = name.split("").reverse().join("");
// function palim(name){
// if(name==rev){
//     console.log("The string is Palindrome ")

// }
// else{
//  console.log("The string is not Palindrome ")

// }
// }
// palim(name);


//4.count vowels and consonents 
// let name  = prompt("Enter the string :");
// let v = 0;
// let c = 0;
// for(let i=0;i<name.length;i++){
//     if(name[i] == "a" || name[i]=="e"||name[i]=="i"||name[i]=="o"||name[i]=="u"){
//         v++
//     }
//     else{
//         c++
//     }

// }
// console.log("Vowels are : " + v);
// console.log("Consonents are : " + c)


// //5.uppercase and lowercase 
// let name  = prompt("Enter the string :");
// console.log("Uppercase string is : " + name.toUpperCase())
// console.log("Lowercase string is : " + name.toLowerCase())



//6. Occurance of specific char in string 
// let name  = prompt("Enter the string :");
// let char =  prompt("Enter the Character :");

// let c =0;
// for (let i=0;i<name.length;i++){
//     if(name[i]==char){
//         c++;
//     }
// }
// console.log(char + " occured "+ c + " times")


//7. duplicate char in string 
// let name  = prompt("Enter the string :");//hello 
// let a = "";
// for(let i=0;i<name.length;i++){
//     for(let j=i+1;j<name.length;j++){
//         if(name[i]==name[j]){
//             if(!a.includes(name[i])){
//             a=a+name[i]
//            break;
//         }
//     }

//     }
// }

// a.length===0? console.log("Not duplicte"): console.log(a)


//8. Remove duplicate char from string 

// let str = prompt("Enter a string:");
// let result = "";

// for (let i = 0; i < str.length; i++) {
//     let isDuplicate = false;

//     for (let j = 0; j < i; j++) {
//         if (str[i] === str[j]) {
//             isDuplicate = true;
//             break;
//         }
//     }

//     if (!isDuplicate) {
//         result += str[i];
//     }
// }

// console.log("After removing duplicates:", result);






//9. Program to replace spaces with hyphen 
// let name  = prompt("Enter the string :");
// console.log(name.replaceAll(" ","-"));   


//10. longest word in the string 
//  let name  = prompt("Enter the sentence :");
//  let a = name.split(" ");
//  let b = [];
// //  console.log(a);

// for (let i=0;i<a.length;i++){
//     b[i] = a[i].length;
// }
// // console.log(b)
// console.log(Math.max(...b))


//11. program to extract user name from gmail 
// let name  = prompt("Enter the gmail :");

// let a ;
// for (let i=0;i<name.length;i++){
//     if(name[i]=="@"){
//         a = i;
//         break;
//     }
// }
// console.log(name.slice(0,a));



//12. anagram 
// let name1  = prompt("Enter the String 1 :");
// let name2  = prompt("Enter the String 2 :");

// name1.toLowerCase();
// name2.toLowerCase();

// if(name1.length != name2.length){
//     console.log("This is not Anagram ")
// }
// else{
//    let a =  name1.split("").sort().join("");
//    let b = name2.split("").sort().join("");
//    if(a==b){
//     console.log("This is Anagram ")
//    }
//    else {
//     console.log("This is not Anagram ")
//    }
// }


//13. Program to find how many words are there in sentence 
// let name  = prompt("Enter the sentence :");
// let a  = name.split(" ");
// console.log("Total words in sentence is " + a.length)


//14. Program to find freq of each character in string 
// let name = prompt("Enter the sentence :");

// for (let i = 0; i < name.length; i++) {

//     let c = 1;   // reset counter for each character

//     // check if already counted
//     let counted = false;
//     for (let k = 0; k < i; k++) {
//         if (name[i] === name[k]) {
//             counted = true;
//             break;
//         }
//     }

//     if (counted) continue;

//     for (let j = i + 1; j < name.length; j++) {
//         if (name[i] === name[j]) {
//             c++;
//         }
//     }

//     console.log(name[i] + " occurred " + c);
// }


//15. Program to captalise first letter in sentence 
// let name  = prompt("Enter the sentence ");
// let a = name.split(" ");
// for (let i=0;i<a.length;i++){
//     a[i] = a[i].charAt(0).toUpperCase() + a[i].slice(1);
// }
// console.log(a.join(" "));


//16. program to remove vowels from string 
// let name  = prompt("Enter the sentence ");
// let a = " ";
// for (i=0;i<name.length;i++){
//     if(name[i]=="a" || name[i]=="e" ||name[i]=="i" ||name[i]=="o" || name[i]=="u"){
//         continue;
//     }
//     else{
//         a = a + name[i];
//     }
// }
// console.log("The new string after removing vowels is " + a);

//17. Write a program to check string contains only digits 
// let str = prompt("Enter a string:");
// let onlyDigits = true;

// for (let i = 0; i < str.length; i++) {
//     if (str[i] < '0' || str[i] > '9') {
//         onlyDigits = false;
//         break;
//     }
// }

// if (onlyDigits) {
//     console.log("String contains only digits");
// } else {
//     console.log("String does NOT contain only digits");
// }


//18. program to print char that appear only once 
// let str = prompt("Enter a string:");

// for (let i = 0; i < str.length; i++) {
//     let count = 0;

//     for (let j = 0; j < str.length; j++) {
//         if (str[i] === str[j]) {
//             count++;
//         }
//     }

//     if (count === 1) {
//         console.log(str[i]);
//     }
// }


//19. split sentence in to words and print them in revese order 
// let name = prompt("enter the sentence")
// let a = name.split(" ");
// let b=[];
// for(let i = a.length-1;i>=0;i--){
//     b[a.length - i] = a[i];
// }
// console.log(b.join(" "));

//20.Truncate after give number and append "..."
// let name = prompt(" Enter the name : ")
// let a = prompt("enter the number ")
// console.log(name.slice(0,a) + "... ")

//21. program to compare to string ignoring case sensitivity 
// let str1 = prompt("Enter first string:");
// let str2 = prompt("Enter second string:");

// if (str1.toLowerCase() === str2.toLowerCase()) {
//     console.log("Strings are equal (ignoring case)");
// } else {
//     console.log("Strings are NOT equal");
// }


//22. write a program to insert a word in specific position in sentence 
// let name  = prompt("Enter the  string:");
// let word  =  prompt("Enter the  word :");
// let a = prompt("enter the position ");
// console.log(name.slice(0,a) + word + " " + name.slice(a));

//23 remove space from string 
// let str = prompt("Enter a string:");
// let result = str.trim().replace(/\s+/g, " ");
// console.log(result);

//24. program to find first non repeating char from string ;
// let str = prompt("Enter a string:");

// for (let i = 0; i < str.length; i++) {
//     let count = 0;

//     for (let j = 0; j < str.length; j++) {
//         if (str[i] === str[j]) {
//             count++;
//         }
//     }

//     if (count === 1) {
//         console.log("First non-repeating character is: " + str[i]);
//         break;
//     }
// }


//25. program to check string start and end with same char 
// let name = prompt("enter the string ");
// name.trim();
// for(let i = 0;i<name.length;i++){
// if (name[0] == name[name.length-1]){
//     console.log("It starts and end with same character")
//     break;
// }
// else{
//     console.log("It doesnot start and end with same character ");
//     break;

// }
// }


//Ascii value 
// let b = prompt("Enter the char");
// console.log(a.charCodeAt(0));

// let num = prompt("Enter the number ")
// let a = String.fromCharCode(num);
// console.log(a)

// for(let i = 1;i<=26;i++){
//     console.log(a);
// }


//Alternate capitalise 
// let a = prompt("Enter your  sentence :");//Hello
// let b = "";
// for(let i=0;i<a.length;i++){
//     if(a=a)
// }
m