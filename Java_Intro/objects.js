//object is immutable 
//JSON(javascript object notation ) , stringify // parse 
//destructure 
//spread operator 
//template literal
//object keys 

const { log } = require("console");

// const { promiseHooks } = require("node:v8");


let prompt = require("prompt-sync")();
//1st way to create object 
// const cred = {
// name : "jatin",
// pass : "123",
// roll : "1",
// }
// console.log(cred);
// console.log("Roll " + (cred.roll = "2")) // modify property 

//2nd way to create object 
// let cred1 = new Object();
// cred1.name = "jatin";
// cred1.pass = "123";
// cred1.roll = "11";
// console.log(cred1);
// console.log(cred);


////3rd way to create object 
// const cred3 = Object.create(cred);
// console.log(cred3.name);
// cred3.mobile = "700909";
// console.log(cred3);
// cred3.pass = true;
// console.log(cred3);


//OBJECT TO JSON 
// const stud = {
//     name : "jatin",
//     age : "2002",
//     id : "1",
    
// };
// const objtojson = JSON.stringify(stud);
// console.log(objtojson);
// console.log(typeof(objtojson))

// //JSON TO OBJECT 
// const jsontoobj = JSON.parse(objtojson);
// console.log(jsontoobj);
// console.log(typeof(jsontoobj))

// const res = {"name" : "jatin" , "token" : {"status" : "200" , "file" : "ok"}}
// console.log(res);
// console.log(res.token.file);
// console.log(res.token.status);



//Destructuring 
// let arr = [1,2,3,4];
// const[a,b,c,d] = arr;
// console.log(a,b,c,d)
// console.log(arr);


// let det = {
// name : "jatin",
// id : 1,
// }
// const{name , id :roll } = det;
// // console.log(name , id);
// console.log(roll)
// // const{city = "panchkula " } = job;
// console.log(job);

//--------------------------------

//Practice Question of objects 
//1. Create a object and print all properties dynamically 
// const  stud = {
//     name : "Jatin",
//     role : "QA",
//     id : 1
// };
//  for(let x in stud){
//     console.log(x + stud[x])

// }


//2. Add a property dynamically and display updated object 
// stud.mobile = 7009091514;
// console.log(stud.mobile);

// Object.assign(stud,{abc : "alpha"})
// console.log(stud);

//3.Delete a property and verify removal 
// delete stud.role;
// console.log(stud);


//4. count number of keys in an object 
// const obj = {
//     name : "Jatin",
//     role : "QA",
//     id : "11"
// }
// let c=0;
// for (let x in obj ){
//     c++;
// }
// console.log(c);


//5. check if given key exits in obj ;
// const obj = {
//     name : "Jatin",
//     role : "QA",
//     id : "11"
// }
// let a = prompt("enter the name of key ");
// for(let x in obj){
//     if(x == a){
//         console.log("Key is present ");
//         break;
//     }
//     else{
//         console.log("Key is not present ")
//         break;
//     }
// }


//6.Clone a object using spread operator 
// const obj = {
//     name : "Jatin",
//     role : "QA",
//     id : "11"
// }

// const clon = {...obj}
// console.log(clon);

//7.clone a object using object assign 
// const obj = {
//     name : "Jatin",
//     role : "QA",
//     id : "11"
// }
// let clon1 = Object.assign(obj)


// console.log(clon1);



//8. Demonstrate refernce vs copy behaviour 
// const obj1 = {
//     name : "Jatin",
//     role : "QA",
//     id : "11"
// }
// const obj2 = obj1 ;
// obj2.name = " garg "
// console.log(obj2)
// console.log(obj1)

// const obj3 = {...obj1};
// console.log(obj3);
// obj3.name = "Jatin ";
// console.log(obj3);
// console.log(obj1);

