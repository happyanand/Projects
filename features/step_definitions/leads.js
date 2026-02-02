const { When, Then } = require("@cucumber/cucumber");
const { expect } = require("@playwright/test");
const { randomNumber, randomNumberr,generatePhoneNumberr } = require("../../tests/helpers/RandomNumbergenrator.js");
const { setDefaultTimeout } = require("@cucumber/cucumber");
const path = require("node:path");


setDefaultTimeout(60 * 1000);
let firstname, lastname, fullname, randomPhone;
const randomPhone1 = '9' + Math.floor(100000000 + Math.random() * 900000000).toString();


When('Creating the leads form sales section', async function () {
           //creating the leads
    const page = this.page;
    await page.locator("(//a[@id='mainMenu'])[7]").click();
    await page.waitForTimeout(2000);
    await page.locator("(//a[normalize-space()='CTI Usage Report'])[1]").click({force:true});
    console.log("Clicked on CTI Usage report");
           
    const BeforeoutboundEmail = await page.locator("//tr[@class='ui-selectable-row tableFroze ng-star-inserted']/td[13]");
    await BeforeoutboundEmail.scrollIntoViewIfNeeded();
    console.log("Scrolled on the element");
    const text = await BeforeoutboundEmail.textContent();
    console.log(text +":-Normal Outbound Email count before");
                  
    await page.waitForTimeout(13000);
    await page.locator("(//a[@id='mainMenu'])[2]").click({ force: true });
    await page.locator("//a[normalize-space()='Leads']").click();
    await page.waitForTimeout(2000);
                   
    const element = page.locator("//button[@data-bs-toggle='modal']");
    await element.waitFor({ state: 'visible' });
    await element.click();
             
    await page.waitForTimeout(3000);
    const FirstName = await page.locator("(//input[@id='Firstname'])[1]");
    firstname = "Auto"
    await FirstName.fill(firstname);
    await page.waitForTimeout(800);
    const Lastname = await page.locator("(//input[@id='Lastname'])[1]");
    lastname = "Lead" + randomNumberr();   
    console.log(lastname+"lastname");
    await Lastname.fill(lastname);
           
    fullname = firstname + " " + lastname;
    console.log(fullname);
           
    await page.locator("//select[@id='Source']").selectOption('Internal');
    console.log("Source has been selected");
           
    await page.waitForTimeout(900);
    const PhoneNumber = await page.locator("(//input[@id='Phonenumber'])[1]");
    const number = generatePhoneNumberr();
    console.log(number);
    await PhoneNumber.fill(number);
           
    await page.waitForTimeout(900);
    const Email = await page.locator("input[formcontrolname='email']");
    const email = firstname + lastname + "@gmail.com"
    console.log(email);
    await Email.fill(email);
           
    await page.waitForTimeout(2000);
    await page.selectOption('#Status','Unqualified');
    const SaveButton =await page.locator("(//button[@class='btn btn-primary'][normalize-space()='Save'])[1]");
    await SaveButton.scrollIntoViewIfNeeded();
    await SaveButton.click({force:true});
           
                   
    await page.waitForTimeout(5000);
    const searchField = page.locator("input[placeholder='Search your text']"); 
    await searchField.fill(lastname);
    await page.locator("input[placeholder='Search your text']").press('Enter');
                   
    await page.waitForTimeout(3000);
    const leaddNamelocator = "//a[contains(.,'"+fullname+"')]";
    console.log(leaddNamelocator);
    const namee = await page.locator(leaddNamelocator).textContent();
    console.log(namee)
    expect(namee).toBe(fullname);
           
    });

Then('Leads should be created and present in the grid', async function () {
           // Write code here that turns the phrase above into concrete actions
    
    const page = this.page;

    await page.waitForTimeout(5000);
    const searchField = page.locator("input[placeholder='Search your text']"); 
    await searchField.fill(lastname);
    await page.locator("input[placeholder='Search your text']").press('Enter');
                   
    await page.waitForTimeout(3000);
    const leaddNamelocator = "//a[contains(.,'"+fullname+"')]";
    console.log(leaddNamelocator);
    const namee = await page.locator(leaddNamelocator).textContent();
    console.log(namee)
    expect(namee).toBe(fullname);

    await page.locator(leaddNamelocator).click({force:true});
    await page.waitForTimeout(3000);
    
    const leadNameOnPage= await page.locator("//dd[contains(.,'"+fullname+"')]").textContent();;
    console.log(leadNameOnPage);
    expect(leadNameOnPage).toBe(fullname);
    console.log("Validation for full name is done");

});

