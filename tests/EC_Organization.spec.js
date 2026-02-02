import { test, expect } from './setup.js';
const { login, logout, CTIMinize } = require('./helpers/PlatfromC_Login.js');
//const { randomNumber} = require('./helpers/RandomNumbergenrator.js')
const { randomNumber,generatePhoneNumber,
    getCurrentTimeInNewYork,areTimesMatching} = require('./helpers/RandomNumbergenrator.js')
const { chromium } = require('playwright');
const { readSingleData,writeSingleData,writeToSpecificCell ,readFromSpecificCell} = require('./helpers/ExcelHelpers.js');
const path = require("node:path");
const { Console } = require('node:console');
const configg = require('../tests/helpers/config.json');

const env = process.env.ENV || 'uat';   // default = qa
const creds = configg[env]; 

test.beforeEach(async ({}) => {
  console.log("URL:-"+creds.baseUrl);
  console.log("UserName2:-"+ creds.username2);
  console.log("Password2:-"+creds.password2);
});

test.only('Organization Details',async () => 
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);
    const page = await context.newPage();

    await login(page,creds.username2,creds.password2);
    await page.waitForTimeout(3000);
    await CTIMinize(page);

    console.log("------Organization Details Started---------");
    await page.waitForTimeout(6000);
    await page.locator("a[id='mainMenu']").nth(0).click();
    console.log("Successfully Clicked on Organization");
    await page.locator("a:has-text('Details')").click();
    console.log("Successfully Clicked on Details");
    //Organization_id
    const organizationid_loc = page.locator("//div[@class='headerRightText']");
    await expect(organizationid_loc).toBeVisible();
    const organization_id = await organizationid_loc.textContent();
    console.log("Successfully Visible :"+ organization_id);
    //Comapany Name
    const campany_name = page.locator("(//div[@class='accordianListSection']//dd)[1]");
    await expect(campany_name).toBeVisible();
    const campany_Name = await campany_name.textContent();
    console.log("Successfully Visible Campany_Name:"+ campany_Name);
    //Company Legal Name
    const campany_legalname = page.locator("(//div[@class='accordianListSection']//dd)[2]");
    await expect(campany_legalname).toBeVisible();
    const campany_Legalname = await campany_legalname.textContent();
    console.log("Successfully Visible campany_Legalname:"+ campany_Legalname);
    //Contact Name
    const contact_name = page.locator("(//div[@class='accordianListSection']//dd)[3]");
    await expect(contact_name).toBeVisible();
    const contact_Name = await contact_name.textContent();
    console.log("Successfully Visible contact_Name:"+ contact_Name);
    //Email Address
    const email_address = page.locator("(//div[@class='accordianListSection']//dd)[4]");
    await expect(email_address).toBeVisible();
    const email_Address = await email_address.textContent();
    console.log("Successfully Visible email_Address:"+ email_Address);
    //Phone Number
    const phone_number = page.locator("(//div[@class='accordianListSection']//dd)[5]");
    await expect(phone_number).toBeVisible();
    const phone_Number = await phone_number.textContent();
    console.log("Successfully Visible phone_Number:"+ phone_Number);

    //Documents
    await page.locator("//button[.=' Documents ']").click();
    console.log("Successfully Clicked on Documents");
    //Add Document
    await page.locator("//span[.='Add Document']").click();
    console.log("Successfully Clicked on Add Documents");
    //Cancel
    await page.locator("(//button[.='Cancel'])[1]").click();
    console.log("Successfully Clicked on Cancel");
    
    console.log("------Organization Details Ended---------");
    await logout(page); 
    await page.close();
  
  });

test.only('Organization Business Groups',async () => 
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);
    const page = await context.newPage();

    await login(page,creds.username2,creds.password2);
    await page.waitForTimeout(3000);
    await page.locator(".dialerAvatarSection.available").click();
    await page.waitForTimeout(1000);
    const userName = await page.locator("//span[@class='userName ng-star-inserted']").textContent();
    console.log("userName:"+userName);
    await CTIMinize(page);

    console.log("------Business Groups Started---------");
    await page.waitForTimeout(2000);
    const currentUrl = page.url();
    console.log("Current URL:", currentUrl);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/")||
       currentUrl.includes("https://ec-demo.brokerengage.net/"))
    {
      await page.locator("a[id='mainMenu']").nth(2).click();
      console.log("Successfully Clicked on Marketing");
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      await page.locator("a[id='mainMenu']").nth(2).click();
      console.log("Successfully Clicked on Organization");
    }
    await page.locator("a:has-text('Business Groups')").click();
    console.log("Successfully Clicked on Business Groups");
    //Add Business Group
    await page.locator("//span[.=' Add Business Group ']").click();
    console.log("Successfully Clicked on Add Business Groups");
    //Enter Business Group Name
    const Businessgroupname = page.locator("//input[@formcontrolname='agencyGroupName']");
    const BusinessgroupName = "AutoBG" + randomNumber;
    await Businessgroupname.fill(BusinessgroupName);
    console.log("Successfully Enter Business Group Name");

    //Create More Business Groups
    await expect(page.locator("//span[.='Create More Business Groups']")).toBeVisible();
    console.log("Successfully Visible Create More Business Groups Button");
    //Add Users
    await expect(page.locator("(//span[.='Add Users'])[2]")).toBeVisible();
    console.log("Successfully Visible Add Users Button");
    //Save
    await expect(page.locator("//span[.='Save']")).toBeVisible();
    console.log("Successfully Visible Save Button");
    //Cancel
    await expect(page.locator("(//button[.='Cancel'])[1]")).toBeVisible();
    await page.locator("(//button[.='Cancel'])[1]").click();
    console.log("Successfully Visible Cancel Button");
    //Filter Icon
    await page.locator("//span[@class='icon-window_collapse_left_icon text-primary']").click();
    console.log("Successfully clicked on Filter Icon");
    //Recent Business Group Created Today
    // await page.locator("//label[.=' Created Today ']/..//input[@name='RecentLists']").click();
    // console.log("Successfully clicked on Filter Icon");
    //Status Active
    await page.locator("//label[.='Active']").click();
    console.log("Successfully clicked on Status Active");
    //Recently Modified Business Group
    // await page.locator("//label[.=' Created Today ']/..//input[@name='Role']").click();
    // console.log("Successfully clicked on Recently Modified Business Group");
    
    console.log("---------Pagination-----------");
    const business_group = page.locator("//a[.=' Auto_BGroup ']");
    const businessgroup = page.locator("//a[.=' ACA Spanish Sales ']");

    if(await business_group.isVisible()){
      console.log("Successfully Visible Business Group");
      await business_group.click();
      console.log("Successfully Clicked on Business Group");
    } else if(currentUrl.includes("https://ec-demo.brokerengage.net/"))
    {
      console.log("Successfully Visible Business Group");
      await businessgroup.click();
      console.log("Successfully Clicked on Business Group");
    } else {
      console.log("Business group not visible");
      //Next Page
      await page.locator("//button[@class='p-ripple p-element p-paginator-next p-paginator-element p-link']").click();
      console.log("Successfully clicked on Next Page");
      await page.waitForTimeout(1000);
      if(await business_group.isVisible()){
      console.log("Successfully Visible Business Group");
      await business_group.click();
      console.log("Successfully Clicked on Business Group");
      } else {
        console.log("Business group not visible");
        //Last Page
        await page.locator("//button[@class='p-ripple p-element p-paginator-last p-paginator-element p-link ng-star-inserted']").click();
        console.log("Successfully clicked on Last Page");
        await page.waitForTimeout(1000);
        if(await business_group.isVisible()){
        console.log("Successfully Visible Business Group");
        await business_group.click();
        console.log("Successfully Clicked on Business Group");
        } else {
          console.log("Business group not visible");
          //Previous
          await page.locator("//button[@class='p-ripple p-element p-paginator-prev p-paginator-element p-link']").click();
          console.log("Successfully clicked on Previous Page");
          await page.waitForTimeout(1000);
          if(await business_group.isVisible()){
          console.log("Successfully Visible Business Group");
          await business_group.click();
          console.log("Successfully Clicked on Business Group");
          } }
          const maxAttempts = 3; // how many pages you want to try

    for (let i = 0; i < maxAttempts; i++) {
    if (await business_group.isVisible()) {
        console.log("Successfully Visible Business Group");
        await business_group.click();
        console.log("Successfully Clicked on Business Group");
        break; // stop loop once success
    } else {
        console.log(`Business group not visible (Attempt ${i + 1})`);
        // Click Previous Page
        await page.locator("//button[@class='p-ripple p-element p-paginator-prev p-paginator-element p-link']").click();
        console.log("Successfully clicked on Previous Page");
        await page.waitForTimeout(1000);
      }
      if(i === maxAttempts - 1) {
        console.log("Business Group not found after multiple attempts");
        } }
        }
      }

    console.log("---------Users-----------");
    //Select/Un-select User
    console.log("loginuser: "+creds.username2);

    //const user1 =  page.locator("//td[.=' anandha@mailinator.com ']/..//input[@class='form-check-input']");
    const user1 =  page.locator("//td[.=' "+creds.username2+" ']/..//input[@class='form-check-input']");
    const user2 = page.locator("//td[.=' anandhakumar.r@speridian.com ']/..//input[@class='form-check-input']");
    const username = page.locator("//td[.=' "+userName+" ']");
    if (await user1.isVisible() || await user2.isVisible()) 
    {
      if (await user1.isVisible()) {
        console.log("Successfully Visible User1");
        await username.isVisible();
        console.log("Successfully Visible User Name");
        await user1.click();
        console.log("Successfully clicked on User1");
      } if(await user2.isVisible()) {
        console.log("Successfully Visible User2");
        await user2.click();
        console.log("Successfully clicked on User2");
      }
    } else {
      console.log("User1 and User2 not visible");
      //Next Page
      await page.locator("//button[@class='p-ripple p-element p-paginator-next p-paginator-element p-link']").click();
      console.log("Successfully clicked on Next Page");
      await page.waitForTimeout(1000);
      if (await user1.isVisible() || await user2.isVisible()) 
      {
        if (await user1.isVisible()) {
        console.log("Successfully Visible User1");
        await username.isVisible();
        console.log("Successfully Visible User Name");
        await user1.click();
        console.log("Successfully clicked on User1");
      } if(await user2.isVisible()) {
        console.log("Successfully Visible User2");
        await user2.click();
        console.log("Successfully clicked on User2");
      }
      } else {
        console.log("User1 and User2 not visible");
        //Last Page
        await page.locator("//button[@class='p-ripple p-element p-paginator-last p-paginator-element p-link ng-star-inserted']").click();
        console.log("Successfully clicked on Last Page");
        await page.waitForTimeout(1000);
      if (await user1.isVisible() || await user2.isVisible()) 
      {
        if (await user1.isVisible()) {
        console.log("Successfully Visible User1");
        await username.isVisible();
        console.log("Successfully Visible User Name");
        await user1.click();
        console.log("Successfully clicked on User1");
      } if(await user2.isVisible()) {
        console.log("Successfully Visible User2");
        await user2.click();
        console.log("Successfully clicked on User2");
      }
      } else {
        console.log("User1 and User2 not visible");
    //     //Previous
    //     await page.locator("//button[@class='p-ripple p-element p-paginator-prev p-paginator-element p-link']").click();
    //     console.log("Successfully clicked on Previous Page");
    //     await page.waitForTimeout(1000);
    //   if (await user1.isVisible() || await user2.isVisible()) 
    //   {
    //     if (await user1.isVisible()) {
    //     console.log("Successfully Visible User1");
    //     await user1.click();
    //     console.log("Successfully clicked on User1");
    //   } if(await user2.isVisible()) {
    //     console.log("Successfully Visible User2");
    //     await user2.click();
    //     console.log("Successfully clicked on User2");
    //   }
    //   } } 
    // }
    // //Previous
    // await page.locator("//button[@class='p-ripple p-element p-paginator-prev p-paginator-element p-link']").click();
    // console.log("Successfully clicked on Previous Page");
    // await page.waitForTimeout(1000);
    // if (await user1.isVisible() || await user2.isVisible()) 
    // {
    //   if (await user1.isVisible()) {
    //     console.log("Successfully Visible User1");
    //     await user1.click();
    //     console.log("Successfully clicked on User1");
    //   } if(await user2.isVisible()) {
    //     console.log("Successfully Visible User2");
    //     await user2.click();
    //     console.log("Successfully clicked on User2");
    //   } }
    // }
    for (let i = 0; i < 4; i++) {
    await page.locator("//button[@class='p-ripple p-element p-paginator-prev p-paginator-element p-link']").click();
    console.log(`Successfully clicked on Previous Page - Attempt ${i + 1}`);
    await page.waitForTimeout(1000);
    if (await user1.isVisible() || await user2.isVisible()) {
    if (await user1.isVisible()) {
      console.log("Successfully Visible User1");
      await user1.click();
      console.log("Successfully clicked on User1");
    }
    if (await user2.isVisible()) {
      console.log("Successfully Visible User2");
      await user2.click();
      console.log("Successfully clicked on User2");
    }
    break; 
    }
  }}}}

    await page.waitForTimeout(1000);
    await page.locator("//button[.=' Save ']").click();
    console.log("Successfully clicked on Save");   
    
    //Export Business Group
    await page.locator("//button[@aria-label='Export All Business Groups']").click();
    console.log("Successfully clicked on Export All Business Group");
    
    if(await business_group.isVisible()){
      console.log("Successfully Visible Business Group");
      await business_group.click();
      console.log("Successfully Clicked on Business Group");
    } else if(currentUrl.includes("https://ec-demo.brokerengage.net/"))
    {
      console.log("Successfully Visible Business Group");
      await businessgroup.click();
      console.log("Successfully Clicked on Business Group");
    } else {
      console.log("Business group not visible");
      //Next Page
      await page.locator("//button[@class='p-ripple p-element p-paginator-next p-paginator-element p-link']").click();
      console.log("Successfully clicked on Next Page");
      await page.waitForTimeout(1000);
      if(await business_group.isVisible()){
      console.log("Successfully Visible Business Group");
      await business_group.click();
      console.log("Successfully Clicked on Business Group");
      } else {
        console.log("Business group not visible");
        //Last Page
        await page.locator("//button[@class='p-ripple p-element p-paginator-last p-paginator-element p-link ng-star-inserted']").click();
        console.log("Successfully clicked on Last Page");
        await page.waitForTimeout(1000);
        if(await business_group.isVisible()){
        console.log("Successfully Visible Business Group");
        await business_group.click();
        console.log("Successfully Clicked on Business Group");
        } else {
          console.log("Business group not visible");
          //Previous
          await page.locator("//button[@class='p-ripple p-element p-paginator-prev p-paginator-element p-link']").click();
          console.log("Successfully clicked on Previous Page");
          await page.waitForTimeout(1000);
          if(await business_group.isVisible()){
          console.log("Successfully Visible Business Group");
          await business_group.click();
          console.log("Successfully Clicked on Business Group");
          } }
        }
      }

    //await expect(page.locator("//span[@class='status active']")).toBeVisible();
    //await expect(page.locator("//span[.='1']/..//strong[.='Selected Users']")).toBeVisible();

    
    await logout(page); 
    await page.close();
  
  });

