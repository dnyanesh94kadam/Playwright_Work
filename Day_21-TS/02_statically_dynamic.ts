// stattically typed programming lang
//Also it ts code will act as js code if type of data is not mentioned
//it i also 
//it is also good for catching errors at compile time rather than runtime
//it is also good for code readability and maintainability
//it is also good for code refactoring and code optimization

let age=30
age=25
age="thirty" // error: Type 'string' is not assignable to type 'number' 

console.log(typeof age)


//not type safety
let result:number ="5"+3
console.log(result) // output: 53