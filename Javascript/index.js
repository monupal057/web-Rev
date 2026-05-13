// let name = "Monu";
// var age = "22";
// const city = "delhi";

// console.log(name);
// console.log(age);
// console.log(city);


// var Firstname = "true";
// Firstname = "Mohit";
// // Firstname ="10"

// console.log(Firstname)


// Assignment Q-1 : write a function sum that finds the sum of two numbers . 

// function Sum(a,b){
//     let totalSum = a + b;
//     return totalSum;
// }
// let add = Sum(1,3);
// console.log(add);

// function sum() {
//     let a = 10;
//     let b = 3;

//     return a + b;
// }

// let add = sum();

// console.log(add);

 // 
// function greet (){
//     let a = "Hello";
//     let b = "Monu";
//     return a+b;
// }

// let hello = greet()
// console.log(hello);



//Q-2 write a function canvote that returns true or false if the age of user is > 18 


// function canVote(age){
    
//     if(age>18){
//         return true;
//     }
//     else{
//         return false;
//     }
// }
// let ans = canVote(20);
// console.log(ans);

// if else

    // function canVote(age){
    
    // if(age>18){
    //     console.log('you are adult')
    // }
    // if(age<18){
    //     console.log('you are minor')
    // }
    // else{
    //     console.log('you are minor')

    // }
// }
// canVote(20);

// loops
 // for loops 

//  let users = ["i","am","Me","Mine"]
//    for (let i=0; i<4; i++){
//     console.log(users)
//    }

// Object

// let user = {
//     name: "Monu",
//     age: 0,
//     Gender:"male"
// }
// console.log(user.name)
// console.log(user.age)
// console.log(user.male)


//1. 

// function greet(user){
//     console.log("hi" + user.name + "your age is" + user.age);
// }
// let user = {
//     name: "Monu",
//     age: 20,
   
// }
// greet(user);

//2. 

// function greet(user){
//     if(user.gender == "male"){
//     console.log("hi Mr. " + user.name + "your age is" + user.age);
//     }
//      if(user.gender == "female"){
//     console.log("hi Mrs. " + user.name + "your age is" + user.age);
//     }
//      if(user.gender == "other"){
//     console.log("hi " + user.name + "your age is" + user.age);
//     }
// }
// let user = {
//     name: "Monu",
//     age: 20,
//     gender: "male"
// }
// greet(user);

// array of object 

// let arr = ["Monu",21,{
//     name:"Monu",
//     age:21
// }];
//  console.log(arr[2]);

// const val1 = arr[2];

// const val2 = {
//     name: "Monu",
//     age:21
// }
// console.log(val1);
// console.log(val2);



// wrie a function that takes as an array of object as input and returns  the users who age than 18 and male.



function solve(arr){
    let arr2 = [];
    for (let i =0; i< arr.length; i++){
        if(arr[i].gender === "male" && arr[i].age > 18) {
            arr2.push(arr[i])
        }
    }
    return arr2;
}
const user = [{
    name: "Monu",
     age: 20,
    gender: "male"
  }, {
    name: "priya",
     age: 22,
    gender: "male"
  },
  {
    name: "amar",
     age: 25,
    gender: "male"
  }
  
]
const ans = solve(user);
console.log(ans);