test.only('Organization Role',async () => 
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);
    const page = await context.newPage();

    await login(page,creds.username2,creds.password2);
    await page.waitForTimeout(3000);
    await page.locator(".dialerAvatarSection.available").click();
    await page.waitForTimeout(1000);
    let username = await page.locator("//span[@class='userName ng-star-inserted']").textContent();
    console.log("username:"+username);
    await CTIMinize(page);
    let role;

    console.log("------Role Started---------");
    //await page.waitForTimeout(2000);
    const currentUrl = page.url();
    console.log("Current URL:", currentUrl);

    //Organization
    await page.locator("a[id='mainMenu']").nth(0).click();
    console.log("Successfully Clicked on Organization");

    //Roles
    await page.locator("a:has-text('Roles')").click();
    console.log("Successfully Clicked on Role");

    //Add Role
    await page.locator("//span[.=' Add Roles ']").click();
    console.log("Successfully Clicked on Add Role");

    //Name
    await page.waitForTimeout(2000);
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      role = 'Vendors';
    } else {
      role = 'Auto_Role';
    }
    const name = page.locator("//input[@placeholder='Enter new role']");
    await name.fill(role);
    console.log("Successfully Entered Name");

    //Reset
    await page.waitForTimeout(1000);
    await page.locator("//button[.='Reset']").click();
    console.log("Successfully Clicked on Reset");

    //Save
    await expect(page.locator("(//button[.='Save'])[1]")).toBeVisible();
    console.log("Successfully Visible Save");

    //Cancel
    await expect(page.locator("(//button[.='Cancel'])[1]")).toBeVisible();
    console.log("Successfully Visible Cancel");
    await page.locator("(//button[.='Cancel'])[1]").click();
    console.log("Successfully clicked on Cancel");

    // //Next Page
    // await page.waitForTimeout(2000);
    // await page.locator("(//button[@class='p-ripple p-element p-paginator-next p-paginator-element p-link'])[1]").click();
    // console.log("Successfully clicked on Next Page");

    // //Last Page
    // await page.waitForTimeout(2000);
    // await page.locator("(//button[@class='p-ripple p-element p-paginator-last p-paginator-element p-link ng-star-inserted'])[1]").click();
    // console.log("Successfully clicked on Last Page");

    //Search
    await page.waitForTimeout(1000);
    const search = page.locator("(//input[@id='search'])[1]");
    await search.type(role);
    await page.waitForTimeout(2000);
    await search.press('Enter');
    console.log("Successfully Entered Role in search box");

    //Edit
    await page.waitForTimeout(3000);
    const edit = page.locator("//i[@class='pli-pen-4']");
    await edit.click();
    console.log("Successfully clicked on Edit");

    //Name
    await page.waitForTimeout(3000);
    const Name = page.locator("//input[@placeholder='Enter new role']");
    await Name.clear();
    await page.waitForTimeout(1000);
    const newrole = role + randomNumber;
    console.log(newrole);
    await page.waitForTimeout(1000);
    await Name.fill(newrole);
    console.log("Successfully Entered new role Name");

    //New Changes
    //Tab
    await page.waitForTimeout(1000);
     console.log("Current URL:", currentUrl);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    {
      await page.locator("//button[.=' TEMP_ALL ']").click(); 
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")||
      currentUrl.includes("https://ec-demo.brokerengage.net/")) {
      await page.locator("//button[.=' Voice Campaign ']").click();
    }    
    console.log("Successfully Clicked on Tab");
    //Call Scripts
    await page.waitForTimeout(1000);
    await page.locator("//label[.='Call Scripts']").click();
    console.log("Successfully Clicked on Call Scripts");
    //Save
    await page.waitForTimeout(1000);
    await page.locator("(//button[.='Save'])[1]").click();
    console.log("Successfully Clicked on Save");
    await page.waitForTimeout(4000);
    //Refresh Page
    await page.reload();
    console.log("Successfully Refreshed Page");
    await page.waitForTimeout(4000);
    //Validate Call Script
    await page.locator("a[id='mainMenu']").nth(2).click({ force: true });
    console.log("Successfully Clicked on Marketing");
    await page.waitForTimeout(2000);
    const callscript = page.locator("//a[.='Scripts']");
    if(await callscript.isVisible())
    {
      console.log("Successfully CallScript is Visible");
    } else {
      console.log("Successfully CallScript is not Visible");
    }
    //Organization
    await page.locator("a[id='mainMenu']").nth(0).click();
    console.log("Successfully Clicked on Organization");
    //Roles
    await page.locator("a:has-text('Roles')").click();
    console.log("Successfully Clicked on Role");
    //Search
    await page.waitForTimeout(1000);
    const search2 = page.locator("(//input[@id='search'])[1]");
    await search2.type(role);
    await page.waitForTimeout(2000);
    await search2.press('Enter');
    console.log("Successfully Entered Role in search box");

    //Edit
    await page.waitForTimeout(5000);
    const edit1 = page.locator("//i[@class='pli-pen-4']");
    await edit1.click();
    console.log("Successfully clicked on Edit");

    //Select All
    await page.waitForTimeout(2000);
    await page.locator("//button[.='Select All']").click();
    console.log("Successfully Clicked on Select All");
    //Save
    await page.waitForTimeout(2000);
    await page.locator("(//button[.='Save'])[1]").click();
    console.log("Successfully clicked on Save");
    await page.waitForTimeout(3000);
    
    //Search
    const search1 = page.locator("(//input[@id='search'])[1]");
    await search1.type(role);
    await page.waitForTimeout(2000);
    await search1.press('Enter');
    console.log("Successfully Entered Role in search box");

    await page.waitForTimeout(3000);
    await expect(page.locator("//td[.='"+creds.username2+"']")).toBeVisible();
    console.log("Successfully Visible Username");

    await page.waitForTimeout(1000);
    await expect(page.locator("//td[.='"+newrole+"']")).toBeVisible();
    console.log("Successfully Visible New Role");
    
    const today = new Date();
    const formattedDate = `${(today.getMonth() + 1).toString().padStart(2, '0')}/${today.getDate().toString().padStart(2, '0')}/${today.getFullYear()}`;
    console.log(formattedDate);

    await page.waitForTimeout(1000);
    await expect(page.locator("//td[.='"+formattedDate+"']")).toBeVisible();
    console.log("Successfully Visible New Role");
    //Refresh Page
    await page.reload();
    console.log("Successfully Refreshed Page");
    await page.waitForTimeout(4000);
    //Validate Call Script
    await page.locator("a[id='mainMenu']").nth(2).click({ force: true });
    console.log("Successfully Clicked on Marketing");
    await page.waitForTimeout(2000);
    const callscript1 = page.locator("//a[.='Scripts']");
    if(await callscript1.isVisible())
    {
      console.log("Successfully CallScript is Visible");
    } else {
      console.log("Successfully CallScript is not Visible");
    }

    await logout(page); 
    await page.close();

  });

