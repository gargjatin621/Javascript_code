//ASYNC AND AWAIT AND SYNC 

const { error } = require("node:console");

// ASYNC - LONG RUNNING TASK TO RUN IN BACKGROUND 
//EVENT LOOP -THE BRAIN OF ASYNC 
//CALLBACK -- A FINCTION PASSED AS AN ARGUMENT TO EXECUTE LATER  (olderway to call async )
//CALLBACK HELL 
//PROMISES OR ASYNC - AWAIT 
//PROMISES REPRESENT FUTURE COMPLETEION ,SUCCESS OR FAILURE .STATES:- PENDING, SUCCESS,FAILURE 
//ASYNC / AWAIT (modern approach) :- cleaner way to handle promises 
//microtask and MACROTASK 


// console.log("start")

//1. 
// console.log("Start")

// function heavytask(){
//     // for(let i=0;i<10;i++){};
//     // console.log("Heavy task done ");

//     setTimeout(()=>{
//         console.log("Heavy task done");
//     })
// }
// heavytask();
// console.log("End")



//2. callback 
// function getuser(callback){
//     setTimeout(() => {
//     }, 1000);
// }



//3. callback Hell 


//4. replace call back with promises 

// function getuser(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=> {
//             return reject("user1 data ")
//         },1000)
//     })
// }

// // getuser();
// console.log("before ");

// getuser()
//     .then((data)=> console.log(data))
//     .catch((err) => console.log(err))

// console.log("after");

//muktiple promise 

// let p1 = new Promise ((resolve , reject)=>{
//     setTimeout(()=>{
//         resolve("Promise 1 got resolved")
//     },10000);
// })

// let p2 = new Promise ((resolve , reject)=>{
//     setTimeout(()=>{
//         reject("Promise 2 got rejected")
//     },2000);
// })
// console.log("hii");
// console.log(p1);
// p1.then((data)=>{console.log(data)}).catch((err) =>{console.log(err)})
// p2.then((data)=>{console.log(data)}).catch((err) =>{console.log(err)})
// console.log("done");




//5.Async function 

// async function test() { //async always return promise 
//     return "hii";
// }
// console.log(test());


//returning a promise inside sync 


//async - await 

//micro vs macro
// console.log("A");
// setTimeout(()=>console.log("B"),1000);
// // pack.then((data) => console.log(data) )
// console.log("D")


//