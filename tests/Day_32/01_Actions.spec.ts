import {test,expect} from "@playwright/test"

const URL="https://sdetqa.vercel.app/autoplay.html"

test.describe('Data Validation Form',async()=>{//inside the describe we use multiple testblockes but inside a testblock we cannot write describe block
   
 test.beforeEach(async({page})=>{                                   //hooks?:
        await page.goto(URL)
        await expect(page.getByText('Autoplay')).toBeVisible()

 })

 //2. Form validation

 test('2.Input Fields Validations',async({page})=>{

     await expect(page).toHaveURL("https://sdetqa.vercel.app/autoplay.html")
     const submitbtn= await page.locator('button').filter({ hasText: 'Submit' }).first()
     const NameFiled= page.getByLabel("Full name")
     const email=page.getByLabel('Email')
     const phone=page.getByLabel('Phone')
     const address=page.getByLabel('Address')

    await expect(NameFiled).toHaveAttribute('maxlength','15')
    await expect(NameFiled).toHaveValue("John Doe")
    await NameFiled.clear()
    await NameFiled.fill("Dnyaneshwar Kaddm hfsbkvslnfvbksjdvksjbv")
    await expect(NameFiled).toBeVisible()
    await expect(NameFiled).toBeEnabled()

    await expect(email).toBeVisible()
    await email.fill("abc&yopma.acd")
    await page.getByText('Please enter a valid email address.', { exact: true })
    await expect(phone).toBeVisible()
    await phone.fill("82afsf059513")
    await expect(address).toBeVisible()
    await address.fill("Moti Nagar Latur")
    await submitbtn.click()
    await expect(page.getByText('Please enter a valid email address.', { exact: true })).toBeVisible()
})

test('3.Radio Button Valiidations',async({page})=>{

   const maleRadioButton=await page.getByLabel('Male',{exact:true})
   const femaleRadioButton=await page.getByLabel('Female',{exact:true})

   await expect(maleRadioButton).toBeVisible()
   await expect(femaleRadioButton).toBeVisible()

   await maleRadioButton.check()

   await expect(maleRadioButton).toBeChecked()
   await expect(femaleRadioButton).not.toBeChecked()

   const dayCheckBox=await page.getByLabel('Fri',{exact:true})
//    const allCheckBox=await page.locator('.check-group')
//    await allCheckBox.setChecked(true)
   await expect(dayCheckBox).toBeVisible()
   await dayCheckBox.check()
   await page.pause();
})


test('4.Own tried Test cases',async({page})=>{

    const days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

   // 1. Using Map
    // const checkboxes=days.map((day)=>{
    //     return page.getByLabel(day)
    // })
    
    // for (const checkbox of checkboxes){
    //     await checkbox.check()
    //     await expect(checkbox).toBeChecked()
    // }

    //2. Wihout using Map

    for(const alldays in days ){
        const checkbox = page.getByLabel('day')
        await checkbox.check()
        await expect(checkbox).toBeChecked()
    }
    const submitbtn= await page.locator('button').filter({ hasText: 'Submit' }).first()
    await expect(submitbtn).toBeVisible()
    await expect(submitbtn).toBeEnabled()
    

    await submitbtn.click()
    
    // await expect(page.getByText('Please select a gender.', { exact: true })).toBeVisible()
    // await expect(page.getByText('Please select at least one day.', { exact: true })).toBeVisible()
    await page.pause();

    
})

})