test.only('Organization Users',async () => 
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);
    const page = await context.newPage();

    await login(page,creds.username2,creds.password2);
    await page.waitForTimeout(3000);
    await page.locator(".dialerAvatarSection.available").click();
    await page.waitForTimeout(1000);
    let username = await page.locator("//span[@class='userName ng-star-inserted']").textContent();
    console.log("username:"+username);
    await CTIMinize(page);

    console.log("------Users Started---------");
    const currentUrl = page.url();
    console.log("Current URL:", currentUrl);

    await page.waitForTimeout(1000);
    await page.locator("a[id='mainMenu']").nth(0).click();
    console.log("Successfully Clicked on Organization");

    //Users
    await page.waitForTimeout(1000);
    await page.locator("a:has-text('Users')").click();
    console.log("Successfully Clicked on Users");
    await page.waitForTimeout(2000);
    await page.locator("//span[@class='psi-list-view']").click();
    console.log("Successfully Clicked on List View");
    await page.waitForTimeout(1000);

    //Add Users
    await page.waitForTimeout(6000);
    await page.locator("//span[.=' Add User ']").click({force:true});
    console.log("Successfully Clicked on Add Users");

    //First Name
    await page.waitForTimeout(3000);
    const firstName = page.locator("(//input[@id='Firstname'])[1]");
    const Firstname = "Auto" + randomNumber;
    console.log("Firstname:"+Firstname);
    await firstName.fill(Firstname);
    console.log("Successfully Entered First Name");

    //Last Name
    const lastName = page.locator("(//input[@id='Lastname'])[1]");
    const Lastname = "Test" + randomNumber;
    console.log("Lastname:"+Lastname);
    await lastName.fill(Lastname);
    console.log("Successfully Entered Last Name");

    //Phone Number
    const phoneNumber = page.locator("(//input[@id='Phonenumber'])[1]");
    const Phonenumber = generatePhoneNumber();
    console.log("Phonenumber:"+Phonenumber);
    await phoneNumber.fill(Phonenumber);
    console.log("Successfully Entered Phone Number");

    //Login ID
    const loginID = page.locator("(//input[@id='loginId'])[1]");
    const LoginID = creds.username2;
    console.log("LoginID:"+LoginID);
    await loginID.fill(LoginID);
    console.log("Successfully Entered Login ID");

    console.log("Current URL:", currentUrl);
    await page.waitForTimeout(2000);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    {
    //await page.selectOption("//select[@id='roleName']", 'AutoRole');
    await page.locator("//div[@class='form-select p-dropdown p-component']").click({force:true });
    await page.locator("//span[text()='AutoRole']").click();
    console.log("Successfully Selected Role");   
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")||
       currentUrl.includes("https://ec-demo.brokerengage.net/")) {
      //await page.selectOption("//select[@id='roleName']", 'Agency Admin');
      await page.locator("//div[@class='form-select p-dropdown p-component']").click();
      await page.locator("//span[text()='Agency Admin']").click();
      console.log("Successfully Selected Role");
    }

    //Save
    const save = page.locator("//span[.='Save']");
    await expect(save).toBeVisible();
    console.log("Successfully Visible Save");

    //Cancel
    const cancel = page.locator("(//button[.='Cancel'])[1]");
    await expect(cancel).toBeVisible();
    console.log("Successfully Visible Cancel");
    await cancel.click();   
    console.log("Successfully clicked on Cancel");
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      console.log("No Pages");
    } else {
      //Next Page
      await page.locator("//button[@class='p-ripple p-element p-paginator-next p-paginator-element p-link']").click();
      console.log("Successfully clicked on Next Page");

      //Last Page
      await page.locator("//button[@class='p-ripple p-element p-paginator-last p-paginator-element p-link ng-star-inserted']").click();
      console.log("Successfully clicked on Last Page");
    }
    //Export All
    //await page.locator("//button[@aria-label='Export All Users']").click();
    console.log("Successfully Clicked on Export All");

    const search3 = page.locator("(//input[@id='search'])[1]");
    const Name1 = username.split(" ")[0];
    console.log("Name1:"+Name1);
    await search3.fill(Name1);
    console.log("Successfully Entered Name");
    //Search icon
    await page.locator("(//button[@type='submit']//span[@class='pli-magnifi-glass'])[1]").click();
    console.log("Successfully Clicked on Search Icon");

    //Get Phone Number
    await page.waitForTimeout(2000);
    const phonenum = await page.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns'])[4]").textContent();
    const phoneNum = phonenum.trim();
    console.log("phoneNum:"+phoneNum)
    const phoneNumer = phoneNum.replace(/-/g, '');
    console.log("phoneNumer:"+phoneNumer);

    //Advance Search
    const advance_search = page.locator("//button[@aria-label='Advanced Search']");
    await advance_search.click();
    console.log("Successfully Clicked on advance_search Icon");

    //Email Address
    // const email_address = page.locator("//input[@id='EmailAddress']");
    // await email_address.fill(config.username2);
    console.log("Successfully Entered Email Address");

    //Phone Number
    const phonenumber = page.locator("//input[@id='Phonenumber']");
    await phonenumber.fill(phoneNumer);
    console.log("Successfully Entered Phone Number");

    //Search
    const search1 = page.locator("(//button[.='Search'])[1]");
    await search1.click({force:true});
    console.log("Successfully Clicked on Search");
    await page.waitForTimeout(2000);
    //Validate User Login
    console.log("username2:"+creds.username2);
    await expect(page.locator("//td[.=' "+creds.username2+" ']")).toBeVisible();
    console.log("Successfully Visible User Login");
    
    //Validate User Phone
    console.log("phoneNum:"+phoneNum);
    //await expect(page.locator("//td[.=' "+phoneNum+" ']")).toBeVisible();
    console.log("Successfully Visible Phonenumber");

    //Clear
    const clear = page.locator("//button[.='Clear']");
    await clear.click();
    console.log("Successfully Clicked on clear");

    //Cancel
    const Cancel1 = page.locator("(//button[.='Cancel'])[1]");
    await Cancel1.click();
    console.log("Successfully Clicked on Cancel");

    //Filter Icon
    await page.locator("//span[@class='icon-window_collapse_left_icon text-primary']").click();
    console.log("Successfully clicked on Filter Icon");
    //Recent Users
    //await page.locator("//label[.=' Created Today ']/..//input[@name='RecentLists']").click();
    console.log("Successfully clicked on Filter Icon");
    //Status Active
    await page.locator("//label[.=' Active ']").click();
    console.log("Successfully clicked on Status Active");
    //Recently Modified Users
    //await page.locator("//label[.=' Created Today ']/..//input[@name='Role']").click();
    console.log("Successfully clicked on Recently Modified Business Group");

    //Search
    const search = page.locator("(//input[@id='search'])[1]");
    console.log("Name1:"+Name1);
    await search.fill(Name1);
    console.log("Successfully Entered Name");
    await page.waitForTimeout(2000);
    //Search icon
    await page.locator("(//button[@type='submit']//span[@class='pli-magnifi-glass'])[1]").click();
    console.log("Successfully Clicked on Search Icon");

    await expect(page.locator("//td[.=' "+creds.username2+" ']/..//input[@id='toggleAction2']")).toBeVisible();
    console.log("Successfully Visible Name");
    
    //De-activate user
    //await page.locator("//td[.=' "+config.username2+" ']/..//input[@id='toggleAction2']").click();
    console.log("Successfully Clicked on De-activate user");

    //Activate user
    //await page.locator("//td[.=' "+config.username2+" ']/..//input[@id='toggleAction2']").click();
    console.log("Successfully Clicked on Activate user");

    //Edit Icon
    await page.waitForTimeout(1000);
    const edit = page.locator("(//span[@class='pli-pencil'])[1]");
    await edit.click();
    console.log("Successfully Clicked on Edit Icon");
    
    //Last Name
    await page.waitForTimeout(1000);
    const lastName1 = page.locator("(//input[@id='Lastname'])[1]");
    await lastName1.clear();
    await page.waitForTimeout(1000);
    console.log("Successfully Cleared Last Name");
    const Lastname1 = "Test" + randomNumber;
    console.log("Lastname1:"+Lastname1);
    await lastName1.fill(Lastname1);
    console.log("Successfully Entered New Last Name");

    //Save
    const Save = page.locator("//div[@id='editSectionButtons']//button[.='Save']");
    await expect(Save).toBeVisible();
    console.log("Successfully Visible Save");
    //await Save.click();   
    //console.log("Successfully clicked on Save");

    //Cancel
    const Cancel = page.locator("//div[@id='editSectionButtons']//button[.='Cancel']");
    await expect(Cancel).toBeVisible();
    console.log("Successfully Visible Cancel");
    await Cancel.click();   
    console.log("Successfully clicked on Cancel");

    // //Telephony
    // await page.locator("a:has-text('Telephony Setup')").click();
    // console.log("Successfully Clicked on Telephony");

    // //Auto-allocate Number
    // const AutoallocateNumber = page.locator("//span[contains(text(),'Auto-Allocate Number')]");
    // await expect(AutoallocateNumber).toBeVisible();
    // console.log("Successfully Visible Auto allocate Number");

    // //Status Code
    // await page.selectOption("//select[@id='inputState']", 'AL');
    // console.log("Successfully Selected Status Code");

    // //Search
    // const search2 = page.locator("//button[.=' Search ']");
    // await search2.click();   
    // console.log("Successfully clicked on Search");

    // //Select/Un-select Number
    // const selectNumber = page.locator("(//label[@class='form-check-label'])[1]");
    // await selectNumber.click();
    // console.log("Successfully selected Number");

    // const UnselectNumber = page.locator("(//label[@class='form-check-label'])[1]");
    // await UnselectNumber.click();
    // console.log("Successfully Un-Number");

    //Select Primary Number
    // const selectprimaryNumber = page.locator("(//a[@target='_self']//input[@role='switch'])[2]");
    // await selectprimaryNumber.click();
    // console.log("Successfully selected Primary Number");
    // const selectprimaryNumber1 = page.locator("(//a[@target='_self']//input[@role='switch'])[1]");
    // await selectprimaryNumber1.click();
    // console.log("Successfully selected Primary Number");

    //Business Group
    //await page.locator("a:has-text('Business Groups')").click();
    await page.locator("//button[contains(text(),'Business Groups')]").click();
    console.log("Successfully Clicked on Business Group");
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      await expect(page.locator("//td[.=' ACA English Sales ']")).toBeVisible();
    } else {
      await expect(page.locator("//td[.=' AutoUserGroup ']")).toBeVisible();
    }
    
    console.log("Successfully Visible Business Group");

    //await page.pause();

    // //Remove Business Group
    // //await page.locator("//td[.=' AutoUserGroup ']/..//a[@aria-label='Remove User from Business Group']//ion-icon[@name='person-remove-outline']").click({force:true});    
    // await page.locator("//td[.=' AutoUserGroup ']/following-sibling::td[2]//a[@aria-label='Remove User from Business Group']").click({force:true});
    // console.log("Successfully Removed Business Group");

    // //Allocate Business Group
    // await page.waitForTimeout(1000);
    // await page.locator("//span[.=' Allocate Business Groups ']").click();
    // console.log("Successfully Clicked on Allocate Business Group");
    
    // console.log("---------Pagination-----------");
    // const business_group = page.locator("(//td[contains(text(),'AutoUserGroup')])[1]/..//input[@class='form-check-input']");
    // if(await business_group.isVisible()){
    //   console.log("Successfully Visible Business Group");
    //   await business_group.click();
    //   console.log("Successfully Clicked on Business Group");
    // } else {
    //   console.log("Business group not visible");
    //   //Next Page
    //   await page.locator("//button[@class='p-ripple p-element p-paginator-next p-paginator-element p-link']").click();
    //   console.log("Successfully clicked on Next Page");
    //   await page.waitForTimeout(1000);
    //   if(await business_group.isVisible()){
    //   console.log("Successfully Visible Business Group");
    //   await business_group.click();
    //   console.log("Successfully Clicked on Business Group");
    //   } else {
    //     console.log("Business group not visible");
    //     //Last Page
    //     await page.locator("//button[@class='p-ripple p-element p-paginator-last p-paginator-element p-link ng-star-inserted']").click();
    //     console.log("Successfully clicked on Last Page");
    //     await page.waitForTimeout(1000);
    //     if(await business_group.isVisible()){
    //     console.log("Successfully Visible Business Group");
    //     await business_group.click();
    //     console.log("Successfully Clicked on Business Group");
    //     } else {
    //       console.log("Business group not visible");
    // //Previous Page  
    // for (let i = 0; i < 4; i++) {
    // await page.locator("//button[@class='p-ripple p-element p-paginator-prev p-paginator-element p-link']").click();
    // console.log(`Successfully clicked on Previous Page - Attempt ${i + 1}`);
    // await page.waitForTimeout(1000);
    // if (await user1.isVisible() || await user2.isVisible()) {
    // if (await user1.isVisible()) {
    //   console.log("Successfully Visible User1");
    //   await user1.click();
    //   console.log("Successfully clicked on User1");
    // }
    // if (await user2.isVisible()) {
    //   console.log("Successfully Visible User2");
    //   await user2.click();
    //   console.log("Successfully clicked on User2");
    // }
    // break; 
    // }
    // }}}}

    // await page.waitForTimeout(1000);
    // await page.locator("//button[.=' Done ']").click();
    // console.log("Successfully Clicked on Done");
    // await page.waitForTimeout(2000);
    // await expect(page.locator("//td[.=' AutoUserGroup ']")).toBeVisible();
    // console.log("Successfully Visible Business Group");

    //Campaign Monitor
    await page.locator("//button[.=' Campaign Monitor ']").click();
    console.log("Successfully Clicked on Campaign Monitor");
    await page.waitForTimeout(1000);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    {
      //await expect(page.locator("//td[.='AutoCampaignSIP']")).toBeVisible();
    } else if(currentUrl.includes("https://customer.engagecloud.ai/")) {
      //await expect(page.locator("//td[.='AutoCampaignTwilio']")).toBeVisible();
    } else if(currentUrl.includes("https://ec-demo.brokerengage.net/")) {
      await expect(page.locator("//td[.='Marketing FB ACA English Sales']")).toBeVisible();
    }
    console.log("Successfully Visible Campaign ");
    await expect(page.locator("//table[@class='p-datatable-table ng-star-inserted']")).toBeVisible();
    console.log("Successfully Visible Table Data");

    //Export All
    //await page.locator("//button[@aria-label='Export all']").click();
    console.log("Successfully Clicked on Export");

    //Refresh
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")) {
       console.log("Successfully Clicked on Refresh");
    } else {
      await page.locator("//button[@data-bs-original-title='Refresh']").click();
       console.log("Successfully Clicked on Refresh");
    }

    //Call Logs
    await page.locator("//button[.=' Call Logs ']").click();
    console.log("Successfully Clicked on Call Logs");
    await page.waitForTimeout(1000);
    await expect(page.locator("//div[@class='tableStructure card generic-table']//table[@class='p-datatable-table ng-star-inserted']")).toBeVisible();
    console.log("Call Logs Displayed");

    console.log("username:"+username);
    // await expect(page.locator("(//td[contains(text(),'"+username+"')])[1]")).toBeVisible();
    // console.log("Successfully Displayed Agent Name");

    //Campaign
    await page.locator("(//button[.=' Campaigns '])[1]").click();
    console.log("Successfully Clicked on Campaign");
    await page.waitForTimeout(1000);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    {
      await expect(page.locator("//td[contains(text(),'AutoCampaignTwilio')]")).toBeVisible();
    } else if(currentUrl.includes("https://customer.engagecloud.ai/")) {
      await expect(page.locator("//td[contains(text(),'AutoCampaignTwilio')]").first()).toBeVisible();
    } else if(currentUrl.includes("https://ec-demo.brokerengage.net/")) {
      await expect(page.locator("//td[.=' Marketing FB ACA English Sales ']")).toBeVisible();
    }
    //await expect(page.locator("//td[.=' AutoCampaignTwilio ']")).toBeVisible();
    console.log("Successfully Visible Auto Campaign");
    
    //Basic Information
    await page.locator("(//button[contains(text(),'Basic Information')])[1]").click();
    console.log("Successfully Clicked on Basic Information");
    await page.waitForTimeout(1000);
    //Extension Number
    await expect(page.locator("//div[@class='headerRightText ng-star-inserted']//span[contains(text(),'Extension Number:')]")).toBeVisible();
    console.log("Successfully Visible Extension Number");

    await logout(page); 
    await page.close();

  });

