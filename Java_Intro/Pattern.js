 const prompt = require('prompt-sync')();
//1. Square patter 
//  let a = Number(prompt("Enter the number "));
//  for(let i = 1;i<=a;i++){
//     let row = " ";
//     for(let y = 1;y<=a;y++){
//         row = row + " * ";
//     }
//     console.log(row)
//  }


//2. Right angle  triangle 
// let a = Number(prompt("Enter the number "));
// let star = 1;
// for(let i=0;i<a;i++){
//     for (let j=0;j<star;j++){
//         process.stdout.write("* ");
//     }
//     process.stdout.write('\n');
//     star++;
// }



//3.Inverted right angle triangle 
// let a = Number(prompt("Enter the number "));
// let star = a;
// for(let i=0;i<a;i++){
//     for (let j=0;j<star;j++){
//         process.stdout.write("* ");
//     }
//     process.stdout.write('\n');
//     star--;
// }


//4.Number Triangle 
// let a = Number(prompt("Enter the number "));
// let star = 1;
// for(let i=0;i<a;i++){
//     for (let j=1;j<=star;j++){
//         process.stdout.write(String(j + " "));
//     }
//     process.stdout.write('\n');
//     star++;
//  }

//5. repeated number triangle 
// let a = Number(prompt("Enter the number "));
// let star = 1;
// for(let i=1;i<=a;i++){
//     for (let j=1;j<=star;j++){
//         process.stdout.write(String(i + " "));
//     }
//     process.stdout.write('\n');
//     star++;
//  }

//6. Floyds triangle 
// let a = Number(prompt("Enter the number "));
// let num =1 ;
// for (let i=1;i<=a;i++){
//     for(let j=1;j<=i;j++){
//         process.stdout.write(num + " ");
//         num ++;
//     }
//     process.stdout.write('\n');
// }

//7. //binary square 
// let a = Number(prompt("Enter the number "));
// for(let i=1;i<=a;i++){
//     for(let j = 1;j<=a;j++){
//         if(j%2 !=0){
//             process.stdout.write("1 ");
//         }
//         else{
//             process.stdout.write('0 ');
//         }
//     }
//     process.stdout.write('\n');
// }


//8. inverted number 
// let a = Number(prompt("Enter the number "));
// for (let i=a;i>=1;i--){
//     for(let j=1;j<=i;j++){
//         process.stdout.write(j + ' ');
//     }
//     process.stdout.write('\n');
// }


//9. Pyramid pattern 
// let a = Number(prompt("Enter the number "));
// for(let i=1;i<=a;i++){
//     for(let j=(a-i);j>=1;j--){
//          process.stdout.write(' ');
//     }
//     for( let k =1;k<=i;k++){
//          process.stdout.write("* ");
//     }
//      process.stdout.write('\n');
// }


//10. inverted pyramid 
// let a = Number(prompt("Enter the number "));
// for(let i=1;i<=a;i++){
//     for(let j = 0;j<i;j++){
//         process.stdout.write(' ');
//     }
//     for(let k=a;k>=i;k--){
//         process.stdout.write('* ');
//     }
//     process.stdout.write('\n');
// }


//11. Diamond star 
// let a = Number(prompt("Enter the number "));
// for(let i=1;i<=a;i++){
//     for(let j=(a-i);j>=1;j--){
//          process.stdout.write(' ');
//     }
//     for( let k =1;k<=i;k++){
//          process.stdout.write("* ");
//     }
//      process.stdout.write('\n');
// }
// for(let e = 1;e<a;e++){
//     for(let f = 1;f<=e;f++){
//          process.stdout.write(' ');
//     }
//     for(let g = (a-e);g>=1;g--){
//          process.stdout.write('* ');
//     }
//      process.stdout.write('\n');
// }


//12. Hollow Square  
//  let a = Number(prompt("Enter the number "));
//  for(let i = 1;i<=a;i++){
//     for(let j = 1;j<=a;j++){
//         if(i==1 || j == 1 || i==a || j==a)
//         process.stdout.write('* ');
//         else{
//             process.stdout.write('  ');
//         }
//     }
//     process.stdout.write('\n');
//  }



//13. Binary triangle 
// let n = 5;

// for (let i = 1; i <= n; i++) {

//     let num = i % 2;   // starting number for each row

//     for (let j = 1; j <= i; j++) {
//         process.stdout.write(String(num) + " ");
//         num = (num === 1) ? 0 : 1;   // toggle 0 and 1
//     }

//     process.stdout.write("\n");  // move to next line
// }

//14. Hollow Diamond 
// let n = Number(prompt("Enter the number "));

// upper part
// for (let i = 1; i <= n; i++) {

//     for (let j = i; j < n; j++) {
//         process.stdout.write(" ");
//     }

//     for (let k = 1; k <= (2 * i - 1); k++) {
//         if (k == 1 || k == (2 * i - 1))
//             process.stdout.write("*");
//         else
//             process.stdout.write(" ");
//     }

//     process.stdout.write("\n");
// }

// // lower part
// for (let i = n - 1; i >= 1; i--) {

//     for (let j = n; j > i; j--) {
//         process.stdout.write(" ");
//     }

//     for (let k = 1; k <= (2 * i - 1); k++) {
//         if (k == 1 || k == (2 * i - 1))
//             process.stdout.write("*");
//         else
//             process.stdout.write(" ");
//     }

//     process.stdout.write("\n");
// }


//15.  Hollow Triangle 
// let a = Number(prompt("Enter the number "));

// for (let i=1;i<=a;i++){
//     for(let j=i;j<a;j++){

//         process.stdout.write(" ");
//     }
//     for (let k = 1; k <= (2 * i - 1); k++) {
//         if (i == a || k == 1 || k == (2 * i - 1))
//             process.stdout.write("*");
//         else
//            process.stdout.write(" ");;
//     }

   
//     process.stdout.write("\n");
// }