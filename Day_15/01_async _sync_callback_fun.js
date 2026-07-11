
//Ex. Order placing successfully

function orderitem(item,notifycallback){ // define and declare the function
console.log(`${item} Order placed successfully and order is preparing...`)

setTimeout (()=>{
    console.log(`${item} is prepared......`)
    notifycallback()
},3000)
 

console.log("Searching for new item...")
}


orderitem("Pizza", ()=> // calling the function
{
console.log("Order completed....")
})