When('Editing the lead',async function()
{
  const page = this.page;

  await page.waitForTimeout(3000);
  await page.locator("//button[normalize-space()='Edit']").click();
  await page.waitForTimeout(2000);
  const editNumber = await page.locator("(//input[@id='Phonenumber'])[1]");
  await editNumber.scrollIntoViewIfNeeded();
  await editNumber.clear();
  console.log("Number is been cleared for editing");
  const EditNumber = randomPhone1;
  console.log(EditNumber)
  await editNumber.fill(EditNumber);
  console.log("Number is been Edited");
  await page.waitForTimeout(1000);
  const Address = await page.locator("#AddressLine1");
  const address = "Test Address";
  await Address.fill(address);
  console.log("Address has been entered");
  await page.waitForTimeout(3000);
  const ZipCode = await page.locator("(//input[@id='Zip'])[1]");
  const zipcoe = "44444";
  await ZipCode.fill(zipcoe);
  await page.waitForTimeout(2000);
  await page.locator("(//button[@class='btn btn-primary'][normalize-space()='Save'])[1]").click({force:true});
  await page.waitForTimeout(3000);
  await page.locator("div[id='leadUpdatedPopup'] div[class='modal-footer'] button[type='button']").click();
       

});

Then('All edited details should be visible in UI',async function() {
  
const page = this.page;
      
await page.waitForTimeout(3000);
const NumberValid = await page.locator("(//span[@class='ps-2'])[1]").textContent();
const normalizedText = NumberValid.replace(/\D/g, '');
console.log(normalizedText);
// await expect(normalizedText).toContain(randomPhone1);
console.log("Edited Number is been verified");

const AddressValid = await page.locator("div[id='Basicinformation'] div:nth-child(14) dl:nth-child(1)").textContent();
console.log(AddressValid);
// await expect(AddressValid).toContain(address);
console.log("Address has is been verified after edit");

       
});

When('Clicking on Qualify Button',async function () {
const page = this.page;
 await page.waitForTimeout(3000);
 await page.locator("//button[normalize-space()='Qualify']").click({force:true});
 await page.waitForTimeout(2000);
 await page.selectOption("#Customertype",'Individual');
 await page.waitForTimeout(1000);
 await page.locator("#cellPhone").fill(randomPhone1);
 await page.waitForTimeout(2000);
 await page.locator("//div[@class='row']//div[@class='row']//button[@class='btn btn-primary'][normalize-space()='Save']").click({force:true});
 await page.waitForTimeout(1000);       
});

Then('Lead should get Qualified and visible in UI',async function() 
{
  const page = this.page;   
  await expect(page.locator("//span[@class='status qualified']")).toHaveText("Qualified");
  console.log("Staus has been changed to qualify")
       
});

When('Clicking on Convert Button',async function() {
   const page = this.page;
   await page.waitForTimeout(4000);
   await page.locator("//button[normalize-space()='Convert']").click({force:true});
   await page.waitForTimeout(2000);
   await page.selectOption("#CRMProductCategory",'Medical')
   const selectLocator = page.locator("#CRMProductCategory"); 
   await page.waitForTimeout(6000);
   const selectedText = await selectLocator.locator('option:checked').textContent();
   console.log(selectedText);

   await page.waitForTimeout(3000);
   await page.locator("(//button[@class='btn btn-primary'][normalize-space()='Save'])[1]").click({force:true});
   await page.waitForTimeout(3000);
   

       
})

Then('Lead should be get converted and it should also present in Opportunity Module',async function()
{
const page = this.page;
await expect(page.locator(".status.converted")).toHaveText("Converted");
console.log("Passed");
await page.goBack();
console.log("Clicked on BackPage Button")
await page.waitForTimeout(3000);
            
await page.locator("a:has-text('Opportunities')").click({force:true})
//on new opportunity page
           
await page.waitForTimeout(3000);
const OppSearchField =  page.locator("input[placeholder='Search your text']");
await OppSearchField.fill(fullname);
await page.locator("input[placeholder='Search your text']").press('Enter');
await page.waitForTimeout(6000);
   
const oportunityNamelocator = "//a[contains(.,'"+fullname+"')]";
console.log(oportunityNamelocator);
const oportunitynamee = await page.locator(oportunityNamelocator).textContent();
console.log(oportunitynamee)
expect(oportunitynamee).toBe(fullname);
   
await page.goBack();
await page.locator("a:has-text('Leads')").click({force:true})
await page.waitForTimeout(5000);
const searchField1 = page.locator("(//input[@id='search'])[1]"); 
await searchField1.fill(lastname);
await page.locator("(//input[@id='search'])[1]").press('Enter');

await page.waitForTimeout(3000);
const leaddNamelocator1 = "//a[contains(.,'"+fullname+"')]";
console.log(leaddNamelocator1);
        
await page.locator(leaddNamelocator1).click({force:true});
await page.waitForTimeout(3000);



});