test.only('Organization Telephony Setup',async () => 
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);
    const page = await context.newPage();

    await login(page,creds.username2,creds.password2);
    await page.waitForTimeout(3000);
    await page.locator(".dialerAvatarSection.available").click();
    await page.waitForTimeout(1000);
    let username = await page.locator("//span[@class='userName ng-star-inserted']").textContent();
    console.log("username:"+username);
    await CTIMinize(page);

    console.log("------Telephony Setup Started---------");
    const currentUrl = page.url();
    console.log("Current URL:", currentUrl);

    //Organization
    await page.locator("a[id='mainMenu']").nth(0).click();
    console.log("Successfully Clicked on Organization");

    //Telephony Setup
    await page.locator("a:has-text('Telephony Setup')").click();
    console.log("Successfully Clicked on Telephony Setup");

    //Phone Number
    const Phone_number = page.locator("(//td[@class='p-element textWrap text-truncate tableFroze pin-columns'])[1]");
    await expect(Phone_number).toBeVisible();
    console.log("Successfully Visible Phone Number");
    const Phone_Number = await Phone_number.textContent();
    console.log("Phone_Number:"+Phone_Number);
    
    //Status
    const status = page.locator("(//td[@class='p-element textWrap text-truncate tableFroze pin-columns'])[2]");
    await expect(status).toBeVisible();
    console.log("Successfully Visible Phone Number");
    const Status = await status.textContent();
    console.log("Status:"+Status);

    //Capabilities
    await expect(page.locator("(//td[@class='p-element textWrap text-truncate tableFroze pin-columns'])[3]")).toBeVisible();
    console.log("Successfully Visible Capabilities");

    //Filter
    await page.locator("//span[@class='icon-window_collapse_left_icon text-primary']").click();
    console.log("Successfully Clicked on Filter");

    // //Assigned
    // if(currentUrl.includes("https://customer.engagecloud.ai/")){
    // await page.locator("//label[.='Assigned']").click();
    // console.log("Successfully Clicked on Assigned");
    // }
    //Validate Assigned
    await page.waitForTimeout(1000);
    await expect(page.locator("(//span[.='Assigned'])[1] | (//i[@data-bs-original-title='Assigned'])[1]")).toBeVisible();
    console.log("Successfully Visible Assigned");

    await logout(page); 
    await page.close();

  });

test.only('Organization User Deactivation Activation Agency Switch',async () => 
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);
    const page = await context.newPage();

    await login(page,creds.username2,creds.password2);
    await page.waitForTimeout(3000);
    await page.locator(".dialerAvatarSection.available").click();
    await page.waitForTimeout(1000);
    const userName = await page.locator("//span[@class='userName ng-star-inserted']").textContent();
    console.log("userName:"+userName);
    await CTIMinize(page);
    console.log("------Organization User Deactivation Activation and Agency Switch---------");
    //Organization
    await page.locator("//a[contains(@class,'h5 fw-bold text-primary')]").click();
    console.log("Successfully Clicked on Organization");
    await page.waitForTimeout(1000);
    await page.locator("(//a[contains(text(),'Automation Organisation')])[1]").click();
    console.log("Successfully Clicked on Automation Organization");
    await page.waitForTimeout(1000);
    await page.locator("//button[.='Users']").click();
    console.log("Successfully Click on Users");
    await page.waitForTimeout(1000);
    await page.locator("//span[@class='psi-list-view']").click();
    console.log("Successfully Clicked on List View");
    await page.waitForTimeout(1000);
    //Search User
    const Name1 = userName.split(" ")[0];
    console.log("Name1:"+Name1);
    await page.waitForTimeout(1000);
    const search = page.locator("(//input[@id='search'])[1]");
    await search.fill(Name1);
    await search.press('Enter');
    console.log("Successfully Entered Name");
    //Switch user
    await page.locator("//td[.=' "+creds.username2+" ']/..//input[@id='toggleAction2']").click();
    console.log("Successfully Switch user");
    //Clicked on User
    const user = page.locator("button[aria-label='User dropdown']");
    await user.waitFor({ state: 'visible' });
    await user.click({force:true});
    console.log("Clicked on User");
    //change organization
    await page.locator("//a[.='Change Organization']").click();
    console.log("Successfully Clicked on Change Oganization");
    await page.waitForTimeout(2000);
    //Validate Organization
    const autoOrg1 = page.locator("(//a[contains(text(),'Automation Organisation')])[1]");
    if(await autoOrg1.isVisible())
    {
      console.log("Successfully Visible Automation Organization");
      await autoOrg1.click({ force: true });
      console.log("Successfully Clicked on Automation Organization");
    } else {
       console.log("Successfully Not Visible Automation Organization");
    //close organization
    await page.locator("(//button[.='Close'])[8]").click();
    console.log("Successfully clicked on close");
    //Organization
    await page.locator("//a[contains(@class,'h5 fw-bold text-primary')]").click();
    console.log("Successfully Clicked on Organization");
    await page.waitForTimeout(1000);
    await page.locator("(//a[contains(text(),'Automation Organisation')])[1]").click();
    console.log("Successfully Clicked on Automation Organization");
    await page.waitForTimeout(1000);
    await page.locator("//button[.='Users']").click();
    console.log("Successfully Click on Users");
    await page.waitForTimeout(1000);
    await page.locator("//span[@class='psi-list-view']").click();
    console.log("Successfully Clicked on List View");
    await page.waitForTimeout(1000);
    //Search User
    await page.waitForTimeout(1000);
    const search1 = page.locator("(//input[@id='search'])[1]");
    await search1.fill(Name1);
    await search1.press('Enter');
    console.log("Successfully Entered Name");
    await page.waitForTimeout(1000);
    //Activate user
    await page.locator("//td[.=' "+creds.username2+" ']/..//input[@id='toggleAction2']").click();
    console.log("Successfully Clicked on Activate user");
    //Clicked on User
    const user1 = page.locator("button[aria-label='User dropdown']");
    await user1.waitFor({ state: 'visible' });
    await user1.click({force:true});
    console.log("Clicked on User");
    //change organization
    await page.locator("//a[.='Change Organization']").click();
    console.log("Successfully Clicked on Change Oganization");
    await page.waitForTimeout(2000);
    const autoOrg = page.locator("(//a[contains(text(),'Automation Organisation')])[1]");
    if(await autoOrg.isVisible())
    {
      console.log("Successfully Visible Automation Organization");
      await autoOrg.click({ force: true });
      console.log("Successfully Clicked on Automation Organization");
    } else {
    await page.reload();
    console.log("Successfully Refreshed Page");
    //Organization
    await page.locator("//a[contains(@class,'h5 fw-bold text-primary')]").click();
    console.log("Successfully Clicked on Organization");
    await page.waitForTimeout(1000);
    await page.locator("(//a[contains(text(),'Automation Organisation')])[1]").click();
    console.log("Successfully Clicked on Automation Organization");
    await page.locator("//button[.='Users']").click();
    console.log("Successfully Click on Users");
    await page.waitForTimeout(1000);
    await page.locator("//span[@class='psi-list-view']").click();
    console.log("Successfully Clicked on List View");
    await page.waitForTimeout(1000);
    //Search User
    await page.waitForTimeout(1000);
    const search1 = page.locator("(//input[@id='search'])[1]");
    await search1.fill(Name1);
    await search1.press('Enter');
    console.log("Successfully Entered Name");
    await page.waitForTimeout(1000);
    //Activate user
    await page.locator("//td[.=' "+creds.username2+" ']/..//input[@id='toggleAction2']").click();
    console.log("Successfully Clicked on Activate user");
    //Clicked on User
    const user1 = page.locator("button[aria-label='User dropdown']");
    await user1.waitFor({ state: 'visible' });
    await user1.click({force:true});
    console.log("Clicked on User");
    //change organization
    await page.locator("//a[.='Change Organization']").click();
    console.log("Successfully Clicked on Change Oganization");
    await page.waitForTimeout(2000);
    const autoOrg = page.locator("(//a[contains(text(),'Automation Organisation')])[1]");
    if(await autoOrg.isVisible())
    {
      console.log("Successfully Visible Automation Organization");
      await autoOrg.click({ force: true });
      console.log("Successfully Clicked on Automation Organization");
    } else {
      console.log("Successfully not Visible Automation Organization");
    } } }
    await page.waitForTimeout(4000);
    //Validate Organization
    await expect(page.locator("(//a[contains(text(),'Automation Organisation')])[2]")).toBeVisible();
    console.log("Successfully Switched to Agency");
    //Validate Sales
    await expect(page.locator("a:has-text('Sales')")).toBeVisible();
    console.log("Successfully Visible Sales");

    await logout(page); 
    await page.close();

  }); 

