import {test,expect} from "@playwright/test"


test("Locators",async({page})=>{

   await page.goto("https://automationbookstore.dev/")
   await page.getByRole("heading", { name: "Automation Bookstore" })
   await page.getByPlaceholder("Filter books..").fill("Test Automation in the Real World")
   await page.waitForTimeout(5000)


   
   



    

})