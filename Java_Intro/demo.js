var a= 10;
console.log(a);

let b = 20;
console.log(b)
b= 35;

const c = 30;
console.log(c);

function scope(){
    let ele = 11
    console.log(ele);
}
//console.log(ele);
scope();

function scope2(){
    if(true){
        var c = 100;
    }
    console.log(c);
}
// console.log(c);
scope2()