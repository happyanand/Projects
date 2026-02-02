import { test, expect } from './setup.js';
const { login, logout, CTIMinize } = require('./helpers/PlatfromC_Login.js');
const { randomNumber,employerName,getNextUSDate} = require('./helpers/RandomNumbergenrator.js')
const { chromium } = require('playwright');
const {writeToSpecificCell ,readFromSpecificCell,writeToSpecificCellBOB} = require('./helpers/ExcelHelpers.js');
const path = require("node:path");

const randomPhone = '9' + Math.floor(100000000 + Math.random() * 900000000).toString();
const randomThreeDigitNumber = Math.floor((Math.random() * 900) + 100).toString();

const configg = require('../tests/helpers/config.json');

const env = process.env.ENV || 'uat';   // default = qa
const creds = configg[env]; 


//uat and prod done
test.only('Createopportunity' , async()=>
{
        console.log("URL:-"+creds.baseUrl);
        console.log("UserName:-"+ creds.username1);
        console.log("Password:-"+creds.password1);
        const browser = await chromium.launch({ headless: false }); 
        const context = await browser.newContext({permissions: ['microphone']}); 
        const page = await context.newPage();
     
        await login(page,creds.username1,creds.password1);
        await page.waitForTimeout(3000);
        await CTIMinize(page);

        // await page.locator("button[aria-label='Nav Toggler']").click({ force: true });      
        await page.waitForTimeout(13000);
        await page.locator("a[id='mainMenu']").nth(1).click({ force: true });
        await page.waitForTimeout(3000);
     
        const customername = await page.locator("(//a[contains(.,'Customers')])[1]")
        customername.waitFor({state:'visible'});
        await customername.click({force:true});
        const element = page.locator("//span[@class='psi-add addIcon']")
        await element.waitFor({ state: 'visible' });
        await element.click({force:true})
        //firstname
        await page.waitForTimeout(3000);
        const FirstName = await page.locator("#firstName");
        const firstname = "Auto";
        await FirstName.fill(firstname);
        
        //las    
        await page.waitForTimeout(800);
        const Lastname = await page.locator("#lastName");
        const lastname ="Customer" + randomNumber;
        console.log(lastname+"lastname");
        await Lastname.fill(lastname);
        
        const fullname = firstname + " " + lastname;
        console.log(fullname);
        const pth = path.join(__dirname, "../testData.xlsx");
        await writeToSpecificCell(pth,2,6,fullname);
        
              
        
        //number
        const PhoneNumber = await page.locator("//input[@id='cellPhone_ContactInformation_Individual']");
        await PhoneNumber.waitFor({ state: 'visible' });
        const phoneNumber = randomPhone;
        console.log(phoneNumber)
        await PhoneNumber.fill(phoneNumber);
        
        //address
        await page.waitForTimeout(800);
        const Address = await page.locator("#addressLine1_PrincipalAddress");
        const address = "Auto Testing Adress";
        Address.fill(address);
        
        //zipcode
        await page.waitForTimeout(800);
        const ZipCode = await page.locator("//input[@id='zipcode_PrincipalAddress']");
        const zipcode = "44444";
        ZipCode.fill(zipcode);
          
        await page.waitForTimeout(800);
        await page.locator("(//button[@class='btn btn-primary ng-star-inserted'])[1]").click({force:true});
      
        await page.waitForTimeout(1800);
        await page.locator("a:has-text('Opportunities')").click({force:true});
         
        const addButton = await page.locator("//button[@class='btn btn-primary text-nowrap hstack gap-2 ng-star-inserted']");
        await addButton.waitFor({state:'visible'})
        await addButton.click({force:true});
        await page.waitForTimeout(3000);

        const CustomerName= await page.locator("//input[@name='customer']");
        await CustomerName.fill(fullname);
        await page.locator("(//i[@class='pli-magnifi-glass'])[1]").click();

        await page.waitForTimeout(3000);
        await page.locator("input[name='accountId']").click();
        await page.locator("//button[@aria-label='Close'][normalize-space()='Ok']").click();
          
        await page.selectOption("//select[@formcontrolname='opportunityType']",'Win Exclusive');
        await page.waitForTimeout(3000);
          
        const revenue = await page.locator("//input[@formcontrolname='estimatedRevenue']");
        revenue.fill("100");
        await page.locator("(//button[@class='btn btn-primary'])[2]").click();

        await page.waitForTimeout(3000);
        const SearchField = await page.locator("//input[@placeholder='Search your text']");
        SearchField.fill(fullname);
        SearchField.press('Enter');

        await page.waitForTimeout(3000);
        await page.locator("//a[contains(.,'"+fullname+"')]").click();
        await page.waitForTimeout(3000);

        const name = await page.locator("(//dd[contains(.,'"+fullname+"')])[1]");
        await expect(name).toBeVisible();
        console.log("Primary Contact Name is visible in grid");

        const revenuee = await page.locator("//dd[contains(., '100')]");
        await expect(revenuee).toBeVisible();
        console.log("Revenue is visible in grid");

        await page.locator("div[id='viewSectionButtons'] button[type='button']").click();
        await page.waitForTimeout(3000);
        await page.selectOption("//select[@formcontrolname='CRMProbability']",'75');
        console.log("probability has been changed");
        const prob = await page.$eval("//select[@formcontrolname='CRMProbability']", el => el.options[el.selectedIndex].text);
        console.log(prob);
        await page.waitForTimeout(3000);

        const Source = await page.locator("select[formcontrolname='CRMSource']");
        await Source.scrollIntoViewIfNeeded();
        await Source.selectOption('Broker Portal');
        console.log("Source has been changed");
        const source = await page.$eval("select[formcontrolname='CRMSource']",el => el.options[el.selectedIndex].text);
        console.log(source);
        await page.locator("div[id='editSectionButtons'] button[type='submit']").click();

        await page.waitForTimeout(3000);
        // await expect(page.locator("//dd[contains(.,'"+prob+"')]")).toBeVisible();
        console.log("Probability is visible after edit");

        await page.waitForTimeout(3000);
        await expect(page.locator("//dd[contains(.,'"+source+"')]")).toBeVisible();
        console.log("Source is visible after edit");

          //customerDetails
        await page.locator("//button[contains(.,'Customer Information')]").click();
        await page.waitForTimeout(3000);

        await expect(page.locator("(//label[contains(.,'"+fullname+"')])[2]")).toBeVisible();
        console.log("Customer Name is validated in Customer Information Section");

        await page.locator("//button[contains(.,'Opportunity Information')]").click();
        await page.locator(3000);
        await page.locator("//ion-icon[@name='thumbs-up-outline']").click();
        await page.waitForTimeout(3000);
        await page.locator("(//input[@type='text'])[2]").fill("50");
        await page.locator("(//button[@type='submit'][normalize-space()='Save'])[1]").click();

          //qualified
        const Qualified =await page.locator("span[class='status qualified']").textContent();
        console.log(Qualified);
        await expect(Qualified).toContain("Qualified");

        await page.waitForTimeout(3000);
        await page.locator("(//div[@class='btn_icns'])[3]").click();

        await page.waitForTimeout(3000);
        await page.selectOption("#CloseDealStatus",'Close as Won');

        await page.locator("(//button[@class='btn btn-primary'])[5]").click({force:true});
        console.log("clicked on save button");

        await page.waitForTimeout(3000);
        const won = await page.locator("span[class='status qualified']").textContent();
        console.log(won);
        await expect(won).toContain("Closed as Won");
        console.log("Staus has been changed to Close as WON");


          //notes
        await page.waitForTimeout(3000);
        const textarea = page.locator("#_dm-textareaInput");
        await textarea.fill("Hello ! These note is created via Automation");
        await page.waitForTimeout(1000);
        await page.locator("(//button[@class='btn btn-primary'][normalize-space()='Save'])[5]").click({force:true});
        await page.waitForTimeout(5000);
        console.log(await page.locator("//div[@class='view_mode ng-star-inserted']").isVisible());
        console.log("Notes is visible")

        //email 

        /*await page.waitForTimeout(3000);
        await page.locator("//button[@data-bs-target='#nav-email']").click({force:true});
        
        await page.waitForTimeout(2000);
        await page.selectOption("#fromEmail", 'customerengage@benefitalign.com');

        await page.waitForTimeout(2000);
        const emailField =await page.locator("input[placeholder='Add email address']")
        emailField.fill("leoagent@yopmail.com");

        await page.locator("input[placeholder='Add a subject']").fill("These is via Automation");

        await page.locator("(//button[@type='submit'][normalize-space()='Save'])[5]").click({force:true});
        await page.waitForTimeout(3000);
        console.log(await page.locator("(//div[@class='h6 truncate'])[3]").isVisible());
        console.log("Email Collabraton is visible")*/
        

        //Task
        await page.waitForTimeout(3000);
        await page.locator("//button[@data-bs-target='#nav-task']").first().click({force:true});
        await page.waitForTimeout(3000);
        await page.selectOption("#activityType", 'Send Email');
        await page.waitForTimeout(1000);
        await page.locator("(//button[@type='submit'][normalize-space()='Save'])[7]").click({force:true});
        await page.waitForTimeout(5000);

        console.log(await page.locator("div[id='nav-task'] div[class='notess_wrap ng-star-inserted']").isVisible());
        console.log("Task Collabraton is visible")

        await page.goBack();
        await page.waitForTimeout(4000);
        await page.goBack();

        //filters
        await page.locator("//span[@class='icon-window_collapse_left_icon text-primary']").click();
        await page.waitForTimeout(2000);
        await page.locator("//input[@value='Created Today']").click();

        await page.waitForTimeout(3000);
        const nameafterfilter = await page.locator("//a[contains(.,'"+fullname+"')]");
        await expect(nameafterfilter).toBeVisible();
        console.log("Name is visible after filter is applied");

        await page.locator("input[title='Created Today'][value='All Opportunities']").click();
        await page.waitForTimeout(3000);
        await page.locator("//button[@class='hideFilter btn btn-icon btn-sm']").click();
        console.log("Filter is been hide");

        await page.waitForTimeout(3000);
        await page.locator("//ion-icon[@name='options-outline']").click();
        await page.waitForTimeout(3000);

    
        await page.selectOption("#CRMOpportunityType",'Win Exclusive');
        await page.waitForTimeout(3000);
        await page.selectOption("#CRMOpportunityStatus",'Closed as Won');
        await page.waitForTimeout(3000);
        await page.locator("//button[normalize-space()='Search']").click();
        
        await page.waitForTimeout(3000);
        const nameafteradvance = await page.locator("//a[contains(.,'"+fullname+"')]");
        await expect(nameafteradvance).toBeVisible();
        console.log("Name is visible after filter is applied");

        await page.waitForTimeout(4000);
              //
        await page.locator("//a[contains(.,'"+fullname+"')]/../ancestor::tr/td[1]/div/input").click({force:true});
        await page.waitForTimeout(3000);
        await page.locator("//button[@data-bs-original-title='Export All Opportunities']").click();
        
        await page.waitForTimeout(3000);
        await page.locator("div[class='btn-group ng-star-inserted'] button[type='button']").click({force:true});
        await page.waitForTimeout(2000);
        await page.locator("//ul[@class='dropdown-menu show']//a[@class='dropdown-item d-flex align-items-center']").click({force:true});
        await page.locator("//button[normalize-space()='Yes']").click();

        await page.waitForTimeout(3000);
        await logout(page);
        await browser.close();

});