//9. Create a shallow copy and modify  nested value
//  const obj1 = {
//     name : "Jatin",
//     role : "QA",
//     id : "11",
//     address : {
//         hnumber : "621",
//         state : "panchkula "
//     }
// }
// const shall = {...obj1};
// console.log(shall);
// shall.name = " garg "
// shall.address.state = " Haryana";
// console.log(shall);
// console.log(obj1);

//10. Create a deep copy and prove original unchange 
//  const obj1 = {
//     name : "Jatin",
//     role : "QA",
//     id : "11",
//     address : {
//         hnumber : "621",
//         state : "panchkula "
//     }
// }

// const deep  = structuredClone(obj1);
// console.log(obj1);
// console.log(deep);
// deep.address.state = " Haryana" ;
// deep.name = " garg "
// console.log(obj1); // original unchanged 
// console.log(deep); 


//11.Print all keys using object.key()
//  const obj1 = {
//     name : "Jatin",
//     role : "QA",
//     id : "11",
//     address : {
//         hnumber : "621",
//         state : "panchkula "
//     }
// }
// console.log(Object.keys(obj1));



//12. Print all values using object.values()
//  const obj1 = {
//     name : "Jatin",
//     role : "QA",
//     id : "11",
//     address : {
//         hnumber : "621",
//         state : "panchkula "
//     }
// }
// console.log(Object.values(obj1))

//13. Print key value pair using Obj.enteries()
//  const obj1 = {
//     name : "Jatin",
//     role : "QA",
//     id : "11",
//     address : {
//         hnumber : "621",
//         state : "panchkula "
//     }
// }
// console.log(Object.entries(obj1))


//14. Convert Obj in array of keys 
//  const obj1 = {
//     name : "Jatin",
//     role : "QA",
//     id : "11",
//     address : {
//         hnumber : "621",
//         state : "panchkula "
//     }
// }
// // console.log(Object.values(obj1))
// console.log(Object.keys(obj1));


//15. convert enteries back to object 
//  const obj1 = {
//     name : "Jatin",
//     role : "QA",
//     id : "11",
//     address : {
//         hnumber : "621",
//         state : "panchkula "
//     }
// }
// const oarr = Object.entries(obj1)
// console.log(oarr);
// const narr  = Object.fromEntries(oarr);
// console.log(narr);



//16. merge two object using overlapping keys 
// const obj1 = {
//     name : "Jatin",
//     role : "QA",
//     id : "11",
//     address : {
//         hnumber : "621",
//         state : "panchkula "
//     }
// }
//  const obj2 = {
//     name : "garg",
//     role : "QA",
//     id : "11",
    
// }
// const newobj = Object.assign(obj1,obj2);
// console.log(newobj);

//17. reverse merge oder and compare results
// const obj1 = {
//     name : "Jatin",
//     role : "QA",
//     id : "121",
// }
//  const obj2 = {
//     name : "garg",
//     role : "Qc",
//     id : "11",
    
// }
// const newobj1 = Object.assign(obj1,obj2);
// console.log(newobj1);

// const newobj2 = Object.assign(obj2,obj1);
// console.log(newobj2);


//18. Override specific properties while merging
// const obj1 = {
//     name : "Jatin",
//     role : "QA",
//     id : "11",
//     address : {
//         hnumber : "621",
//         state : "panchkula "
//     }
// }
//  const obj2 = {
//     name : "garg",
//     role : "QA",
//     id : "11",
    
// }
// const newobj = Object.assign(obj1,obj2);
// console.log(newobj);

//19.Freeze object and test modification 
// let student = {
//   name: "Jatin",
//   age: 21
// };

// Object.freeze(student);
// student.age = 25;
// student.city = "Delhi";
// delete student.name;

// console.log(student);

//20. Seal Object and test property addition 
// let student = {
//   name: "Jatin",
//   age: 21
// };

// Object.seal(student);
// student.age = 25;    //modify done
// student.city = "Delhi"; //addition not possible 
// console.log(student);


//21. Extract properties using destruction 
let student = {
  name: "Jatin",
  age: 21
};

