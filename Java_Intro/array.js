// ARRAYS 
//MAP () --> ARRAY OUTOPUT 
//FILTER --> ARRAY OUTOPUT 
//REDUCE  --> SINGLE ELEMENT OUTPUT
//FIND   --> SINGLE ELEMENT OUTPUT
//SOME --> BOLEAN OUTPUT 
//EVERY --> BOOLEAN OUTPUT 
//FLAT -->FLATTEN NESTED ARRAY 
//SORT  --
//DESTRUCTURING  (DEFAULT VALUE , SKIPPING )
//SWAP 
//SPREAD OPERATOR(copy)
//PUSH (add at the end )
//merge

const { log } = require('console');
const { cpSync } = require('fs');

// const { log } = require("console");

// const  arr = [1,2,3,5,4,9,6];

// //MAP(perform operation on all the element and return array )
// const newmap = arr.map(a => a*2);
// console.log(newmap)

// //FILTER (perform operation on all the element and return array )
// const newfilter = arr.filter( a => a%2 ===0);
// console.log(newfilter)

// //REDUCE    (add all the elements and return one element )
// const newreduce = arr.reduce((sum,n ) => sum + n ,0 );
// console.log(newreduce)

// //FIND  (find the first element and return one element according to condition )
// const newfind = arr.find( n=>n>4);
// console.log(newfind);

// //Some 
// const newsome = arr.some(a => a>3) //check only one element is fulfilling the consdition 
// console.log(newsome)

// const newevery = arr.every(a => a>2) //check all elements fulfill the consdition and return boolean
// console.log(newevery);

// const newflat = [1,2,[3,4],[1,2,[4]]];
// console.log(newflat)
// console.log(newflat.flat());

// const newsort = arr.sort();
// console.log(newsort)

// const arr1 = [10,5,15];     //sort in ascending order 
// const newsort1 = arr1.sort((a,b)=>(a-b))
// console.log(newsort1)

// const arr2 = [10,5,15];     //sort in descending order 
// const newsort2 = arr2.sort((a,b)=>(b-a))
// console.log(newsort2)



// //DESTRUCTURING 
// const arr3 = [1,2,3,4,5]
// const [a,b,c,d] = arr3
// console.log(a,b,c,d)


// const [ x=1 , y=2 , z=3] = [100];
// console.log(x,y,z)


// //swap 
// let [p,q] = [10,20];
// [p,q] = [q,p];
// console.log(p,q);

// //copy using spread operator 
// const newarr = [...arr3];
// console.log(newarr)


// //merger
// const newarr1 = [...newarr, ...arr3]
// console.log(newarr1)
// //push
// newarr1.push(50);
// console.log(newarr1)

// //skip 
// const a1 = [1,2,3,4];
// const [e,f,g,h] = a1
// console.log(e,g)

//Array.of(1,2,3,)
//Array.from("QA")
//Array(3).fill(0);

// [...new Set(sup)];

// arr =  Array.of(1,2,3,4);
// console.log(arr);

// console.log(Array.from("QATEAM"));

//reverse array 
// console.log(arr.reverse());
// console.log(arr);

// const a1 = [11,2,3,3,4,5,6,6,6,6,7];
// const freq = {};
// a1.forEach( v => {
//     freq[v] = (freq[v] || 0 ) + 1 ; 
// }

// );
// console.log("Frequency of ",freq);





//PRACTICE QUESTION OF ARRAY 
//1. FIND SECOND LARGEST IN ARRAY 
//using built in 
// let arr = [2,4,5,67,7];
// arr.sort((a,b) => (a-b));
// console.log(arr);
// console.log(arr[(arr.length) - 2])

// let arr = [5, 3, 8, 4, 2];

// for (let i = 0; i < arr.length; i++) {
//   for (let j = 0; j < arr.length - 1 - i; j++) {
//     if (arr[j] > arr[j + 1]) {
//       // swap
//       let temp = arr[j];
//       arr[j] = arr[j + 1];
//       arr[j + 1] = temp;
//     }
//   }
// }

// console.log(arr); // [2, 3, 4, 5, 8]
// console.log("Second largest number is :- " , arr[(arr.length-2)])

//2. Remove duplicate element from an array without using set 
// let arr = [1,2,3,4,4,3,1]
// const  a  = [];
// for(let i=0;i<arr.length;i++){
//    for(let j=i;j<arr.length;j++){
//     if(a[i]!=arr[j]){
//         a.push(arr[i]);
//     }
//    }
// }
// console.log(a);



//using set
// let unique = [...new Set(arr)];
// console.log(unique);



//3. count freq of each element in an array 
// let arr = [1, 2, 2, 3, 1, 4, 2];

// for (let i = 0; i < arr.length; i++) {
//   let count = 0;

//   for (let j = 0; j < arr.length; j++) {
//     if (arr[i] === arr[j]) {
//       count++;
//     }
//   }

//   // To avoid printing duplicates again
//   let alreadyPrinted = false;
//   for (let k = 0; k < i; k++) {
//     if (arr[i] === arr[k]) {
//       alreadyPrinted = true;
//       break;
//     }
//   }

//   if (!alreadyPrinted) {
//     console.log(arr[i] + " occurs " + count + " times");
//   }
// }


//using objects 
// let arr = [1,2,2,3,3,3,4,4,4,4];
// let freq = {};
// arr.forEach( a => {
//     freq[a] = (freq[a] || 0 ) + 1;
// }

// )
// console.log(freq);
 const prompt = require('prompt-sync')();

