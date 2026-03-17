// class student{
//     // getdata(id,name){
//     //     this.id = id;
//     //     this.name = name;
//     // }

//     // constructor(){
//     //     this.id = 100;
//     //     this.name = "garg";
//     // };
//   constructor(id,name){
//         this.id = id;
//         this.name = name;
//     };

//     id ;
//     name ;
//     display(){
//         console.log(this.id,this.name);
//     }
// }
// // let obj = new student();
// let obj = new student(1001,"garg");
// let obj1 = new student(10001,"garg");
// // obj.getdata(101,"john");
// // obj.getdata(1010,"john");

// // obj.id = 1;
// // obj.name = "jatin";
// obj.display()
// obj1.display()



// //static and final 

// //encapsulation 

// class BankAccount {
//     #balance = 1000;

//     deposit(amount){
//         if(amount>0){
//            this.#balance = this.#balance + amount ;
//             console.log(this.#balance);
//         }
//         else{
//             console.log("please Enter the correct amount ");
//         }
//     }
//     withdrawl(amount){
//         if(amount>this.#balance){
//             console.log("Please enter the valid amount ")
//         }
//         else{
//             this.#balance = this.#balance - amount ; 
//             console.log("After withdrawl the balance is " , this.#balance);
//         }
//     }

// }
// let a = new BankAccount();
// a.deposit(-8);
// a.deposit(1200);

// a.withdrawl(500);



//inheritance 
// class student{
//     name ;
//     constructor(name){
//         this.name = name ; 
//     }

// }
// class nstudent extends student{
//     id ;
//     constructor(name,id){
//         super(name);
//         this.id = id; 
//     }
//     show(){
//         console.log(this.name +  "id = " + this.id);
//     }
// }
// let s2 = new nstudent("jatin" , 1);
// console.log(s2);



//multilevel inheritence 
// class father{
//     fname ;
//     fage ; 
//     constructor(fname,fage){
//         this.fname = fname;
//         this.fage  = fage ; 
//         }
// }
// class son extends father {
//     sname ; 
//     sage;
//     constructor(fname, fage , sname , sage ){
//            super(fname , fage )
//         this.sname = sname;
//         this.sage = sage;
//     }
// }
// class gson extends son {
//     gname ;
//     gage ;
//     constructor(fname,fage , sname,sage,gname , gage){
//            super(fname,fage , sname,sage)
//         this.gname = gname;
//         this.gage = gage ; 
//     }
// }

// let s = new gson("father",44,"Son" , 20,"grand son",2);
// console.log(s.fname);
// console.log(s);




//hierarchy 


// class company {
//     cname ;
//     constructor(cname){
//         this.cname = cname;
//     }
// }
// class emp1 extends company{
//     ename;
//     constructor(cname,ename){
//         super(cname);
//         this.ename = ename;
//     }
// }
// class emp2 extends company{
//     ename1;
//     constructor(cname,ename1){
//         super(cname);
//         this.ename1 = ename1;
//     }
// }
// const e = new emp2 ("BEBO" , "jatin");
// console.log(e)

// const e1 = new emp1("BEBO" , "Nikhil ");
// console.log(e1);


//default super 
// class a {
//     constructor(){
//         console.log("This is class A")
//     }

// }
// class b extends a {
//     constructor(){
//         super();
//         console.log("this is class B")
//     }
// }
// let c = new b();



//super in methods 

// class animal{
//     speak(){
//         console.log("Animal makes sound");
//     }
// }
// class dog extends animal{
//     speak(){                    //super in method can be written before and after statement but in constructor super must be the first statement 
//         console.log("Dog barks ")
//         super.speak();
//     }
// }
// let d = new dog();
// d.speak();


//setPrototypeOf 

// const person ={
//     greet () {

//         return "Hello";
//     }
    
// }
// const student= {
//     greet(){
//         return super.greet() + ", I am jatin";
//     }
// }
// Object.setPrototypeOf(student,person);
// console.log(student.greet());


//Polymorphism -> method overloading (not possible in js ) , method overriding (done in js ) in  inheritence 

// class bank {
//     rate ;
//     constructor(rate){
//         this.rate = rate ;
//     }

// }
// class sbi extends (bank) {
//     p;
//     t;
//     constructor(rate,p,t){
//         super(rate);
//         this.p = p;
//         this.t = t;
//     }
//     interest () {
//         return ((this.p*this.rate*this.t)/100);
//     }
// }
// const a = new sbi (2,6,1000);
// console.log(a.interest());



//class overload 
// class overload {
//     sum(...args){
//         if(args.length==2){
//             return args[0] + args[1];
//         }
//         else if(args.length == 3){
//             return args[0] + args[1] + args[2];
//         }
//         else{
//             return args[0];
//         }
//     }
// }


// let a = new overload ();
// console.log(a.sum(10,20))
// console.log(a.sum(10,20,30))
// console.log(a.sum(10,20,12,12,12))
// console.log(a.sum(10))



