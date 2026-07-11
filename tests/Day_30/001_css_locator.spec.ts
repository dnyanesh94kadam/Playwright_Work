import {test,expect } from "@playwright/test";

test('css locator',async({page})=>{

 await page.goto("https://demowebshop.tricentis.com/")

const searchbox= page.locator("#small-searchterms")
searchbox.fill("14.1-inch laptop")
await page.locator(".product-title").click()
const item=await page.locator(".product-name")
item


})


test ('locators',async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    const searchbox= page.locator()
})