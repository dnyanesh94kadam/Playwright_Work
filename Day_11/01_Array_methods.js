//Ex:1 Push
let arr=[10,20,30,40,50]
console.log(arr)
arr.push(60,70)// add new elements to array
console.log(arr)

//Ex 2: pop()
let removed=arr.pop()// store the removed element in variable
console.log(arr)
console.log(removed)//70 removed last element

//Ex 3: shift () 
let arr=[10,20,30,40,50]
arr.shift()  //[ 20, 30, 40, 50 ] removes first element
console.log(arr)

//Ex 4: unshift () add new elements to the starting of an array
let arr=[10,20,30,40,50]
                            // SHIFT and UNSHIFT : in shift,removes the first element and in unshift, add elements to the satrting of an array
arr.unshift(60,70,80)
console.log(arr)

//Ex 5: concat() 
let arr=[10,20,30,40,50]
let arr2=[90,80,70]
let arr3=[100,101,102]

let concated_array=arr.concat(arr2) .concat(arr3) // merge 2 or more arrays in one single array
console.log(concated_array)

//Ex 6: slice () Remove the elemnts from an array
let arr=[10,20,30,40,50]

let slice_arr=arr.slice(1,3) // It will remove elements between mentioned index (satrt, end) start is inclusive and end is exclusive
console.log(slice_arr) //[ 20, 30 ]
console.log(arr)

//ex 7: splice() add, Remove or replace elemnts from an array where we provide satrt, end index
let arr=[10,20,30,40,50]
//let spliced_arr=arr.splice(1,2)
//console.log(spliced_arr) //[ 20 ]
//console.log(arr)//[ 10, 30, 40, 50 ]

// let spliced_arr=arr.splice(3,0,90)  //--Want to add new number in the array
// console.log(arr)// 10, 20, 30, 90, 40, 50 ]
// console.log(spliced_arr) // The added element will not show but removal element will show


let replace_arr=arr.splice(3,1,60) // (start index, delete count, new item to add in an array)
console.log(arr)


arr.splice(1,0,90,70)
console.log(arr)

let str="Hello javascript"
str.replace("java")
console.log(str)

// EX 8: indexof() get an index of an elemnt form the array
let arr=[11,21,445,567,644]

console.log(arr.indexOf(644))
// Ex9:at() can get value at particular index of an array
let arr=[11,21,445,567,644]
console.log(arr.at(2))

//Ex 10: include() checks the elemnt is present or not
let arr=[11,21,445,567,644]
console.log(arr.includes(567))//true

//Ex 11: tostring() convert array into string
let arr=[11,21,445,567,644]
console.log (arr.toString()) //"11,21,445,567,644"

//Ex 12: reverse() Reverse the order of the element
let arr=[11,21,445,567,644]
console.log(arr.reverse())

//Ex 13:flat() faltten the nested arrays

let arr=[11,21,445,[567,644],80,79]
console.log(arr) //[ 11, 21, 445, [ 567, 644 ], 80, 79 ]
console.log(arr.flat()) //[11, 21, 445, 567,644, 80,  79]
   
//Ex 14: sort()  
let arr=[11,21,445,15,[567,644],80,79]
let flat_arr=arr.flat()
console.log(flat_arr.sort())  //[11, 21, 445, 567,644, 79,  80] by default, the .sort() method sorts elements as strings (alphabetically), not as numbers

