function greet(name,questioncallback){ // Parameters passed (these are the variables)
    console.log("Hi "+ name)
    questioncallback()
}

function question(){
    console.log("How Are You?")
}

greet("Rahul",question)// Arguments passed (Real values we pass)


//2.
function moveToNextPage(checkdate,datecallback){
    console.log("what is the date " +checkdate)
    datecallback()
}

function datecallback(){
    console.log("Diwali is on 25")
}

moveToNextPage(25,datecallback,40)//ignores other values

// Ex 2:

function repairmen(contact,contact_customer){

    console.log("Work is done on your machine. Call the customer")
    contact_customer()
}

function customer_contact(){
    console.log("Calling 8275059513.......")
}


repairmen("8275059513", customer_contact)

//Ex 3: Anonymous Function

let Reminder= function (contact,contact_customer){
     console.log("Work is done on your machine. Call the customer")
    contact_customer()
}

let phone=function (){
     console.log("Calling 8275059513.......")
}


Reminder("8275059513", phone)

//Ex 4: Arrow Function

let Reminder =(contact,contact_customer)=> ( console.log("Work is done on your machine. Call the customer"), contact_customer())

let phone=()=>  console.log("Calling 8275059513.......")

Reminder("8275059513", phone)