const { log } = require('node:console');
const { compose } = require('node:stream');

 const prompt = require('prompt-sync')();

 //1. PRIME NUMBER 
//  let num = Number(prompt("Enter the number "));

//  if(num <= 1){
//     console.log('Number is Neither Prime')
//  }

//  for (let i = 2;i<num;i++){
//     if(num%i==0){
//         console.log("This is not Prime number");
//         break;
//     }
//     else{
//         console.log("This is Prime Number ");
//         break;
//     }
//  }


//2. multiplication table 
// let num = Number(prompt("Enter the number "));
// for(let i = 1;i<=10;i++){
//     console.log(num + " * " + i + " = " + (num*i));
// }


//3. skip when i==13 
//let num = Number(prompt("Enter the number "));
// for (let i=1;i<=13;i++){
//     console.log(i);
// }

//4. skip multiple of 3 
// let num = Number(prompt("Enter the number "));
// for (let i=1;i<=15;i++){
//  if(i%3==0){
//     continue
//  }else{
//     console.log(i);
//  }
// }


//5. Sum of even number 
// let num = Number(prompt("Enter the number "));
// let sum = 0;
// for (let i = 1;i<=num;i++){
//     if (i % 2==0){
//         sum = sum + i;
//     }

// }
// console.log("Sum of Even numbers is " + sum );

//6. input a number and tell how many digits it contains
// let num = Number(prompt("Enter the number "));
// let sum = 0;
// while(num>0){
//     num = Math.floor(num/10);
//     sum = sum + 1;
// }
// console.log(sum);


//7.Armstrong number 
// let num = Number(prompt("Enter the number ")); //123
// let temp = num;
// let sum = 0;
// while(num>0){
//     num = Math.floor(num/10);
//     sum = sum + 1;
// }
// console.log(sum);
// num = temp
// let armSum = 0;
// let pow =1;
// while(temp>0){
//     let rem = temp % 10 ;

//     pow = rem**sum;
//     //console.log(pow)
//     armSum = armSum + pow ;
//     temp = Math.floor(temp/10);
// }

// console.log(armSum);
// if (num=== armSum){
//     console.log("This is Armstrong")
// }else{
//     console.log("This is not Armstrong")
// }



//8. Print odd in reverse 
// let num = Number(prompt("Enter the number "));

// for(let i = num;i>0;i--){
//     if(i%2 !== 0 ){
//         console.log(i);
//     }
// }


// //9. GCD 
// let a = Number(prompt("Enter the 1st number "));
// let b = Number(prompt("Enter the 2nd number "));
// let c = Math.max(a,b)
// let gcd = 1;
// for (let i = 1;i<=Math.floor(c/2);i++){
//     if(a % i === 0 && b % i === 0){
//         gcd = i;
//     }else{
//         continue;
//     }
// }
// console.log(gcd)


//10. LCM 

// let a = Number(prompt("Enter the 1st number "));
// let b = Number(prompt("Enter the 2nd number "));

// let max = Math.max(a, b);

// while (true) {
//     if (max % a === 0 && max % b === 0) {
//         console.log("LCM is:", max);
//         break;
//     }
//     max++;
// }



//11. Swap two number 
// let a = Number(prompt("Enter the 1st number "));
// let b = Number(prompt("Enter the 2nd number "));
// let temp ;
// temp = a;
// a = b;
// b= temp ; 
// console.log("1st Number is  "+ a);
// console.log("2nd Number is  " + b);

//without variable 
// let a = Number(prompt("Enter the 1st number "));
// let b = Number(prompt("Enter the 2nd number "));
// a = a+b ;
// b= a - b;
// a = a-b;
// console.log("1st Number is  "+ a);
// console.log("2nd Number is  " + b);



//12. factors of number ;
// let a = Number(prompt("Enter the 1st number "));
// for (let i =1 ; i<=a;i++){
//     if(a%i == 0){
//         console.log(i);
//     }
// }