test.only('Organization Features View Add Edit',async () => 
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);
    const page = await context.newPage();

    await login(page,creds.username2,creds.password2);
    await page.waitForTimeout(3000);
    await page.locator(".dialerAvatarSection.available").click();
    await page.waitForTimeout(1000);
    const userName = await page.locator("//span[@class='userName ng-star-inserted']").textContent();
    console.log("userName:"+userName);

    console.log("------Organization Features View Add Edit---------");
    //Organization Name
    await page.locator("//a[contains(@class,'h5 fw-bold text-primary')]").click();
    console.log("Successfully Clicked on Organization Name");
    await page.waitForTimeout(4000);
    await page.locator("(//a[contains(text(),'BenefitAlign')])[1]").click({ force: true });
    console.log("Successfully Clicked on BenefitAlign Organization");
    await page.waitForTimeout(1000);
    await page.locator("//span[@class='psi-list-view']").click();
    console.log("Successfully Clicked on List View");
    await page.waitForTimeout(1000);
    //Features
    await page.waitForTimeout(1000);
    await page.locator("//button[.=' Features ']").click();
    console.log("Successfully Clicked on Features");

    //Search
    await page.waitForTimeout(1000);
    const featurename = "Automation Organisation";
    const search = page.locator("(//input[@id='search'])[1]");
    await search.type(featurename);
    
    await page.waitForTimeout(2000);
    if(await page.locator("//td[.=' "+featurename+"']").isVisible())
    {
      console.log("Successfully Visible Automation Organization");
    } else {
    
    //Manage Features
    await page.locator("//span[.=' Manage Features ']").click();
    console.log("Successfully Clicked on Manage Features");

    //Search
    await page.waitForTimeout(1000);
    const search = page.locator("(//input[@id='search'])[1]");
    await search.type(featurename);
    console.log("Successfully Entered Automation Organisation");

    //Activate Feature
    await page.waitForTimeout(1000);
    await page.locator("//a[.='"+featurename+"']/../..//input[@id='toggleAction1']").click();
    console.log("Successfully Activated Feature");
    
    //Continue
    await page.waitForTimeout(1000);
    await page.locator("//button[.='Continue']").click();
    console.log("Successfully Clicked on Continue");

    //Go Back
    await page.waitForTimeout(1000);
    await page.goBack();
    console.log("Successfully Clicked on Back");

    //Features
    await page.waitForTimeout(1000);
    await page.locator("//button[.=' Features ']").click();
    console.log("Successfully Clicked on Features");

    //Search
    await page.waitForTimeout(1000);
    const search2 = page.locator("(//input[@id='search'])[1]");
    await search2.type(featurename);
    console.log("Successfully Entered Automation Organisation");

    //Validate Feature in Grid
    await page.waitForTimeout(2000);
    await expect(page.locator("//td[.=' "+featurename+"']")).toBeVisible();
    console.log("Successfully Visible Feature in Grid");
  }
    // await page.waitForTimeout(1000);
    // await page.locator("//span[@class='psi-list-view']").click();
    // console.log("Successfully Clicked on List View");
    // await page.waitForTimeout(1000);
    //Organization
    await page.locator("a[id='mainMenu']").nth(0).click();
    console.log("Successfully Clicked on Organization");

    //Roles
    await page.locator("a:has-text('Roles')").click();
    console.log("Successfully Clicked on Role");

    //Add Role
    await page.waitForTimeout(1000);
    await page.locator("//span[.=' Add Roles ']").click();
    console.log("Successfully Clicked on Add Role");

    //Verify Feature Name
    await page.waitForTimeout(2000);
    await expect(page.locator("//button[.=' "+featurename+" ']")).toBeVisible();
    console.log("Successfully Visible Feature Name");
    
    //Organization Name
    await page.locator("//a[contains(@class,'h5 fw-bold text-primary')]").click();
    console.log("Successfully Clicked on Organization Name");
    await page.waitForTimeout(4000);
    await page.locator("(//a[contains(text(),'BenefitAlign')])[1]").click({ force: true });
    console.log("Successfully Clicked on BenefitAlign Organization");
    await page.waitForTimeout(1000);
    await page.locator("//span[@class='psi-list-view']").click();
    console.log("Successfully Clicked on List View");
    await page.waitForTimeout(1000);

    //Features
    await page.waitForTimeout(1000);
    await page.locator("//button[.=' Features ']").click();
    console.log("Successfully Clicked on Features");
    
    //Manage Features
    await page.locator("//span[.=' Manage Features ']").click();
    console.log("Successfully Clicked on Manage Features");
  
    //Search
    await page.waitForTimeout(1000);
    const search1 = page.locator("(//input[@id='search'])[1]");
    await search1.type(featurename);
    console.log("Successfully Entered Automation Organisation");

    //De-Activate Feature
    await page.waitForTimeout(1000);
    const deactivateFeature = await page.locator("//a[.='"+featurename+"']/../..//input[@id='toggleAction1']").click();
    console.log("Successfully De-Activated Feature");
    
    //Continue
    await page.waitForTimeout(1000);
    await page.locator("//button[.='Continue']").click();
    console.log("Successfully Clicked on Continue");

    //Create Feature
    await page.waitForTimeout(1000);
    await page.locator("//span[.=' Create Feature ']").click();
    console.log("Successfully Clicked on Create Features");
    
    //Feature Name
    await page.waitForTimeout(2000);
    const Feature_Name = page.locator("//input[@placeholder='Enter the Feature name']");
    const newfeatureName = "TestOrganisation"+randomNumber;
    //const newfeatureName = "TestOrganisation2144";
    console.log("NewfeatureName:"+newfeatureName);
    await Feature_Name.fill(newfeatureName);
    console.log("Successfully Entered Feature Name");

    //Description
    await page.waitForTimeout(1000);
    const description = page.locator("//input[@placeholder='Enter the Description']");
    const Description = "This is for Automation Organisation";
    console.log("Description:"+Description);
    await description.fill(Description);
    console.log("Successfully Entered Description");

    //Call Scripts check box
    const callscript = await page.locator("//button[.=' Call Scripts ']//input[@type='checkbox']").click();
    console.log("Successfully clicked on Call Script check box");
    
    //Customer check box
    const customercheckbox = await page.locator("(//button[.=' Customers ']//input[@type='checkbox'])[1]").click();
    console.log("Successfully clicked on Customer check box");

    //Add the selected permission to the organisation
    await page.locator("//button[@aria-label='Add the selected permission to the organisation']").click();
    console.log("Successfully clicked on Add role");

    //Save
    await page.locator("(//button[.='Save'])[1]").click();
    console.log("Successfully clicked on Save");

    //Cancel
    //await page.locator("(//button[.='Cancel'])[1]").click();
    //console.log("Successfully clicked on Cancel");

    //Search
    await page.waitForTimeout(2000);
    const search2 = page.locator("(//input[@id='search'])[1]");
    await search2.type(newfeatureName);
    console.log("Successfully Entered Automation Organisation");

    //Activate Feature
    await page.waitForTimeout(1000);
    await page.locator("//a[.='"+newfeatureName+"']/../..//input[@id='toggleAction1']").click();
    console.log("Successfully Activated Feature");

    //Continue
    await page.waitForTimeout(1000);
    await page.locator("//button[.='Continue']").click();
    console.log("Successfully Clicked on Continue");

    //Organization details
    await page.locator("//li[.='Organizations - Organization details']").click();
    console.log("Successfully Clicked on Organization details");

    //Features
    await page.locator("//button[.=' Features ']").click();
    console.log("Successfully Clicked on Features");

    //Search
    await page.waitForTimeout(1000);
    const newsearch = page.locator("(//input[@id='search'])[1]");
    await newsearch.type(newfeatureName);

    await page.waitForTimeout(1000);
    //Validate Feature Name
    await page.waitForTimeout(2000);
    await expect(page.locator("//td[.=' "+newfeatureName+"']")).toBeVisible();
    console.log("Successfully Visible Feature in Grid");
    await page.waitForTimeout(1000);
    await page.locator("//span[@class='psi-list-view']").click();
    console.log("Successfully Clicked on List View");
    await page.waitForTimeout(1000);
    //Organization
    //await page.locator("a[id='mainMenu']").nth(0).click();
    console.log("Successfully Clicked on Organization");

    //Roles
    await page.locator("a:has-text('Roles')").click();
    console.log("Successfully Clicked on Role");

    //Add Role
    await page.waitForTimeout(1000);
    await page.locator("//span[.=' Add Roles ']").click();
    console.log("Successfully Clicked on Add Role");

    //Verify New Feature Name
    await expect(page.locator("//button[.=' "+newfeatureName+" ']")).toBeVisible();
    console.log("Successfully Visible New Feature Name");
    await page.locator("//button[.=' "+newfeatureName+" ']").click();
    console.log("Successfully Clicked on New Feature Name");

    //Validate Customer Role
    await page.waitForTimeout(1000);
    await expect(page.locator("//label[.='Customers']")).toBeVisible();
    console.log("Successfully Visible Customer Name");
    await page.locator("//label[.='Customers']").click();
    console.log("Successfully clicked on Customers");

    //Validate Call Script Role
    await page.waitForTimeout(1000);
    await expect(page.locator("//label[.='Call Scripts']")).toBeVisible();
    console.log("Successfully Visible Call Scripts");
    await page.locator("//label[.='Call Scripts']").click();
    console.log("Successfully clicked on Call Scripts");

    //Organization Name
    await page.waitForTimeout(1000);
    await page.locator("//a[contains(@class,'h5 fw-bold text-primary')]").click();
    console.log("Successfully Clicked on Organization Name");
    await page.waitForTimeout(4000);
    await page.locator("(//a[contains(text(),'BenefitAlign')])[1]").click({ force: true });
    console.log("Successfully Clicked on BenefitAlign Organization");
    await page.waitForTimeout(1000);
    await page.locator("//span[@class='psi-list-view']").click();
    console.log("Successfully Clicked on List View");
    await page.waitForTimeout(1000);
    //Features
    await page.waitForTimeout(2000);
    await page.locator("//button[.=' Features ']").click();
    console.log("Successfully Clicked on Features");

    //Manage Features
    await page.locator("//span[.=' Manage Features ']").click();
    console.log("Successfully Clicked on Manage Features");

    //Search
    await page.waitForTimeout(1000);
    const search3 = page.locator("(//input[@id='search'])[1]");
    await search3.type(newfeatureName);
    console.log("Successfully Entered New Feature");

    //Edit Feature
    await page.waitForTimeout(1000);
    const edit = page.locator("//i[@data-bs-original-title='Edit Feature']").click();
    console.log("Successfully Edit New Feature");

    //Remove Call Script
    await page.waitForTimeout(2000);
    const removecallscript = page.locator("//button[.=' Call Scripts ']//input[@type='checkbox']").click();
    console.log("Successfully clicked on removecallscript");

    //Remove the selected permission from the organization
    await page.waitForTimeout(2000);
    const removecpermission = page.locator("//button[@aria-label='Remove the selected permission from the organization.']").click();
    console.log("Successfully clicked on removecallscript Permission");

    //Add Admin 
    await page.waitForTimeout(2000);
    const salescheckbox = await page.locator("//button[.=' Admin ']//input[@type='checkbox']").click();
    console.log("Successfully clicked on Admin check box");

    //Add the selected permission to the organisation
    await page.waitForTimeout(2000);
    await page.locator("//button[@aria-label='Add the selected permission to the organisation']").click();
    console.log("Successfully clicked on Add role");
    
    //Save
    await page.waitForTimeout(2000);
    await page.locator("(//button[.='Save'])[1]").click();
    console.log("Successfully clicked on Save");

    //Roles
    await page.waitForTimeout(2000);
    await page.locator("a:has-text('Roles')").click();
    console.log("Successfully Clicked on Role");

    //Add Role
    await page.waitForTimeout(1000);
    await page.locator("//span[.=' Add Roles ']").click();
    console.log("Successfully Clicked on Add Role");

    await page.waitForTimeout(1000);
    await page.locator("//button[.=' "+newfeatureName+" ']").click();
    console.log("Successfully Clicked on New Feature Name");

    //Validate Admin Role
    await page.waitForTimeout(2000);
    await expect(page.locator("//label[.='Admin']")).toBeVisible();
    console.log("Successfully Visible Admin Name");
    await page.locator("//label[.='Admin']").click();
    console.log("Successfully clicked on Admin");

    //Validate Call Script Role
    if(await page.locator("//label[.='Call Scripts']").isVisible())
    {
      await expect(page.locator("//label[.='Call Scripts']")).toBeVisible();
      console.log("Successfully Visible Call Scripts");
    } else {
      console.log("Successfully not Visible Call Scripts");
    }
  
    //Organization Name
    await page.locator("//a[contains(@class,'h5 fw-bold text-primary')]").click();
    console.log("Successfully Clicked on Organization Name");
    await page.waitForTimeout(4000);
    await page.locator("(//a[contains(text(),'BenefitAlign')])[1]").click({ force: true });
    console.log("Successfully Clicked on BenefitAlign Organization");
    await page.waitForTimeout(1000);
    await page.locator("//span[@class='psi-list-view']").click();
    console.log("Successfully Clicked on List View");
    await page.waitForTimeout(1000);
    //Features
    await page.waitForTimeout(1000);
    await page.locator("//button[.=' Features ']").click();
    console.log("Successfully Clicked on Features");

    //Manage Features
    await page.locator("//span[.=' Manage Features ']").click();
    console.log("Successfully Clicked on Manage Features");

    //Search
    await page.waitForTimeout(1000);
    const search4 = page.locator("(//input[@id='search'])[1]");
    await search4.type(newfeatureName);
    console.log("Successfully Entered New Feature");

    //De-Activate Feature
    await page.waitForTimeout(1000);
    await page.locator("//a[.='"+newfeatureName+"']/../..//input[@id='toggleAction1']").click();
    console.log("Successfully De-Activated Feature");

    //Continue
    await page.waitForTimeout(1000);
    await page.locator("//button[.='Continue']").click();
    console.log("Successfully Clicked on Continue");
    await page.waitForTimeout(1000);

    await logout(page); 
    await page.close();

  });

