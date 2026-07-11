export {};
'use strict';

//Types: Declaring Variables with Types
let first_name: string = "Dnyaneshwar";
let age: number = 30;
let isStudent: boolean = true;

console.log(first_name); // Output: Dnyaneshwar
console.log(age); // Output: 30
console.log(isStudent); // Output: true//Types: Declaring Variables with Types

//Type Annotations: explicitly specifying the type of a variable using ":""
let age:number=50+"10"////Varibale annotating with type number
//age="sixty"//Error: Type 'string' is not assignable to type 'number'
let name:string="Dnyaneshwar"//Variable annotating with type string
let isStudent:boolean=true//Variable annotating with type boolean

console.log(age); // Output: 50
console.log(name); // Output: Dnyaneshwar
console.log(isStudent); // Output: true

//Type Inference: TypeScript can automatically infer the type of a variable based on its initial value
let city = "Pune";
city=78//TypeScript infers the type of 'city' as string based on its initial value
console.log(city); // Output: 78


function add(a:number,b:number): number{
    return(a+b)
}

console.log(add(5,9));