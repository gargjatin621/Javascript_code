 const obj1 = {
    name : "Jatin",
    role : "QA",
    id : "11",
    address : {
        hnumber : "621",
        state : "panchkula "
    }
}

const deep  = structuredClone(obj1);
console.log(obj1);
console.log(deep);
deep.address.state = " Haryana" ;
deep.name = " garg "
console.log(obj1); // original unchanged 
console.log(deep); 
