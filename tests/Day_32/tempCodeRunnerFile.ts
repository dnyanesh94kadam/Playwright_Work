import {test,expect} from "@playwright/test"

const URL="https://sdetqa.vercel.app/autoplay.html"

test.describe('Data Validation Form',async()=>{//inside the describe we use multiple testblockes but inside a testblock we cannot write describe block
 test.beforeEach(async({page})=>{ //hooks?:
    page.goto(URL)
    await expect(page.getByText('Autoplay')).toBeVisible()

 })

 //2. Form validation

 test('2.Input Fields Validations',async({page})=>{

     await expect(page).toHaveURL("https://sdetqa.vercel.app/autoplay.html")
     const NameFiled= page.getByLabel("Full name").fill("Dnyanesh K")
     const Email=page.getByPlaceholder('Email').fill("abc@yopmail.com")


})