//4. find all pair whose sum = target
// let arr = [1,2,3,4,5,6]
// let tar = Number(prompt("Enter the target value :-  "));

// for(let i=0;i<arr.length;i++){
//     for(let j=i+1;j<arr.length;j++){
//         if(arr[i] + arr[j] == tar){
//             console.log("Pairs are " , arr[i] , arr[j]);
//         }
//     }
// }

//5. Rotate array to right by k position 
// let arr = [1,2,3,4,5,6,7]
// //[3,4,5,6,7,1,2]
// let n = Number(prompt("Enter the number "));
// let a = [] ;
// for(let i=n;i<arr.length;i++){
//     a.push(arr[i]);
// }
// console.log(a);

// for(let i=0;i<n;i++){
//     a.push(arr[i]);
// }
// console.log(a);


//6. reverse array without using reverse
// let arr= [1,2,3,4,5,6]
// let a = [];
// for(let i = arr.length-1;i>=0;i--){
//     a.push(arr[i]);
// }
// console.log(a);


//7. check if two arr are equal 
//  let arr1 = [1,2,3,4,5,6]
//  let arr2 = [1,2,4,3,5,6]
//  let flag = false;
// if(arr1.length == arr2.length){
//     for(let i=0;i<arr1.length;i++){
//         if(arr1[i]===arr2[i]){
//             flag = true;
//         }
//         else{
//             flag = false ;
//             break;
//         }
//     }

// }

// if(flag){
//     console.log("Both arrays are same ")
// }
// else{
//     console.log("Both arrays are not same ");
// }

//8. Find the missing number ;
// let arr = [1,2,3,4,5,7];
// for(let i=0;i<arr.length;i++){
//     if((arr[i]+1)!=arr[i+1]){
//         console.log("Missing  number is ", arr[i]+1);
//         break;
//     }
// }



//9. merge to sorted array into sorted array 
// let a = [ 1,2,3,4,5,6,7]
// let b = [1,2,3,4,5,6,9]

// a.sort((a,b) => a-b);
// b.sort((a,b) => a-b);
// let c = [...a,...b];
// c.sort((a,b) => a-b );
// console.log(c);

//10. Find longest word in array of string 
// let arr = ["i","am","learning","javascript"];
// a = [];
// for(let i=0;i<arr.length;i++){
//     a.push(arr[i].length);
// }
// console.log(a);
// let ind ;
// let lar = Math.max(...a);
// for(let i=0;i<arr.length;i++){
//     if(lar === a[i]){
//         ind = i;
//         break;
//     }
// }
// console.log("The largest element is :- " , arr[ind]);


//11.consvert array of number into square of number using map()
// let arr = [1,2,3,4,5,6,7]
// let narr = arr.map(num => num**2);
// console.log(narr);


//12. Filter even number from array 
// let arr = [1,2,3,4,5,6,7]
// console.log(arr.filter(a => a%2==0));


//13. find sum of array using reduce 
// let arr = [1,2,3,4,5,6,7]
// console.log(arr.reduce((sum,a) => sum + a,0 ));

//14. Group number into even and odd using reduce()
// let arr = [1,2,3,4,5,6,7];
//  let group  = arr.reduce((a,c) => {

//     if(c%2===0){
//       a.even.push(c);
//     }
//     else{
//       a.odd.push(c);
//     }
//     return a;
//    },{even:[],odd:[]}
//  )
//  console.log(group)


//15.convert array of name to uppercase 
// let name = ["i" , "am" , "jatin" , "garg "]
// let upp = name.map(arr => arr.toUpperCase());
// console.log(upp);


//16. convert an object from an array 
// const arr = ["apple", "banana", "mango"];
// const obj = {};

// arr.forEach((item, index) => {
//   obj[index] = item;
// });

// console.log(obj);


//17. sort array in descrnding order 
// let arr = [1,2,3,4,5,6,7,8]
// let darr = arr.sort((a,b)=>b-a);
// console.log(darr);

//18. sort arry of obj by age 
// const users = [
//   { name: "Amit", age: 25 },
//   { name: "Rahul", age: 20 },
//   { name: "Neha", age: 30 }
// ];
// users.sort((a, b) => a.age - b.age);

// console.log(users);


//19. find first element greater than 50 
// const numbers = [10, 25, 40, 55, 70, 30];
// const res = numbers.find(num => num > 50);

// console.log(res);


//20. find index of 1st negative number 
// let a = [1,2,3,4,6,-3,1];
// for(let i=0;i<a.length;i++){
//    if(a[i]<0){
//       console.log("Ist negative number index is " , i);
//       break ;
//    }
// }

// // or
// const index = a.findIndex(num => num < 0);

// console.log(index);


//21. binary search without usnig include 











//22. flatten a nested array 
// const arr = [1, [2, 3], [4, [5, 6]]];
// console.log(arr.flat(2));

//23. flatten a deeply nested array 
// const arr = [1, [2, [3, [4, [5]]]]];
// const result = arr.flat(Infinity);

// console.log(result);


//24. convert array to comma seprated string 
// const arr = ["apple", "banana", "mango"];
// const result = arr.join(",");

// console.log(result);
// console.log(typeof(result))


//25. chunk array into group size n 
// const arr = [1, 2, 3, 4, 5, 6, 7, 8];
// const size = 3;
// function chunkArray(array, size) {
//   const result = [];

//   for (let i = 0; i < array.length; i += size) {
//     result.push(array.slice(i, i + size));
//   }

//   return result;
// }

// console.log(chunkArray(arr, 3));