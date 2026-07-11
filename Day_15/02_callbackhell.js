function openbrowser(callback){
    console.log("Opening Browser.....")

    setTimeout(() => {
        console.log("Browser Started....")
        callback()
    },1000)
       
}

function GotoLoginpage(callback){
    setTimeout(() =>{
        console.log("Login Page Opened.....")
        callback()
    },1000)
}

function entercredentials(callback){
    setTimeout(() => {
        console.log("Userid and password entered successfully....")
        callback()
    },1000)
}

function clickloginbutton(callback){
    setTimeout(() =>{
        console.log("Login successful")
        callback()
    },1000)
}


openbrowser(() => {
     GotoLoginpage(()=>{
        entercredentials(()=>{
            clickloginbutton(()=>{
                console.log("User logged in successfully.....")
            })

         })
     })
})