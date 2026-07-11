// Que_1: Check give char is upper casr or not

let ch="D"
if (ch <="A") {
    console.log(ch +  "Given char is upper case nad present in a list")
}


let num1=30
if(num1%10===0){
    console.log(num1+ "Is mutiple of 10")
}

let num=40;
if(String(num).endsWith("0")){
    console.log(num + " is multiple of 10")
}


let username="Dnyanesh"
let pwd="Dnyanesh@123"
if(username && pwd ){
    console.log("User is logged in")
}
else{

    console.log("login failed")
}


while(true)
{

    console.log("Welcome")
}

let i=1

do {
    console.log(i)
    i++  
}while(i<=5)


let i

"use strict";
for (i=1;i<10;i++){
    if(true){
    console.log(true)
    }
    else{
        console.log(false)
    }
}


//Ex 1: check number is positive and even

let x= -30

if(x> 0 && x%2===0){
    console.log(x + " Given number is positive and even")
}
else{
    console.log(x + " Given number is even and negative")
}

//Method 2: 
let num=75
let result=(num>0 && num%2===0) ? "Number is even and positive":"Both conditions not met"
console.log(result)

//Ex 2: person is teenager or not

let age= 2

let result=(age>=13 && age <=19) ? "Person is Teenager":"Person is not teenager"
console.log(result)

//Ex 3: Largest Number

let a=20
let b=70


let result=(a>b && a>c ) ? "'a' is grater than b": b + " is grater than a"
console.log(result)

//Ex 3: Largest number from 3
let a=89
let b=450
let c=111

if (a> b && a>c){
    console.log(a +" A is grater than b and c")
}
else if (b>c && b>a )
{
    console.log(b +" B is grateter than a and c")
}
else {
    console.log(c +" c is grater than a and b")
}

//Ex 4: Even or odd

let num= 38

if(num % 2=== 0){
    console.log(num +" Is Even number")

}
else {
    console.log(num + " Is odd number")
}

//Ex.5: Password Strength

let pwd="nyanesh@123"

if(pwd.length>8 && /[0-9]/.test(pwd)&& /[!@#$%^&*?><~+_-]/.test(pwd)){  // .test(pwd) is regex expression. it sfun is to scan all the pasword
    console.log(pwd + " Password created is Strong")

}
else{
    console.log("Create a pasword which has number, special char and capital letter and small letters")
}