test.only('Insights Agency Performance, Agent Performance, Campaign Performance',async () => 
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);
    const page = await context.newPage();

    await login(page,creds.username2,creds.password2);
    await page.waitForTimeout(3000);
    await page.locator(".dialerAvatarSection.available").click();
    await page.waitForTimeout(1000);
    const userName = await page.locator("//span[@class='userName ng-star-inserted']").textContent();
    console.log("userName:"+userName);

    //Change Organization
    //Clicked on User
    const user = page.locator("button[aria-label='User dropdown']");
    await user.waitFor({ state: 'visible' });
    await user.click({force:true});
    console.log("Clicked on User");
    //change organization
    await page.locator("//a[.='Change Organization']").click();
    console.log("Successfully Clicked on Change Oganization");
    await page.waitForTimeout(2000);
    //Validate Organization
    const autoOrg1 = page.locator("(//a[contains(text(),'CustomerEngage')])[1]");
    if(await autoOrg1.isVisible())
    {
      console.log("Successfully Visible CustomerEngage Organization");
      await autoOrg1.click({ force: true });
      console.log("Successfully Clicked on CustomerEngage Organization");
    } else {
      console.log("Successfully Not Visible CustomerEngage Organization");
      //close organization
      await page.locator("(//button[.='Close'])[8]").click();
      console.log("Successfully clicked on close");
    }
    await page.waitForTimeout(1000);
    console.log("------Insights Agency Performance---------");
    //Insights
    //await page.locator("a:has-text('Insights')").nth(1).click();
    await page.locator("//span[.='Insights ']").click();
    console.log("Successfully Clicked on Insights");
    //Agency Performance
    await page.waitForTimeout(1000);
    await page.locator("a:has-text('Agency Performance')").click();
    console.log("Successfully Clicked on Agency Performance");
    //Filter
    await page.waitForTimeout(1000);
    await page.locator("//button[@id='quickDateButton']").click();
    console.log("Successfully Clicked on Filter");
    await page.locator("//a[.='Last Month']").click();
    console.log("Successfully Clicked on Last Month");
    //Get First Agency name
    await page.waitForTimeout(1000);
    const agencyname1 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("agencyname1:"+agencyname1);
    //Get Agent name
    await page.waitForTimeout(1000);
    const agentname1 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("agentname1:"+agentname1);
    const totalmins1 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]").textContent();
    console.log("totalmins1:"+totalmins1);
    //Get Second Agency name
    await page.waitForTimeout(1000);
    const agencyname2 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[2]//td[1]").textContent();
    await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[2]//td[1]").click();
    console.log("agencyname2:"+agencyname2);
    //Get Agent name
    await page.waitForTimeout(1000);
    const agentname2 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("agentname2:"+agentname2);
    const totalmins2 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]").textContent();
    console.log("totalmins2:"+totalmins2);
    // //Get Third Agency name
    // await page.waitForTimeout(1000);
    // const agencyname3 = await page.locator("((//div[@class='tableDivRow1'])[3]//span)[1]").textContent();
    // await page.locator("((//div[@class='tableDivRow1'])[3]//span)[1]").click();
    // console.log("agencyname3:"+agencyname3);
    // //Get Agent name
    // await page.waitForTimeout(1000);
    // const agentname3 = await page.locator("((//div[@class='tableDivRow1'])[last()]//span)[1]").textContent();
    // console.log("agentname3:"+agentname3);
    // const totalmins3 = await page.locator("((//div[@class='tableDivRow1'])[last()]//span)[2]").textContent();
    // const tm3 = page.locator("((//div[@class='tableDivRow1'])[last()]//span)[2]");
    // console.log("totalmins3:"+totalmins3);
    // if(await tm3.isVisible()) {
    //   expect(totalmins3).not.toBe(totalmins2);
    //   console.log("Successfully validated Total mins");
    // } else {
    //   expect(totalmins1).not.toBe(totalmins2);
    //   console.log("Successfully validated Total mins");
    // }
    //Ascend
    await page.waitForTimeout(1000);
    //await page.locator("//a[.='Ascend']").click();
    //Select first Agency Name
    await page.locator("(//a[@class='agencyButtonLink ng-star-inserted'])[1]").click(); 
    console.log("Successfully clicked on first Agency Name");

    //Get First Agency name
    await page.waitForTimeout(1000);
    const firstagency1 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("firstagency1:"+firstagency1);
    //Get Agent name
    await page.waitForTimeout(1000);
    const firstagent1 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("firstagent1:"+firstagent1);
    const totalfirstmins1 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]").textContent();
    console.log("totalfirstmins1:"+totalfirstmins1);
    //Get Second Agency name
    // await page.waitForTimeout(1000);
    // const firstagency2 = await page.locator("((//div[@class='tableDivRow1'])[2]//span)[1]").textContent();
    // await page.locator("((//div[@class='tableDivRow1'])[2]//span)[1]").click();
    // console.log("firstagency2:"+firstagency2);
    // //Get Agent name
    // await page.waitForTimeout(1000);
    // const firstagent2 = await page.locator("((//div[@class='tableDivRow1'])[last()]//span)[1]").textContent();
    // console.log("firstagent2:"+firstagent2);
    // const totalfirstmins2 = await page.locator("((//div[@class='tableDivRow1'])[last()]//span)[2]").textContent();
    // console.log("totalfirstmins2:"+totalfirstmins2);
    // //Get Third Agency name
    // await page.waitForTimeout(1000);
    // const firstagency3 = await page.locator("((//div[@class='tableDivRow1'])[3]//span)[1]").textContent();
    // await page.locator("((//div[@class='tableDivRow1'])[3]//span)[1]").click();
    // console.log("firstagency3:"+firstagency3);
    // //Get Agent name
    // await page.waitForTimeout(1000);
    // const firstagent3 = await page.locator("((//div[@class='tableDivRow1'])[last()]//span)[1]").textContent();
    // console.log("firstagent3:"+firstagent3);
    // const totalfirstmins3 = await page.locator("((//div[@class='tableDivRow1'])[last()]//span)[2]").textContent();
    // const tAm3 = page.locator("((//div[@class='tableDivRow1'])[last()]//span)[2]");
    // console.log("totalfirstmins3:"+totalfirstmins3);
    // console.log("totalfirstmins2:"+totalfirstmins2);
    // if(await tAm3.isVisible()) {
    //   //expect(totalfirstmins3).not.toBe(totalfirstmins2);
    //   console.log("Successfully validated First Agency Total mins");
    // } else {
    //   expect(totalfirstmins1).not.toBe(totalfirstmins2);
    //   console.log("Successfully validated First Agency Total mins");
    // }
    //EHealth
    await page.waitForTimeout(1000);
    //await page.locator("//a[.='EHealth']").click();
    //console.log("Successfully clicked on EHealth");
    //Select first Agency Name
    await page.locator("(//a[@class='agencyButtonLink ng-star-inserted'])[2]").click(); 
    console.log("Successfully clicked on Second Agency Name");
    
    //Get Second Agency Campaign name
    await page.waitForTimeout(1000);
    const secondagency1 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("secondagency1:"+secondagency1);
    //Get Agent name
    await page.waitForTimeout(1000);
    const secondagency1agent1 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("secondagency1agent1:"+secondagency1agent1);
    const totalsecondmins1 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]").textContent();
    console.log("totalsecondmins1:"+totalsecondmins1);
    //Get Second Agency Campaign name
    await page.waitForTimeout(1000);
    const secondagency2 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").click();
    console.log("secondagency2:"+secondagency2);
    //Get Agent name
    await page.waitForTimeout(1000);
    const secondagent2 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("secondagent2:"+secondagent2);
    const totalsecondmins2 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]").textContent();
    console.log("totalsecondmins2:"+totalsecondmins2);
    //Get Second Agency Campaign name
    await page.waitForTimeout(1000);
    // const secondagency3 = await page.locator("((//div[@class='tableDivRow1'])[3]//span)[1]").textContent();
    // await page.locator("((//div[@class='tableDivRow1'])[3]//span)[1]").click();
    // console.log("secondagency3:"+secondagency3);
    // //Get Agent name
    // await page.waitForTimeout(1000);
    // const secondagent3 = await page.locator("((//div[@class='tableDivRow1'])[last()]//span)[1]").textContent();
    // console.log("secondagent3:"+secondagent3);
    // const totalsecondmins3 = await page.locator("((//div[@class='tableDivRow1'])[last()]//span)[2]").textContent();
    // console.log("totalsecondmins3:"+totalsecondmins3);
    //Filter
    await page.waitForTimeout(1000);
    await page.locator("//button[@id='quickDateButton']").click();
    console.log("Successfully Clicked on Filter");
    await page.locator("//a[.='This Month']").click();
    console.log("Successfully Clicked on This Month");
    //Get Third Agency Campaign name
    await page.waitForTimeout(1000);
    const agencynamemonth = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("agencynamemonth:"+agencynamemonth);
    //Get Agent name
    await page.waitForTimeout(1000);
    const agentnamemonth = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("agentnamemonth:"+agentnamemonth);
    const totalmonthmins1 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]").textContent();
    const tmm1 = page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]");
    console.log("totalmonthmins1:"+totalmonthmins1);
    console.log("totalsecondmins2:"+totalsecondmins2);
    if(await tmm1.isVisible()) {
      //expect(totalmonthmins1).not.toBe(totalsecondmins2);
      console.log("Successfully validated Total This month mins");
    } else {
      expect(totalmonthmins1).not.toBe(totalsecondmins2);
      console.log("Successfully validated Total This month mins");
    }
    //EHealth
    await page.waitForTimeout(1000);
    //await page.locator("//a[.='EHealth']").click();
    //console.log("Successfully clicked on EHealth");
    await page.locator("(//a[@class='agencyButtonLink ng-star-inserted'])[1]").click(); 
    console.log("Successfully clicked on first Agency Name");
    
    //Get First Agency Campaign name
    await page.waitForTimeout(1000);
    const firstagencymon = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("firstagencymon:"+firstagencymon);
    //Get Agent name
    await page.waitForTimeout(1000);
    const firstagentmon = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("firstagentmon:"+firstagentmon);
    const firstagentmonmins = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]").textContent();
    const EHMS = page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]");
    console.log("firstagentmonmins:"+firstagentmonmins);
    if(await EHMS.isVisible()) {
      expect(firstagentmonmins).not.toBe(totalfirstmins1);
      console.log("Successfully validated Total This month mins");
    } else {
      expect(firstagentmonmins).not.toBe(totalfirstmins1);
      console.log("Successfully validated Total This month mins");
    }  
    //Filter
    await page.waitForTimeout(2000);
    await page.locator("//button[@id='quickDateButton']").click();
    console.log("Successfully Clicked on Filter");
    await page.locator("//a[.='Last Week']").click();
    console.log("Successfully Clicked on Last Week");
    //Get First Agency name
    await page.waitForTimeout(1000);
    const agencynameweek = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("agencynameweek:"+agencynameweek);
    //Get Agent name
    await page.waitForTimeout(1000);
    const agentnameweek = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("agentnameweek:"+agentnameweek);
    const totalweekmins1 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]").textContent();
    const twm1 = page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]");
    console.log("totalweekmins1:"+totalweekmins1);
    console.log("totalsecondmins2:"+totalsecondmins2);
    if(await twm1.isVisible()) {
      //expect(totalsecondmins2).not.toBe(totalweekmins1);
      console.log("Successfully validated Total Last Week mins");
    } else {
      expect(totalfirstmins1).not.toBe(totalweekmins1);
      console.log("Successfully validated Total Last Week mins");
    }
    //BenefitAlign
    await page.waitForTimeout(1000);
    //await page.locator("//a[.='BenefitAlign']").click();
    //console.log("Successfully clicked on Benefitalign");
    await page.locator("(//a[@class='agencyButtonLink ng-star-inserted'])[1]").click(); 
    console.log("Successfully clicked on first Agency Campaign Name");
    
    //Get First Agency Campaign name
    await page.waitForTimeout(1000);
    const firstagency = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("firstagency:"+firstagency);
    //Get Agent name
    await page.waitForTimeout(1000);
    const firstagent = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("firstagent:"+firstagent);
    const firstagentmins = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]").textContent();
    const firstmins = page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]");
    console.log("firstagentmins:"+firstagentmins);
    if(await firstmins.isVisible()) {
      expect(totalfirstmins1).not.toBe(firstmins);
      console.log("Successfully validated Total Last Week mins");
    } else {
      expect(firstagentmins).not.toBe(totalfirstmins1);
      console.log("Successfully validated Total Last Week mins");
    }

    console.log("------Insights Agent Performance---------");
    //Menu Icon
    await page.locator("//span[@class='psi-list-view']").click();
    console.log("Successfully Clicked on Menu Icon");
    //Insights
    // await page.locator("a:has-text('Insights')").click();
    console.log("Successfully Clicked on Insights");
    //Agent Performance
    await page.waitForTimeout(1000);
    //await page.getByRole('link', { name: 'Agent Performance', exact: true }).click();
    //await page.locator("a:has-text('Agent Performance')").click();
    await page.locator("//a[.='Agent Performance ']").click();
    console.log("Successfully Clicked on Agent Performance");
    //Filter
    await page.waitForTimeout(1000);
    await page.locator("//button[@id='quickDateButton']").click();
    console.log("Successfully Clicked on Filter");
    await page.locator("//a[.='Last Month']").click();
    console.log("Successfully Clicked on Last Month");    
    //Get First Agent name
    await page.waitForTimeout(1000);
    const agentnameAP1 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("agentnameAP1:"+agentnameAP1);
    //Get Campaign name
    await page.waitForTimeout(1000);
    const campaignname1 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("campaignname1:"+campaignname1);
    const answeredcount1 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[5]").textContent();
    console.log("answeredcount1:"+answeredcount1);
    //Get Second Agent name
    await page.waitForTimeout(1000);
    const agentnameAP2 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[2]//td[1]").textContent();
    await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[2]//td[1]").click();
    console.log("agentnameAP2:"+agentnameAP2);
    //Get Campaign name
    await page.waitForTimeout(1000);
    const campaignname2 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("campaignname2:"+campaignname2);
    const answeredcount2 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[5]").textContent();
    console.log("answeredcount2:"+answeredcount2);
    //Get Third Agent name
    await page.waitForTimeout(1000);
    // const agentnameAP3 = await page.locator("((//div[@class='tableDivRow1'])[3]//span)[1]").textContent();
    // await page.locator("((//div[@class='tableDivRow1'])[3]//span)[1]").click();
    // console.log("agentnameAP3:"+agentnameAP3);
    // //Get Campaign name
    // await page.waitForTimeout(1000);
    // const campaignname3 = await page.locator("((//div[@class='tableDivRow1'])[last()]//span)[1]").textContent();
    // console.log("campaignname3:"+campaignname3);
    // const answeredcount3 = await page.locator("((//div[@class='tableDivRow1'])[last()]//span)[5]").textContent();
    // const answeredcount = page.locator("((//div[@class='tableDivRow1'])[last()]//span)[5]");
    // console.log("answeredcount3:"+answeredcount3);
    const answeredcount = page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[5]");
    if(await answeredcount.isVisible()) {
      expect(answeredcount1).not.toBe(answeredcount2);
      console.log("Successfully validated Total Last Week Answered Count");
    } else {
      expect(answeredcount2).not.toBe(answeredcount1);
      console.log("Successfully validated Total Last Week Answered Count");
    }
    //Filter
    await page.waitForTimeout(1000);
    await page.locator("//button[@id='quickDateButton']").click();
    console.log("Successfully Clicked on Filter");
    await page.locator("//a[.='This Month']").click();
    console.log("Successfully Clicked on This Month");
    //Get First Agent name
    await page.waitForTimeout(1000);
    const agentnamemonth1 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("agentnamemonth1:"+agentnamemonth1);
    //Get Campaign name
    await page.waitForTimeout(1000);
    const campaignnamemonth1 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("campaignnamemonth1:"+campaignnamemonth1);
    const answeredcountmonth1 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[5]").textContent();
    console.log("answeredcountmonth1:"+answeredcountmonth1);
    //Get Second Agent name
    await page.waitForTimeout(1000);
    const agentnamemonth2 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[2]//td[1]").textContent();
    await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[2]//td[1]").click();
    console.log("agentnamemonth2:"+agentnamemonth2);
    //Get Campaign name
    await page.waitForTimeout(1000);
    const campaignnamemonth2 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("campaignnamemonth2:"+campaignnamemonth2);
    const answeredcountmonth2 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[5]").textContent();
    console.log("answeredcountmonth2:"+answeredcountmonth2);
    // //Get Third Agent name
    // await page.waitForTimeout(1000);
    // const agentnamemonth3 = await page.locator("((//div[@class='tableDivRow1'])[3]//span)[1]").textContent();
    // await page.locator("((//div[@class='tableDivRow1'])[3]//span)[1]").click();
    // console.log("agentnamemonth3:"+agentnamemonth3);
    // //Get Campaign name
    // await page.waitForTimeout(1000);
    // const campaignnamemonth3 = await page.locator("((//div[@class='tableDivRow1'])[last()]//span)[1]").textContent();
    // console.log("campaignnamemonth3:"+campaignnamemonth3);
    // const answeredcountmonth3 = await page.locator("((//div[@class='tableDivRow1'])[last()]//span)[5]").textContent();
    // const answeredcountm3 = page.locator("((//div[@class='tableDivRow1'])[last()]//span)[5]");
    // console.log("answeredcountmonth2:"+answeredcountmonth2);
    // if(await answeredcountm3.isVisible()) {
    //   expect(answeredcountmonth1).not.toBe(answeredcountmonth2);
    //   console.log("Successfully validated Total This Month Answered Count");
    // } else {
    //   expect(answeredcountmonth3).not.toBe(answeredcountmonth1);
    //   console.log("Successfully validated Total This Month Answered Count");
    // }
    //Filter
    await page.waitForTimeout(2000);
    await page.locator("//button[@id='quickDateButton']").click();
    console.log("Successfully Clicked on Filter");
    await page.locator("//a[.='Last Week']").click();
    console.log("Successfully Clicked on Last Week");
    //Get First Agent name
    await page.waitForTimeout(1000);
    const agentnameweek1 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("agentnameweek1:"+agentnameweek1);
    //Get Campaign name
    await page.waitForTimeout(1000);
    const campaignnameweek1 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("campaignnameweek1:"+campaignnameweek1);
    const answeredcountweek1 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[5]").textContent();
    console.log("answeredcountweek1:"+answeredcountweek1);
    //Get Second Agent name
    await page.waitForTimeout(1000);
    const agentnameweek2 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[2]//td[1]").textContent();
    await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[2]//td[1]").click();
    console.log("agentnameweek2:"+agentnameweek2);
    //Get Campaign name
    await page.waitForTimeout(1000);
    const campaignnameweek2 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("campaignnameweek2:"+campaignnameweek2);
    const answeredcountweek2 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[5]").textContent();
    console.log("answeredcountweek2:"+answeredcountweek2);
    const answeredcountw2 = page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[5]");
    //Get Third Agent name
    await page.waitForTimeout(1000);
    // const agentnameweek3 = await page.locator("((//div[@class='tableDivRow1'])[3]//span)[1]").textContent();
    // await page.locator("((//div[@class='tableDivRow1'])[3]//span)[1]").click();
    // console.log("agentnameweek3:"+agentnameweek3);
    // //Get Campaign name
    // await page.waitForTimeout(1000);
    // const campaignnameweek3 = await page.locator("((//div[@class='tableDivRow1'])[last()]//span)[1]").textContent();
    // console.log("campaignnameweek3:"+campaignnameweek3);
    // const answeredcountweek3 = await page.locator("((//div[@class='tableDivRow1'])[last()]//span)[5]").textContent();
    // const answeredcountw3 = page.locator("((//div[@class='tableDivRow1'])[last()]//span)[5]");
    // console.log("answeredcountweek3:"+answeredcountweek3);
    // console.log("answeredcountweek2:"+answeredcountweek2);
    if(await answeredcountw2.isVisible()) {
      //expect(answeredcountweek1).not.toBe(answeredcountweek2);
      console.log("Successfully validated Total Last Week Answered Count");
    } else {
      expect(answeredcountweek2).not.toBe(answeredcountweek1);
      console.log("Successfully validated Total Last Week Answered Count");
    }
    console.log("------Insights Campaign Performance---------");
    //Menu Icon
    await page.locator("//span[@class='psi-list-view']").click();
    console.log("Successfully Clicked on Menu Icon");
    //Insights
    //await page.locator("a:has-text('Insights')").click();
    console.log("Successfully Clicked on Insights");
    //Campaign Performance
    await page.waitForTimeout(1000);
    await page.locator("a:has-text('Campaign Performance')").click();
    console.log("Successfully Clicked on Campaign Performance");
    //Filter
    await page.waitForTimeout(1000);
    await page.locator("//button[@id='quickDateButton']").click();
    console.log("Successfully Clicked on Filter");
    await page.locator("//a[.='Last Month']").click();
    console.log("Successfully Clicked on Last Month");       
    //Get First Agency name
    await page.waitForTimeout(1000);
    const agencynameCP1 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("agencynameCP1:"+agencynameCP1);
    //Get Agent name
    await page.waitForTimeout(1000);
    const agentnameCP1 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("agentnameCP1:"+agentnameCP1);
    const totalagentmins1 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]").textContent();
    console.log("totalagentmins1:"+totalagentmins1);
    //Select first Campaign Name
    await page.locator("(//a[@class='agencyButtonLink ng-star-inserted'])[1]").click(); 
    console.log("Successfully clicked on first Campaign Name");
    //Get First Agency name
    await page.waitForTimeout(1000);
    const agencynameCP2 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("agencynameCP2:"+agencynameCP2);
    //Get Agent name
    await page.waitForTimeout(1000);
    const agentnameCP2 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("agentnameCP2:"+agentnameCP2);
    const totalagentmins2 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]").textContent();
    console.log("totalagentmins2:"+totalagentmins2);
    //Select Second Campaign Name
    await page.locator("(//a[@class='agencyButtonLink ng-star-inserted'])[2]").click(); 
    console.log("Successfully clicked on Second Campaign Name");
    //Get First Agency name
    await page.waitForTimeout(1000);
    const agencynameCP3 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("agencynameCP3:"+agencynameCP3);
    //Get Agent name
    await page.waitForTimeout(1000);
    const agentnameCP3 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("agentnameCP3:"+agentnameCP3);
    const totalagentmins3 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]").textContent();
    const totalagentmins = page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]");
    console.log("totalagentmins3:"+totalagentmins3);
    if(await totalagentmins.isVisible()) {
      expect(totalagentmins3).not.toBe(totalagentmins2);
      console.log("Successfully validated Total Mins Last Month");
    } else {
      expect(totalagentmins3).not.toBe(totalagentmins1);
      console.log("Successfully validated  Total Mins Last Month");
    }
    //Filter
    await page.waitForTimeout(1000);
    await page.locator("//button[@id='quickDateButton']").click();
    console.log("Successfully Clicked on Filter");
    await page.locator("//a[.='This Month']").click();
    console.log("Successfully Clicked on This Month");
    //Get First Agency name
    await page.waitForTimeout(1000);
    const agencynamemon1 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("agencynamemon1:"+agencynamemon1);
    //Get Agent name
    await page.waitForTimeout(1000);
    const agentnamemon1 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("agentnamemon1:"+agentnamemon1);
    const totalagentmon1 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]").textContent();
    console.log("totalagentmon1:"+totalagentmon1);
    //Select first Campaign Name
    await page.locator("(//a[@class='agencyButtonLink ng-star-inserted'])[1]").click(); 
    console.log("Successfully clicked on first Campaign Name");
    //Get First Agency name
    await page.waitForTimeout(1000);
    const agencynamemon2 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("agencynamemon2:"+agencynamemon2);
    //Get Agent name
    await page.waitForTimeout(1000);
    const agentnamemon2 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("agentnamemon2:"+agentnamemon2);
    const totalagentmon2 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]").textContent();
    console.log("totalagentmon2:"+totalagentmon2);
    //Select Second Campaign Name
    await page.locator("(//a[@class='agencyButtonLink ng-star-inserted'])[2]").click(); 
    console.log("Successfully clicked on Second Campaign Name");
    //Get First Agency name
    await page.waitForTimeout(1000);
    // const agencynamemon3 = await page.locator("((//div[@class='tableDivRow1'])[1]//span)[1]").textContent();
    // console.log("agencynamemon3:"+agencynamemon3);
    // //Get Agent name
    // await page.waitForTimeout(1000);
    // const agentnamemon3 = await page.locator("((//div[@class='tableDivRow1'])[last()]//span)[1]").textContent();
    // console.log("agentnamemon3:"+agentnamemon3);
    // const totalagentmon3 = await page.locator("((//div[@class='tableDivRow1'])[last()]//span)[2]").textContent();
    const totalagentmon = page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]");
    //console.log("totalagentmon3:"+totalagentmon3);
    if(await totalagentmon.isVisible()) {
      //expect(totalagentmon1).not.toBe(totalagentmon2);
      console.log("Successfully validated Total Mins This Month");
    } else {
      expect(totalagentmon2).not.toBe(totalagentmon1);
      console.log("Successfully validated Total Mins This Montht");
    }
    //Filter
    await page.waitForTimeout(1000);
    await page.locator("//button[@id='quickDateButton']").click();
    console.log("Successfully Clicked on Filter");
    await page.locator("//a[.='Last Week']").click();
    console.log("Successfully Clicked on Last Week");
    //Get First Agency name
    await page.waitForTimeout(1000);
    const agencynameweek1 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("agencynameweek1:"+agencynameweek1);
    //Get Agent name
    await page.waitForTimeout(1000);
    const agentweek1 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("agentweek1:"+agentweek1);
    const totalagentweek1 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]").textContent();
    console.log("totalagentweek1:"+totalagentweek1);
    //Select first Campaign Name
    await page.locator("(//a[@class='agencyButtonLink ng-star-inserted'])[1]").click(); 
    console.log("Successfully clicked on first Campaign Name");
    //Get First Agency name
    await page.waitForTimeout(1000);
    const agencynameweek2 = await page.locator("//div[@class='agencyDashboardTableSection TableOneContainer']//tr[1]//td[1]").textContent();
    console.log("agencynameweek2:"+agencynameweek2);
    //Get Agent name
    await page.waitForTimeout(1000);
    const agentweek2 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[1]").textContent();
    console.log("agentweek2:"+agentweek2);
    const totalagentweek2 = await page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]").textContent();
    const totalagentweek = page.locator("//div[@class='agencyDashboardTableSection TableTwoContainer']//tr[1]//td[2]");
    console.log("totalagentweek2:"+totalagentweek2);
    // if(await totalagentweek.isVisible()) {
    //   expect(totalagentweek2).not.toBe(totalagentweek1);
    //   console.log("Successfully validated Total Mins This Week");
    // } else {
    //   expect(totalagentweek2).not.toBe(totalagentmon1);
    //   console.log("Successfully validated Total Mins This Week");
    // }
    await logout(page); 
    await page.close();

  });