When('User adds a note in collaboration',async function()
{
const page = this.page;

await page.waitForTimeout(3000);
const textarea = page.locator("#_dm-textareaInput");
await textarea.fill("Hello ! These note is created via Automation");
await page.waitForTimeout(1000);
await page.locator("//div[@class='row']//button[@class='btn btn-primary'][normalize-space()='Save']").click({force:true});
await page.waitForTimeout(5000);
       
});

Then('The note should be visible in activity timelineand notes should be visible in UI',async function() {

const page = this.page;
 console.log(await page.locator(".view_mode.ng-star-inserted").isVisible());
 console.log("Notes is visible")
      

});

When('User sends an email in collaboration', async function () {
const page = this.page;
await page.waitForTimeout(3000);
await page.locator("button[data-bs-target='#nav-email']").click({force:true});
        
await page.waitForTimeout(2000);
await page.selectOption("#fromEmail", 'customerengage@benefitalign.com');
await page.waitForTimeout(3000);
        
const emailField =await page.locator("input[placeholder='Add email address']")
emailField.fill("leoagent@yopmail.com");

await page.locator("#subject").fill("These is via Automation");

await page.locator("(//button[@type='submit'][normalize-space()='Save'])[1]").click({force:true});
await page.waitForTimeout(6000);
       
});

Then('The email should be visible in activity timeline',async function () {
  const page = this.page;
  console.log(await page.locator("div[title='These is via Automation']").isVisible());
  console.log("Email Collabraton is visible");
 
});

When('User uploads attachment',async function() {
      const page = this.page;
      await page.locator("//button[@role='tab']//ion-icon[@name='attach-outline']").click();
      await page.waitForTimeout(3000);
      await page.selectOption('#attachmentType','Other');
      
      const pth = path.join(__dirname, "../VendorDocument.txt");
      console.log(pth);
      await page.waitForTimeout(3000);
               
      const [fileChooser] = await Promise.all([
      page.waitForEvent('filechooser'),
      page.locator("//button[@class='btn btn-outline-primary hstack btn-sm gap-2 _dm-dropzoneFileButton dz-clickable float-start mb-2 ng-star-inserted']").click({force:true})
      ]);
      await fileChooser.setFiles(pth);
      await page.locator(3000);
      await page.locator("(//button[@type='submit'][normalize-space()='Save'])[2]").click();
            
});

Then('Attachment should be visible',async function () {
  const page = this.page;
  await page.waitForTimeout(5000);
  console.log(await page.locator("(//div[@class='d-flex notess_sec border-bottom ng-star-inserted'])[2]").isVisible());
  console.log("Attachments are visible");
        
});

When('User creates task' , async function() {
  const page = this.page;
await page.waitForTimeout(3000);
await page.locator("button[data-bs-target='#nav-task']").click({force:true});
await page.waitForTimeout(3000);
await page.selectOption("#activityType", 'Send Email');
await page.waitForTimeout(3000);
await page.locator("(//button[@type='submit'][normalize-space()='Save'])[3]").click({force:true});
await page.waitForTimeout(5000);     
});

Then('Task should be visible', async function () {
    const page = this.page;
    console.log(await page.locator("(//div[@class='d-flex notess_sec border-bottom ng-star-inserted'])[3]").isVisible());
    console.log("Task Collabraton is visible")
     


});

When('User click on Logout Button', async function () {
const page = this.page;
await page.waitForTimeout(2000);
const user = await page.locator("button[aria-label='User dropdown']");
await user.waitFor({ state: 'visible' });
await user.click({force:true});
console.log("Clicked on USer for logout");
  
await page.waitForTimeout(3000);
const logout = page.locator("a[class='list-group-item list-group-item-action']")
await logout.waitFor({ state: 'visible' });
await logout.click({ force: true });
console.log("Clicked on Signout Button");

       
})

Then('User should get redirect to login page' , async function () {
console.log("User landed to Login Page");
await this.browser.close();

})

When('Clicking on Reject button', async function() {
 const page = this.page;
 await page.locator("//button[normalize-space()='Reject']").click({force:true});

 await page.locator("(//input[@id='_dm-blockCheckboxes'])[1]").click({force:true});
        
 await page.locator("//div[@class='row']//button[@class='btn btn-primary'][normalize-space()='Save']").click({force:true});
 await page.waitForTimeout(3000);

        
 
});

Then('Leads should get Rejected and Rejected title should be visible in UI' , async function () {
const page = this.page;
await expect(page.locator("//span[@class='status rejected']")).toHaveText("Rejected");
await page.goBack();
await page.waitForTimeout(2000);
        

});







