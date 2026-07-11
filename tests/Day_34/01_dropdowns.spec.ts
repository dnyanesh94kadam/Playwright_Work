import {test,expect} from '@playwright/test'

const pageUrl="https://sdetqa.vercel.app/autoplay.html"

test.describe('Action Perform', async()=>{

    test.beforeEach(async({page})=>{
        await page.goto(pageUrl)
        await expect(page).toHaveURL("https://sdetqa.vercel.app/autoplay.html")
    })


test ('1.Actions',async({page})=>{

    
})
})