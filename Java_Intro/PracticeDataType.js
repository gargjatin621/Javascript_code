//1. Program to create and print string variable;
let name = "JATIN"
console.log(name);

//2. Program to create and print number variable;
let age = 22;
console.log(Number(age));


//3. Program to create and print boolean variable;
let bool = true;
console.log(bool);

//4. program to check type of datatype
let na = "Jatin";
let ag = 22;
let isStudent = true;
let vale;

// Checking datatype
console.log("Datatype of name:", typeof(na));
console.log("Datatype of age:", typeof(ag));
console.log("Datatype of isStudent:", typeof isStudent);
console.log("Datatype of value:", typeof vale);

//5. Program to store null in variable and check its type ;
let val = null;

console.log("Value:" + val);
console.log("Type of value:" + typeof(val));

//6.  Program to declare an undefined variable and print it 
let a ;
console.log("Variable is : " + a);

//7. Program to create an array and print its value 
let arr = [1,2,3,4,5]
console.log(arr);

//8. Program to create a object and print its properties ;
let student = {
    name: "Jatin",
    age: 22,
    course: "JavaScript",
    city: "Panchkula"
};

console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("Course:", student.course);
console.log("City:", student.city);

//9. Program to modify the value in object 
student.age = 23 ;
student.course = "Java";
console.log(student);

//10. Program to demonstrate dynamic typing in javascript
// Variable declared
let value;

// Assign number
value = 10;
console.log("Value:", value, "Type:", typeof value);

// Assign string
value = "Hello JavaScript";
console.log("Value:", value, "Type:", typeof value);

// Assign boolean
value = true;
console.log("Value:", value, "Type:", typeof value);