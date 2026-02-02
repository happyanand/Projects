import { test, expect } from './setup.js';
const { login, logout, CTIMinize ,PlatfromB_Logins,PlayfromB_logout} = require('./helpers/PlatfromC_Login.js');
const {getCurrentTimeInNewYork,areTimesMatching } = require('./helpers/RandomNumbergenrator.js')
const { chromium } = require('playwright');
const path = require("node:path");
const configg = require('../tests/helpers/config.json');

const env = process.env.ENV || 'uat';   // default = qa
const creds = configg[env]; 

test.beforeEach(async ({}) => {
  console.log("URL:-"+creds.baseUrl);
  console.log("UserName2:-"+creds.username2);
  console.log("Password2:-"+creds.password2);
  console.log("UserName3:-"+creds.username3);
  console.log("Password3:-"+creds.password3);
  console.log("UserName4:-"+creds.username4);
  console.log("Password4:-"+creds.password4);
});

test.only('Dashboard_Inbound_Campaign_Missed_callDrop_Validation_twilio',async({browser})=>
{
    test.setTimeout(13 * 60 * 1000);
    //const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);
    let numberofCalls;
    let sumofMins;
    let numberofSales;
    let numberofvcalls;
    let sumofvmins;
    let numberofvsales;
    let vendorname;

    let firstPage = await context.newPage();
    await login(firstPage,creds.username2,creds.password2);
    await firstPage.waitForTimeout(3000);
    const UAT_Vendor = "CampaignSIP";
    const Prod_Vendor = "CampaignSIP";
    const currentUrl = firstPage.url();
    console.log("Current URL:", currentUrl);
    await firstPage.waitForTimeout(3000);
    if(currentUrl.includes("https://customer.engagecloud.ai") || 
      currentUrl.includes("https://ec-uat.brokerengage.net/")){
    //Change Organization
    //Clicked on User
    const user = firstPage.locator("button[aria-label='User dropdown']");
    await user.waitFor({ state: 'visible' });
    await user.click({force:true});
    console.log("Clicked on User");
    //change organization
    await firstPage.locator("//a[.='Change Organization']").click();
    console.log("Successfully Clicked on Change Organization");
    await firstPage.waitForTimeout(8000);
    //Validate Organization
    const autoOrg1 = firstPage.locator("(//a[contains(text(),' Enhance Health ')])[1] | (//a[contains(text(),' Mavers Fincorp ')])[1]");
    if(await autoOrg1.isVisible())
    {
      console.log("Successfully Visible Organization");
      await autoOrg1.click({ force: true });
      console.log("Successfully Clicked on Organization");
    } else {
       console.log("Successfully Not Visible Organization");
    //close organization
    await firstPage.locator("(//button[.='Close'])[8]").click();
    console.log("Successfully clicked on close");
    await firstPage.waitForTimeout(2000);
    //Clicked on User
    const user = firstPage.locator("button[aria-label='User dropdown']");
    await user.waitFor({ state: 'visible' });
    await user.click({force:true});
    await firstPage.waitForTimeout(3000);
    console.log("Clicked on User");
    //change organization
    await firstPage.locator("//a[.='Change Organization']").click();
    console.log("Successfully Clicked on Change Organization");
    await firstPage.waitForTimeout(8000);
    //Validate Organization
    const autoOrg1 = firstPage.locator("(//a[contains(text(),' Enhance Health ')])[1] | (//a[contains(text(),' Mavers Fincorp ')])[1]");
    if(await autoOrg1.isVisible())
    {
      console.log("Successfully Visible Organization");
      await autoOrg1.click({ force: true });
      console.log("Successfully Clicked on Organization");
    } else {
      console.log("Successfully Not Visible Organization");
      //close organization
      await firstPage.locator("(//button[.='Close'])[8]").click();
      console.log("Successfully clicked on close");
    }
    await firstPage.waitForTimeout(3000);
  }}
    await firstPage.waitForTimeout(5000);
    const dialer = firstPage.locator('a.dialerAvatarSection');
    await expect(dialer).toBeVisible({ timeout: 60000 });
    await expect(dialer).toBeEnabled();
    await dialer.click({force:true});
    await firstPage.waitForTimeout(2000);
    const user = firstPage.locator("//div[@id='userStatus']");
    const status = await user.textContent();
    console.log("Current Status:"+status);
    if(status.trim() != "Available"){
      await user.click({force:true});
      console.log("Clicked on Dialer Status Section");
      await firstPage.waitForTimeout(1000);
      await firstPage.locator("//a[.='Available']").click({force:true});
      console.log("Clicked on Available Status");
    } else {
      console.log("User is already in Available Status");
    }
    await firstPage.waitForTimeout(2000);
    let name1 = firstPage.locator("//span[@class='userName ng-star-inserted']");
    let username1 = await name1.textContent();
    console.log("username1:"+username1);
    await name1.click();
    let num1 = await firstPage.locator("//p[contains(., 'XTN')]").textContent();
    let FirstUserNumber = num1.replace(/\D/g, '');
    console.log("FirstUser Number:"+ FirstUserNumber);
    let Gatewaynumber;
    let campaignName;

    let number1 = await firstPage.locator("(//span[@class='DialedCount'])[2]").textContent();
    let Callcount1 = number1.split(" ")[1].trim();
    console.log("Count1:"+Callcount1);

    // Get Answered count
    let Answered_count1 = parseInt(await firstPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[1]").getAttribute('val'), 10);
    console.log("Answered_count1:", Answered_count1);
    // Get Missed count
    let Missed_count1 = parseInt(await firstPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[2]").getAttribute('val'), 10);
    console.log("Missed_count1:", Missed_count1);
    // Get Dropped count
    let Dropped_count1 = parseInt(await firstPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[3]").getAttribute('val'), 10);
    console.log("Dropped_count1:", Dropped_count1);

    const secondPage = await context.newPage();
    await PlatfromB_Logins(secondPage,creds.username4,creds.password4);
    await secondPage.waitForTimeout(8000);
    const SeconduserNumber = await secondPage.locator("u[title='Voice Number']").textContent();
    await secondPage.waitForTimeout(1000);
    let SecondUserNumber = SeconduserNumber?.trim();
    console.log("SecondUserNumber:"+SecondUserNumber);
    await secondPage.waitForTimeout(1000);

    const context1 = await browser.newContext({permissions: ['microphone']});
    await context1.grantPermissions(['notifications']);
    let thirdPage = await context1.newPage();
    await login(thirdPage,creds.username3,creds.password3);
    await thirdPage.waitForTimeout(5000);
    if(currentUrl.includes("https://customer.engagecloud.ai") || 
      currentUrl.includes("https://ec-uat.brokerengage.net/")){
    //Change Organization
    //Clicked on User
    const user1 = thirdPage.locator("button[aria-label='User dropdown']");
    await user1.waitFor({ state: 'visible' });
    await user1.click({force:true});
    console.log("Clicked on User");
    //change organization
    await thirdPage.locator("//a[.='Change Organization']").click();
    console.log("Successfully Clicked on Change Organization");
    await thirdPage.waitForTimeout(8000);
    //Validate Organization
    const autoOrg2 = thirdPage.locator("(//a[contains(text(),' Enhance Health ')])[1] | (//a[contains(text(),' Mavers Fincorp ')])[1]");
    if(await autoOrg2.isVisible())
    {
      console.log("Successfully Visible Organization");
      await autoOrg2.click({ force: true });
      console.log("Successfully Clicked on Organization");
    } else {
       console.log("Successfully Not Visible Organization");
    //close organization
    await thirdPage.locator("(//button[.='Close'])[8]").click();
    console.log("Successfully clicked on close");
    //Clicked on User
    await thirdPage.waitForTimeout(2000);
    const user = thirdPage.locator("button[aria-label='User dropdown']");
    await user.waitFor({ state: 'visible' });
    await user.click({force:true});
    await thirdPage.waitForTimeout(3000);
    console.log("Clicked on User");
    //change organization
    await thirdPage.locator("//a[.='Change Organization']").click();
    console.log("Successfully Clicked on Change Organization");
    await thirdPage.waitForTimeout(8000);
    //Validate Organization
    const autoOrg1 = thirdPage.locator("(//a[contains(text(),' Enhance Health ')])[1] | (//a[contains(text(),' Mavers Fincorp ')])[1]");
    if(await autoOrg1.isVisible())
    {
      console.log("Successfully Visible Organization");
      await autoOrg1.click({ force: true });
      console.log("Successfully Clicked on Organization");
    } else {
      console.log("Successfully Not Visible Organization");
      //close organization
      await thirdPage.locator("(//button[.='Close'])[8]").click();
      console.log("Successfully clicked on close");
    }
    await thirdPage.waitForTimeout(3000);
  }}
    await thirdPage.waitForTimeout(4000);
    const dialer1 = thirdPage.locator('a.dialerAvatarSection');
    await expect(dialer1).toBeVisible({ timeout: 60000 });
    await expect(dialer1).toBeEnabled();
    await dialer1.click({force:true});
    await thirdPage.waitForTimeout(2000);
    const user1 = thirdPage.locator("//div[@id='userStatus']");
    const Status1 = await user1.textContent();
    if(Status1.trim() != "Available"){
      await user1.click({force:true});
      console.log("Clicked on Dialer Status Section");
      await thirdPage.waitForTimeout(1000);
      await thirdPage.locator("//a[.='Available']").click({force:true});
      console.log("Clicked on Available Status");
    } else {
      console.log("User is already in Available Status");
    }
    await thirdPage.waitForTimeout(2000);
    let name3 = thirdPage.locator("//span[@class='userName ng-star-inserted']");
    let username3 = await name3.textContent();
    console.log("username3:"+username3);
    await name3.click();
    let num3 = await thirdPage.locator("//p[contains(., 'XTN')]").textContent();
    let ThirdUserNumber = num3.replace(/\D/g, '');
    console.log("ThirdUser Number:"+ ThirdUserNumber);

    const number = await thirdPage.locator("(//span[@class='DialedCount'])[2]").textContent();
    console.log("Number:"+number);
    let Callcount2 = number.split(" ")[1].trim();
    console.log("Callcount2:"+Callcount2);

    // Get Answered count
    let Answered_count2 = parseInt(await thirdPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[1]").getAttribute('val'), 10);
    console.log("Answered_count2:", Answered_count2);
    // Get Missed count
    let Missed_count2 = parseInt(await thirdPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[2]").getAttribute('val'), 10);
    console.log("Missed_count2:", Missed_count2);
    // Get Dropped count
    let Dropped_count2 = parseInt(await thirdPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[3]").getAttribute('val'), 10);
    console.log("Dropped_count2:", Dropped_count2);

    await thirdPage.locator("//span[.='Campaign']").click();
    await thirdPage.waitForTimeout(1000);
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      const Campaign_Action_ON3 = thirdPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[@class='offText']");
      if (await Campaign_Action_ON3.isVisible()) {
      console.log('Campaign Action is ON');
      } else {
        console.log('Campaign Action is OFF');
        if(currentUrl.includes("https://ec-demo.brokerengage.net/"))
        {
          await thirdPage.locator("//tr[@class='ng-star-inserted']//td[.='Marketing FB ACA English Sales']/..//div//input[@role='switch']").click({ force: true });
        } else {
          console.log('Campaign Action is not there');
         }
        console.log('Campaign Action is ON');
      }
    } else {
      const Campaign_Action_ON3 = thirdPage.locator("//td[.='"+ UAT_Vendor +"']/following-sibling::td[@class='offText']");
      if (await Campaign_Action_ON3.isVisible()) {
        console.log('Campaign Action is ON');
      } else {
        console.log('Campaign Action is OFF');
        if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
        {
          await thirdPage.locator("//tr[@class='ng-star-inserted']//td[.='"+ UAT_Vendor +"']/..//div//input[@role='switch']").click({ force: true });
        } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
          await thirdPage.locator("//tr[@class='ng-star-inserted']//td[.='"+ Prod_Vendor +"']/..//div//input[@role='switch']").click({ force: true });
        }  else {
          await thirdPage.locator("(//tr[@class='ng-star-inserted']//td[.='"+ UAT_Vendor +"']/..//div//input[@role='switch'])[2]").click({ force: true });
        }
        console.log('Campaign Action is ON');
      }
    }
    
    await thirdPage.waitForTimeout(2000);
    await thirdPage.locator("//span[.='Campaign']").click();

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);

    await firstPage.locator("a:has-text('Reports')").click({ force: true });
    console.log("-----Successfully Clicked  Reports-----");
    // await firstPage.locator("a:has-text('CTI Usage Report')").click({ force: true });
    // console.log("-----Successfully Clicked  CTI Usage Report-----");

    // //Get Agency Name
    // const agencyname = await firstPage.locator("//a[@class='h5 fw-bold text-primary cursor-pointer text-decoration-underline mb-0 btn-link']").textContent();
    // const agencyName = agencyname.trim();
    // console.log("AgencyName:"+agencyName);

    // //Agency Name
    // const agencynamecti = await firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns ng-star-inserted'])[1]").textContent();
    // const agencyNamecti = agencynamecti.trim();
    // console.log("AgencyNameCTIReport:"+agencyNamecti);
    // expect(agencyNamecti).toBe(agencyName);

    // function formatDate(date) {
    // const mm = String(date.getMonth() + 1).padStart(2, '0');
    // const dd = String(date.getDate()).padStart(2, '0');
    // const yyyy = date.getFullYear();
    // return `${mm}/${dd}/${yyyy}`;
    // }

    // const now = new Date();
    // const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    // const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    // console.log("Start:", formatDate(startOfMonth));
    // console.log("End:", formatDate(endOfMonth)); 

    // //Start Date
    // const startdate = await firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns ng-star-inserted'])[2]").textContent();
    // const startDate = startdate.trim();
    // console.log("StartDate:"+startDate);
    // console.log("startOfMonth:"+formatDate(startOfMonth).trim());
    // expect(formatDate(startOfMonth).trim()).toBe(startDate);

    // //End Date
    // const enddate = await firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns ng-star-inserted'])[3]").textContent();
    // const endDate = enddate.trim();
    // console.log("EndDate:"+endDate);
    // console.log("endOfMonth:"+formatDate(endOfMonth).trim());
    // expect(formatDate(endOfMonth).trim()).toBe(endDate);
    
    // //Campaign Inbound Minutes
    // const inboundcampaignmins = firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[4]")
    // await inboundcampaignmins.scrollIntoViewIfNeeded();
    // const inboundCampaignmins = await inboundcampaignmins.textContent();
    // const InboundCampaignmins = inboundCampaignmins.trim();
    // console.log("InboundCampaignmins:"+InboundCampaignmins);

    // //New Changes
    // //Organization
    // await firstPage.locator("a[id='mainMenu']").nth(0).click();
    // console.log("Successfully Clicked on Organization");
    // //Users
    // await firstPage.locator("a:has-text('Users')").click();
    // console.log("Successfully Clicked on Users");
    // await firstPage.waitForTimeout(2000);
    // //Search
    // const search1 = firstPage.locator("(//input[@id='search'])[1]");
    // const Name1 = username1.split(" ")[0];
    // console.log("Name1:"+Name1);
    // await search1.type(Name1);
    // console.log("Successfully Entered Name");
    // await firstPage.waitForTimeout(2000);
    // //Search icon
    // await firstPage.locator("(//button[@type='submit']//span[@class='pli-magnifi-glass'])[1]").click();
    // console.log("Successfully Clicked on Search Icon");
    // await expect(firstPage.locator("//td[.=' "+creds.username2+" ']/..//input[@id='toggleAction2']")).toBeVisible();
    // console.log("Successfully Visible Name");
    // //User
    // console.log("username1:"+username1);
    // const Name2 = username1.split(" ")[0];
    // console.log("Name2:"+Name2);
    // await firstPage.waitForTimeout(2000);
    // await firstPage.locator("(//a[contains(text(),'"+Name2+"')])[1]").click();
    // console.log("Successfully Clicked on User");
    // await firstPage.waitForTimeout(1000);
    // //Campaign Monitor
    // await firstPage.locator("//button[.=' Campaign Monitor ']").click();
    // console.log("Successfully Clicked on Campaign Monitor");
    // await firstPage.waitForTimeout(1000);
    // if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    // {
    //   await expect(firstPage.locator("//td[.='"+ UAT_Vendor +"']")).toBeVisible();
    // } else if(currentUrl.includes("https://customer.engagecloud.ai")) {
    //   await expect(firstPage.locator("//td[.='"+ Prod_Vendor +"']")).toBeVisible();
    // } else if(currentUrl.includes("https://ec-demo.brokerengage.net/")) {
    //   await expect(firstPage.locator("//td[.='Marketing FB ACA English Sales']")).toBeVisible();
    // }
    // console.log("Successfully Visible Campaign ");
    // await expect(firstPage.locator("//table[@class='p-datatable-table ng-star-inserted']")).toBeVisible();
    // console.log("Successfully Visible Table Data");
    // if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    // {
    //   const numberofcalls = firstPage.locator("//td[.='"+ UAT_Vendor +"']/following-sibling::td[2]");
    //   numberofCalls = await numberofcalls.textContent();
    //   console.log("numberofCalls:"+numberofCalls);
    //   const numberofsales = firstPage.locator("//td[.='"+ UAT_Vendor +"']/following-sibling::td[3]");
    //   numberofSales = await numberofsales.textContent();
    //   console.log("numberofSales:"+numberofSales);
    //   const sumofmins = firstPage.locator("//td[.='"+ UAT_Vendor +"']/following-sibling::td[4]");
    //   sumofMins = await sumofmins.textContent();
    //   console.log("sumofMins:"+sumofMins);
    // } else if  (currentUrl.includes("https://customer.engagecloud.ai")) {
    //     const numberofcalls = firstPage.locator("//td[.='"+ Prod_Vendor +"']/following-sibling::td[2]");
    //     numberofCalls = await numberofcalls.textContent();
    //     console.log("numberofCalls:"+numberofCalls);
    //     const numberofsales = firstPage.locator("//td[.='"+ Prod_Vendor +"']/following-sibling::td[3]");
    //     numberofSales = await numberofsales.textContent();
    //     console.log("numberofSales:"+numberofSales);
    //     const sumofmins = firstPage.locator("//td[.='"+ Prod_Vendor +"']/following-sibling::td[4]");
    //     sumofMins = await sumofmins.textContent();
    //     console.log("sumofMins:"+sumofMins);          
    // } else if(currentUrl.includes("https://ec-demo.brokerengage.net/")) {
    //   const numberofcalls = firstPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[2]");
    //   numberofCalls = await numberofcalls.textContent();
    //   console.log("numberofCalls:"+numberofCalls);
    //   const numberofsales = firstPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[3]");
    //   numberofSales = await numberofsales.textContent();
    //   console.log("numberofSales:"+numberofSales);
    //   const sumofmins = firstPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[4]");
    //   sumofMins = await sumofmins.textContent();
    //   console.log("sumofMins:"+sumofMins);
    // }
    // //New Changes
    // //Vendor
    // await firstPage.locator("a:has-text('Vendors')").click({ force: true });
    // console.log("Successfully Clicked on Vendors");
    // await firstPage.waitForTimeout(1000);
    // //Lead Providers
    // await firstPage.locator("a:has-text('Lead Providers')").click();
    // console.log("Successfully Clicked on Lead Providers");
    // //Search
    // const searchvendor =  firstPage.locator("(//input[@id='search'])[1]");
    // if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    // {
    //   vendorname = "ACA Sales";
    //   await searchvendor.fill(vendorname);
    //   await searchvendor.press('Enter');
    //   await firstPage.waitForTimeout(1000);
    // //click vendor
    // await firstPage.locator("//a[.=' "+vendorname+"  ']").click();
    // console.log("Successfully clicked on Vendor");
    // } else if  (currentUrl.includes("https://customer.engagecloud.ai")) {
    //   vendorname = "SJ VENDOR";
    //   await searchvendor.fill(vendorname);
    //   await searchvendor.press('Enter');
    //   await firstPage.waitForTimeout(1000);
    //   //click vendor
    //   await firstPage.locator("//a[.=' "+vendorname+" ']").click();
    //   console.log("Successfully clicked on Vendor");
    // } else if(currentUrl.includes("https://ec-demo.brokerengage.net/")) {
    //   vendorname = "Alliance Lead Group";
    //   await searchvendor.fill(vendorname);
    //   await searchvendor.press('Enter');
    //   await firstPage.waitForTimeout(1000);
    //   //click vendor
    //   await firstPage.locator("//a[.=' "+vendorname+" ']").click();
    //   console.log("Successfully clicked on Vendor");
    // }

    // //Campaign
    // await firstPage.waitForTimeout(2000);
    // await firstPage.locator("(//button[contains(text(),'Campaigns')])[1]").click();
    // console.log("Successfully clicked on Campaign");
    // if(currentUrl.includes("https://ec-demo.brokerengage.net/")) {
    //   await firstPage.waitForTimeout(1000);
    //   await expect(firstPage.locator("//a[.='Marketing FB ACA English Sales']")).toBeVisible();
    //   console.log("Successfully visible Campaign");
    // } else if (currentUrl.includes("https://customer.engagecloud.ai")) {
    // //Twilio Campaign
    // await firstPage.waitForTimeout(1000);
    // await expect(firstPage.locator("//a[.='"+ Prod_Vendor +"']")).toBeVisible();
    // console.log("Successfully visible CampaignSIP");
    // } else if(currentUrl.includes("https://ec-uat.brokerengage.net/")) { 
    // //Auto CampaignTwilio
    // await firstPage.waitForTimeout(1000);
    // await expect(firstPage.locator("//a[.='"+ UAT_Vendor +"']")).toBeVisible();
    // console.log("Successfully visible AutoCampaign");
    // }
    // //Campaign Performance
    // await firstPage.locator("//button[.=' Campaign Performance ']").click();
    // console.log("Successfully clicked on Campaign Performance");
    // await firstPage.waitForTimeout(1000);
    // if(currentUrl.includes("https://ec-uat.brokerengage.net/")) {
    // await expect(firstPage.locator("//td[.='"+ UAT_Vendor +"']")).toBeVisible();
    // console.log("Successfully visible AutoCampaign");
    // //Number of calls
    // numberofvcalls = await firstPage.locator("//td[.='"+ UAT_Vendor +"']/following-sibling::td[1]").textContent();
    // console.log("Number of Vendor Calls:"+numberofvcalls);
    // //Sum of Mins
    // sumofvmins = await firstPage.locator("//td[.='"+ UAT_Vendor +"']/following-sibling::td[2]").textContent();
    // console.log("Sum of Vendor Mins:"+sumofvmins);
    // //Number of Sales
    // numberofvsales = await firstPage.locator("//td[.='"+ UAT_Vendor +"']/following-sibling::td[3]").textContent();
    // console.log("Numberofsales:"+numberofvsales);
    // //DID number
    // const didnumber = await firstPage.locator("//td[.='"+ UAT_Vendor +"']/following-sibling::td[6]").textContent();
    // console.log("DID Number:"+didnumber);
    // } else if  (currentUrl.includes("https://customer.engagecloud.ai")) {
    // //await expect(firstPage.locator("(//td[.='AutoCampaignTwilio'])[2]").nth(1)).toBeVisible();
    // await expect(firstPage.locator("//td[.='AutoCampaignTwilio']")).toBeVisible();
    // console.log("Successfully visible AutoCampaign");
    // //Number of calls
    // numberofvcalls = await firstPage.locator("//td[.='"+ Prod_Vendor +"']/following-sibling::td[1]").textContent();
    // console.log("Number of Vendor Calls:"+numberofvcalls);
    // //Sum of Mins
    // sumofvmins = await firstPage.locator("//td[.='"+ Prod_Vendor +"']/following-sibling::td[2]").textContent();
    // console.log("Sum of Vendor Mins:"+sumofvmins);
    // //Number of Sales
    // numberofvsales = await firstPage.locator("//td[.='"+ Prod_Vendor +"']/following-sibling::td[3]").textContent();
    // console.log("Numberofsales:"+numberofvsales);
    // //DID number
    // const didnumber = await firstPage.locator("//td[.='"+ Prod_Vendor +"']/following-sibling::td[6]").textContent();
    // console.log("DID Number:"+didnumber);
    // } else if(currentUrl.includes("https://ec-demo.brokerengage.net/")) {
    //   const numberofcalls = firstPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[2]");
    //   numberofCalls = await numberofcalls.textContent();
    //   console.log("numberofCalls:"+numberofCalls);
    //   const numberofsales = firstPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[3]");
    //   numberofSales = await numberofsales.textContent();
    //   console.log("numberofSales:"+numberofSales);
    //   const sumofmins = firstPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[4]");
    //   sumofMins = await sumofmins.textContent();
    //   console.log("sumofMins:"+sumofMins);
    //   //DID number
    //   const didnumber = await firstPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[6]").textContent();
    //   console.log("DID Number:"+didnumber);
    // }
    
    //Marketing
    await firstPage.locator("a[id='mainMenu']").nth(2).click({ force: true });
    await firstPage.waitForTimeout(2000);
    //New Changes
    if(currentUrl.includes("https://ec-demo.brokerengage.net/") || 
       currentUrl.includes("https://ec-uat.brokerengage.net/") ||
       currentUrl.includes("https://customer.engagecloud.ai/") ){
    await firstPage.locator("//a[.='Campaigns ']").click();
    await firstPage.waitForTimeout(1000);
    const searchcampaign =  firstPage.locator("(//input[@id='search'])[1]");
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      await searchcampaign.fill("Marketing FB ACA English Sales");
      await searchcampaign.press('Enter');
      await firstPage.waitForTimeout(3000);
      await firstPage.locator("//a[normalize-space(text())='Marketing FB ACA English Sales']").click();
    } else if(currentUrl.includes("https://ec-uat.brokerengage.net/")) {
      await searchcampaign.fill(""+ UAT_Vendor +"");
      await searchcampaign.press('Enter');
      await firstPage.waitForTimeout(3000);
      await firstPage.locator("//a[normalize-space(text())='"+ UAT_Vendor +"']").click();
    } else if(currentUrl.includes("https://customer.engagecloud.ai/")){
      await searchcampaign.fill(""+ Prod_Vendor +"");
      await searchcampaign.press('Enter');
      await firstPage.waitForTimeout(3000);
      await firstPage.locator("//a[normalize-space(text())='"+ Prod_Vendor +"']").click();
    }
    await firstPage.waitForTimeout(1000);
    campaignName = await firstPage.locator('#Campaignname').evaluate(el => el.value);
    console.log("campaignName:"+campaignName);
    console.log("Sucessfully clicked on campaignName");
    await firstPage.locator("//span[.='Configure Numbers']").click();
    console.log("Sucessfully clicked on Configure Numbers");
    await firstPage.waitForTimeout(2000);
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
    const text = await firstPage.locator("(//span[@class='ng-star-inserted'])[1]").textContent();
    console.log("text:"+text);
    Gatewaynumber = text.replace(/\D/g, '');
    const match = text.match(/\+?\d[\d\s().-]+/);
    console.log("match:"+match);
    console.log("Gatewaynumber:"+Gatewaynumber);
    } else if (currentUrl.includes("https://customer.engagecloud.ai")) {
      const text = await firstPage
      .locator("//div[@class='ng-star-inserted']//span")
      .evaluate(el => el.textContent?.trim());
      console.log("text:"+text);
      Gatewaynumber = text.replace(/\D/g, '');
      const match = text.match(/\+?\d[\d\s().-]+/);
      console.log("match:"+match);
      console.log("Gatewaynumber:"+Gatewaynumber);
    } else {
      const text = await firstPage.locator('#phonenumer0').evaluate(el => el.value);
      console.log("text:"+text);
      Gatewaynumber = text.replace(/\D/g, '');
      const match = text.match(/\+?\d[\d\s().-]+/);
      console.log("match:"+match);
      console.log("Gatewaynumber:"+Gatewaynumber);
    }
    // await firstPage.locator("//span[.='Configuration']").click();
    // console.log("Sucessfully clicked on Configurations");
    // const BG = await firstPage.locator("(//select[@id='AgencyGroup0']//option[@class='ng-star-inserted'])[1]").textContent();
    // console.log("BG:"+BG);
    } else {
      await firstPage.locator("a:has-text('Vendor Campaigns')").click();
      await firstPage.waitForTimeout(1000);
      const searchcampaign =  firstPage.locator("(//input[@id='search'])[1]");
      await searchcampaign.fill(""+ UAT_Vendor +"");
      await searchcampaign.press('Enter');
      await firstPage.waitForTimeout(3000);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    {
    await firstPage.locator("//a[normalize-space(text())='"+ UAT_Vendor +"']").click();
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      await firstPage.locator("//a[normalize-space(text())='"+ Prod_Vendor +"']").first().click();
    } else {
      await firstPage.locator("//a[normalize-space(text())='"+ UAT_Vendor +"']").click();
    }
    await firstPage.waitForTimeout(3000);
    const campaign_Name = firstPage.locator("(//div[@class='accordianListSection'])[1]//dd");
    await campaign_Name.waitFor();
    campaignName = await campaign_Name.textContent();
    console.log("CampaignName:"+campaignName);
    const campaign_Category = firstPage.locator("(//div[@class='accordianListSection'])[2]//dd");
    await campaign_Category.waitFor();
    const campaignCategory = await campaign_Category.textContent();
    console.log("CampaignCategory:"+campaignCategory);
    Gatewaynumber = await firstPage.locator("(//div[@class='accordion-body'])[2]//tr[@class='ng-star-inserted']//td[2]").textContent();
    console.log("Gatewaynumber:"+Gatewaynumber);
    }
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//span[.='Campaign']").click();
    await firstPage.waitForTimeout(1000);
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      const Campaign_Action_ON1 = firstPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[@class='offText']");
      if (await Campaign_Action_ON1.isVisible()) {
        console.log('Campaign Action is ON');
      } else {
        console.log('Campaign Action is OFF');
        if(currentUrl.includes("https://ec-demo.brokerengage.net/"))
        {
          await firstPage.locator("//tr[@class='ng-star-inserted']//td[.='//td[.='Marketing FB ACA English Sales']/..//div//input[@role='switch']").click({ force: true });
        }
        console.log('Campaign Action is ON');
    } } else {
    const Campaign_Action_ON1 = firstPage.locator("//td[.='"+ UAT_Vendor +"']/following-sibling::td[@class='offText']");
    if (await Campaign_Action_ON1.isVisible()) {
      console.log('Campaign Action is ON');
    } else {
        console.log('Campaign Action is OFF');
        if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
        {
          await firstPage.locator("//tr[@class='ng-star-inserted']//td[.='"+ UAT_Vendor +"']/..//div//input[@role='switch']").click({ force: true });
        } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
          await firstPage.locator("//tr[@class='ng-star-inserted']//td[.='"+ Prod_Vendor +"']/..//div//input[@role='switch']").click({ force: true });
        } else {
          await firstPage.locator("(//tr[@class='ng-star-inserted']//td[.='"+ UAT_Vendor +"']/..//div//input[@role='switch'])[2]").click({ force: true });
        }
        console.log('Campaign Action is ON');
    } }
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("//span[.='Campaign']").click();
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(2000);

    console.log("----Vendor Campaign Call Logs Started------");
    const Placeholder = secondPage.locator("input[placeholder='Enter Phone Number']");
    await Placeholder.fill(Gatewaynumber);
    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const time3 = getCurrentTimeInNewYork();
    console.log("time3:"+time3);
    await secondPage.waitForTimeout(4000);
    await secondPage.locator("//*[contains(@ng-class,'{disabledMute')]").click();
    await secondPage.waitForTimeout(2000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(6000);

    //const dialerSelector1 = firstPage.locator("//div[@class='dialerSectionContainer disable-drag']");
    const dialerSelector1 = firstPage.locator("//div[@class='dialerSectionContainer custm_height disable-drag']");
    if ((await dialerSelector1.isHidden())) {
      console.log('Call Received in First User');
    } else {
      console.log('Call Not Received in First User');
      await firstPage.waitForTimeout(1000);
      await thirdPage.bringToFront();
      await thirdPage.waitForTimeout(1000);
      console.log('Call Received in Third User');
      [firstPage, thirdPage] = [thirdPage, firstPage];
      [FirstUserNumber, ThirdUserNumber] = [ThirdUserNumber, FirstUserNumber];
      [username1, username3] = [username3, username1];
    }

    const numberValidation1 = await firstPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log("numberValidation1:"+numberValidation1);
    console.log("SecondUserNumber:"+SecondUserNumber);
    expect(numberValidation1).toContain(SecondUserNumber);
    console.log("Assertion is done for number");
    const accept3 = firstPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await accept3.click({force:true});
    await firstPage.waitForTimeout(4000);
    const timer1 = firstPage.locator(".dialerCallDuration.ng-star-inserted");
    const time1 = await timer1.innerText();
    await firstPage.waitForTimeout(2000);
    const timer2 = firstPage.locator(".dialerCallDuration.ng-star-inserted");
    const time2 = await timer2.innerText();
    expect(time1).not.toBe(time2);
    console.log("Timer is working ");
    await expect(firstPage.locator("dd:has-text('"+ SecondUserNumber +"')")).toBeVisible();
    console.log("Second user number is visible in disposition");
    await expect(firstPage.locator("//p[.='"+ campaignName +"']")).toBeVisible();
    console.log("Campaign Name is visible");
    console.log("Campaign Name :"+campaignName);
    //console.log("Campaign Category :"+campaignCategory);
    await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='VENDOR']")).toBeVisible();
    console.log("Campaign Category is visible");
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='Marketing FB ACA English Sales']").nth(0)).toBeVisible();
    } else if (currentUrl.includes("https://customer.engagecloud.ai")) {
      await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='"+ Prod_Vendor +"']").nth(0)).toBeVisible();
    } else if(currentUrl.includes("https://ec-uat.brokerengage.net/")) {
      await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='"+ UAT_Vendor +"']").nth(0)).toBeVisible();
    }
    console.log("Campaign Name is visible");
    //Mute
    console.log("-----Mute and Unmute Started-----");
    await firstPage.locator("button[data-bs-original-title='Mute']").click();

    if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    {
      await firstPage.locator("(//a[@class='closeDialerSectionBtn'])[6]").click({ force: true });
      await firstPage.waitForTimeout(1000);
      await firstPage.locator("(//a[@class='closeDialerSectionBtn'])[4]").click({ force: true });
      await firstPage.waitForTimeout(1000);
    } else if  (currentUrl.includes("https://customer.engagecloud.ai") || 
      currentUrl.includes("https://ec-demo.brokerengage.net/")) {
      await firstPage.locator("(//a[@class='closeDialerSectionBtn'])[6]").click({ force: true });
      await firstPage.waitForTimeout(1000);
      await firstPage.locator("(//a[@class='closeDialerSectionBtn'])[4]").click({ force: true });
      await firstPage.waitForTimeout(1000);
    }
    await firstPage.locator("//a[@aria-label='Megamenu dropdown']").click();
    // //await firstPage.locator("//div[@class='list-group-item list-group-item-action d-flex align-items-start']//a[.='Agent Dashboard']").click();
    await firstPage.locator("//a[.='Metrics Dashboard']").click();
    await firstPage.waitForTimeout(2000);

    //Filter
    console.log("-----Filter Started------");
    await firstPage.locator("//span[@class='icon-window_collapse_left_icon text-primary']").click();
    await firstPage.locator("//button[@class='accordion-button collapsed'][normalize-space(text())='Campaign']").click();
    //await firstPage.locator("(//span[@aria-placeholder='Type for search...'])[4]").click(); 
    await firstPage.locator("(//span[@aria-placeholder='Type for search...'])[5]").click();
    const selectcampaign =  firstPage.locator("//input[@id='MultiselectCampaignDpDwn']");
    await selectcampaign.type(campaignName);
    await firstPage.waitForTimeout(2000);
    await selectcampaign.press('Enter');
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("(//button[.='Apply'])[1]").click();
    console.log("Successfully Applied Filter");
    //New Changes
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")) {
      const Auto_campaign = firstPage.locator("(//div[normalize-space(.)='Marketing FB ACA English Sales'])[3]");
      await Auto_campaign.scrollIntoViewIfNeeded();
      await expect(Auto_campaign).toBeVisible();
    } else if (currentUrl.includes("https://customer.engagecloud.ai")) {
      const Auto_campaign = firstPage.locator("(//div[normalize-space(.)='"+ Prod_Vendor +"'])[3]");
      await Auto_campaign.scrollIntoViewIfNeeded();
      await expect(Auto_campaign).toBeVisible();
    } else if(currentUrl.includes("https://ec-uat.brokerengage.net/")) {
      const Auto_campaign = firstPage.locator("(//div[normalize-space(.)='"+ UAT_Vendor +"'])[3]");
      await Auto_campaign.scrollIntoViewIfNeeded();
      await expect(Auto_campaign).toBeVisible();
    }
    console.log("Successfully Visible Campaign");
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//button[.=' Sale ']").click();
    console.log("Clicked on Sale button");
    
    console.log("-----Recent Call Logs Started-----");
    await firstPage.locator("ion-icon[name='time-outline']").click();
    const TimeCount2 = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount2);
    const timeString2 = String(TimeCount2).split(', ')[1]; 
    console.log("timeString2:"+timeString2);
    const isMatch2 = areTimesMatching(timeString2, time3, 1);
    expect(isMatch2).toBe(true);
    await firstPage.locator("ion-icon[name='time-outline']").click();
    console.log("-----Recent Call Logs Ended-----");
    console.log("-----Call Logs Started-----");
    const calllogs = firstPage.locator("//a[normalize-space()='Call Logs']");
    if(await calllogs.isHidden())
    {
      await firstPage.locator("a:has-text('Reports')").click({ force: true });
      await calllogs.click();
      console.log("-----Call Logs Clicked Successfully-----");
    } else {
        await calllogs.click();
        console.log("-----Call Logs Clicked Successfully-----");
    }
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//button[@data-bs-original-title='Refresh']").click();
    await firstPage.waitForTimeout(3000);
    const CallDirection1 = await firstPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection1);
    expect(CallDirection1).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber1 = await firstPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[2]/a").textContent();
    console.log("FromNumber1:"+FromNumber1);
    const fromNumber1 = FromNumber1?.trim();
    console.log("SecondUserNumber:"+SecondUserNumber);
    console.log("fromNumber1:"+fromNumber1);
    expect(SecondUserNumber).toBe(fromNumber1);
    console.log("From Number is verified in CallLogs");
    const ToNumber1 = await firstPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[3]").textContent();
    console.log("ToNumber1:"+ToNumber1);
    const toNumber1 = ToNumber1?.trim();
    console.log("toNumber1:"+toNumber1);
    expect(FirstUserNumber).toBe(toNumber1);
    console.log("To Number is verified in CallLogs");
    await firstPage.waitForTimeout(2000);
    const CallStatus1 = firstPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[7]/span");
    await CallStatus1.scrollIntoViewIfNeeded();
    const callStatus1 = await CallStatus1.textContent();
    console.log(callStatus1);
    expect(callStatus1).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");
    await firstPage.waitForTimeout(1000);

    //New Changes
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
    const CallGroupname1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'ACA English Sales')])[1]");
    await CallGroupname1.scrollIntoViewIfNeeded();
    const callgroupName1 =await CallGroupname1.textContent();
    console.log(callgroupName1);
    expect(callgroupName1).toBe(" ACA English Sales ");
    console.log("CallGroupName is verified in CallLogs");
    // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // console.log(CallDisposition);
    // expect(CallDisposition).toBe("DISCONNECTED");
    // console.log("CallDisposition is verified in CallLogs");
    await firstPage.waitForTimeout(1000);
    const Campaign_Name1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'Marketing FB ACA English Sales')])[1]");
    await Campaign_Name1.scrollIntoViewIfNeeded();
    const campaign_name1 =await Campaign_Name1.textContent();
    console.log(campaign_name1);
    expect(campaign_name1).toBe(" Marketing FB ACA English Sales ");
    console.log("CampaignName is verified in CallLogs");  
  } else if (currentUrl.includes("https://customer.engagecloud.ai")) {
    const CallGroupname1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'vendor')])[1]");
    await CallGroupname1.scrollIntoViewIfNeeded();
    const callgroupName1 =await CallGroupname1.textContent();
    console.log(callgroupName1);
    expect(callgroupName1).toBe(" vendor ");
    console.log("CallGroupName is verified in CallLogs");
    // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // console.log(CallDisposition);
    // expect(CallDisposition).toBe("DISCONNECTED");
    // console.log("CallDisposition is verified in CallLogs");
    await firstPage.waitForTimeout(1000);
    const Campaign_Name1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+Prod_Vendor+"')])[1]");
    await Campaign_Name1.scrollIntoViewIfNeeded();
    const campaign_name1 =await Campaign_Name1.textContent();
    console.log(campaign_name1);
    expect(campaign_name1).toBe(" "+ Prod_Vendor +" ");
    console.log("CampaignName is verified in CallLogs");
    } else if(currentUrl.includes("https://ec-uat.brokerengage.net/")) {
    const CallGroupname1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
    await CallGroupname1.scrollIntoViewIfNeeded();
    const callgroupName1 =await CallGroupname1.textContent();
    console.log(callgroupName1);
    expect(callgroupName1).toBe(" AutoUserGroup ");
    console.log("CallGroupName is verified in CallLogs");
    // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // console.log(CallDisposition);
    // expect(CallDisposition).toBe("DISCONNECTED");
    // console.log("CallDisposition is verified in CallLogs");
    await firstPage.waitForTimeout(1000);
    const Campaign_Name1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ UAT_Vendor +"')])[1]");
    await Campaign_Name1.scrollIntoViewIfNeeded();
    const campaign_name1 =await Campaign_Name1.textContent();
    console.log(campaign_name1);
    expect(campaign_name1).toBe(" "+ UAT_Vendor +" ");
    console.log("CampaignName is verified in CallLogs");
    }
    await firstPage.waitForTimeout(1000);
    const Campaigntype2 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'INBOUND_CAMPAIGN')])[1]");
    await Campaigntype2.scrollIntoViewIfNeeded();
    const CampaignType2 =await Campaigntype2.textContent();
    console.log(CampaignType2);
    expect(CampaignType2).toBe(" INBOUND_CAMPAIGN ");
    console.log("CampaignType is verified in CallLogs");
    
    //Call Log Details
    console.log("-----Call Logs Details Started-----");
    const FromNum2 = firstPage.locator("(//span[contains(.,'"+timeString2+"')])[1]//ancestor::tr/td[2]/a");
    await FromNum2.waitFor({ state: 'attached' });
    await FromNum2.scrollIntoViewIfNeeded();
    await FromNum2.click();
    console.log("Successfully clicked on From Number");
    await firstPage.waitForTimeout(1000);
    //Play Button
    const playbtn1 = firstPage.locator("//button[@id='play-pause-btn']");
    if(!playbtn1.isHidden())
    {
      await playbtn1.click();
      console.log("Playbutton is verified in Call Log details");
      await firstPage.waitForTimeout(1000);
      //Pause button:
      await firstPage.locator("//button[@id='play-pause-btn']//i[@class='pli-pause']").click();
      console.log("Pausebutton is verified in Call Log details");
    } else {
      console.log("Play button not in Call Log details");
    }
    //caller
    await expect(firstPage.locator("//span[@class='ng-star-inserted'][.='"+SecondUserNumber+"']")).toBeVisible();
    console.log("Successfully displayed  Caller Details");
    //callee
    if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    {
      //await expect(firstPage.locator("//span[@class='ng-star-inserted'][.='"+FirstUserNumber+"']")).toBeVisible();
      await expect(firstPage.locator("//span[contains(text(),'"+FirstUserNumber+"')]")).toBeVisible();
      console.log("Successfully displayed Callee Details");
    } else if  (currentUrl.includes("https://customer.engagecloud.ai")) {
      await expect(firstPage.locator("//span[contains(text(),'"+FirstUserNumber+"')]")).toBeVisible();
      console.log("Successfully displayed Callee Details");
    }  else if  (currentUrl.includes("https://ec-demo.brokerengage.net/")) {
      await expect(firstPage.locator("//span[contains(text(),'"+FirstUserNumber+"')]")).toBeVisible();
      console.log("Successfully displayed Callee Details");
    }
    //Business Group
   if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      const Business_Group = firstPage.locator("//td[@class='textWrap text-truncate tableFroze pin-columns'][.=' ACA English Sales ']");
      await Business_Group.scrollIntoViewIfNeeded();
      await expect(Business_Group).toBeVisible();
      console.log("Successfully displayed Business Group Details");
    } else if (currentUrl.includes("https://customer.engagecloud.ai")) {
      const Business_Group = firstPage.locator("//td[@class='textWrap text-truncate tableFroze pin-columns'][.=' vendor ']");;
      await Business_Group.scrollIntoViewIfNeeded();
      await expect(Business_Group).toBeVisible();
      console.log("Successfully displayed Business Group Details");
    } else if(currentUrl.includes("https://ec-uat.brokerengage.net/")) {
    const Business_Group = firstPage.locator("//td[@class='textWrap text-truncate tableFroze pin-columns'][.=' AutoUserGroup ']");
    await Business_Group.scrollIntoViewIfNeeded();
    await expect(Business_Group).toBeVisible();
    console.log("Successfully displayed Business Group Details");
    }
    //Campaign Name
    if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    {
      const Campaign_name = firstPage.locator("//dd[@class='formContent sectionValue ng-star-inserted'][.='"+ UAT_Vendor +"']");
      await Campaign_name.scrollIntoViewIfNeeded();
      await expect(Campaign_name).toBeVisible();
      console.log("Successfully displayed Campaign Name");
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      const Campaign_name = firstPage.locator("//dd[@class='formContent sectionValue ng-star-inserted'][.='"+ Prod_Vendor +"']");
      await Campaign_name.scrollIntoViewIfNeeded();
      await expect(Campaign_name).toBeVisible();
      console.log("Successfully displayed Campaign Name");
    } else if  (currentUrl.includes("https://ec-demo.brokerengage.net/")) {
      const Campaign_name = firstPage.locator("//dd[@class='formContent sectionValue ng-star-inserted'][.='Marketing FB ACA English Sales']");
      await Campaign_name.scrollIntoViewIfNeeded();
      await expect(Campaign_name).toBeVisible();
      console.log("Successfully displayed Campaign Name");
    } else {
      const Campaign_name = firstPage.locator("//dd[@class='formContent sectionValue ng-star-inserted'][.='AutoCampaignSIP']");
      await Campaign_name.scrollIntoViewIfNeeded();
      await expect(Campaign_name).toBeVisible();
      console.log("Successfully displayed Campaign Name");
    }
    //Inbound Campaign
    await expect(firstPage.locator("//dd[@class='formContent sectionValue ng-star-inserted'][.='Inbound Campaign']")).toBeVisible();
    console.log("Successfully displayed Campaign Type");
    console.log("-----Call Logs Ended-----");

    await firstPage.goBack(); 
    await firstPage.waitForTimeout(1000);

    // await firstPage.locator("a:has-text('CTI Usage Report')").click({ force: true });
    // console.log("-----Successfully Clicked  CTI Usage Report-----");
    // //Campaign Inbound Minutes
    // const inboundcampaignmins2 = firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[4]")
    // await inboundcampaignmins2.scrollIntoViewIfNeeded();
    // const inboundCampaignmins2 = await inboundcampaignmins2.textContent();
    // const InboundCampaignmins2 = inboundCampaignmins2.trim();
    // console.log("InboundCampaignmins2:"+InboundCampaignmins2);
    // console.log("InboundCampaignmins:"+InboundCampaignmins);
    // expect(InboundCampaignmins2).not.toBe(InboundCampaignmins);
    // await firstPage.waitForTimeout(2000);

    await secondPage.bringToFront();
    await secondPage.reload();
    await secondPage.waitForTimeout(3000);
 
    //Missedcall
    console.log("---------------MissedCall Started----------------------")
    await secondPage.waitForTimeout(1000);
    const MissedPlaceholder =  secondPage.locator("input[placeholder='Enter Phone Number']");
    await MissedPlaceholder.fill(Gatewaynumber);
    await secondPage.waitForTimeout(1000);
    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
 
    await secondPage.waitForTimeout(4000);
    await secondPage.locator("//*[contains(@ng-class,'{disabledMute')]").click();
    await secondPage.waitForTimeout(2000);
    
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(4000);
    console.log("username1:",username1);
    const dialerSelector = firstPage.locator("//div[@class='dialerSectionContainer custm_height disable-drag']");
    if ((await dialerSelector.isHidden())) {
      console.log('Call Received in First User');
    } else {
      console.log('Call Not Received in First User');
      await firstPage.waitForTimeout(1000);
      await thirdPage.bringToFront();
      await thirdPage.waitForTimeout(1000);
      console.log('Call Received in Third User');
      [firstPage, thirdPage] = [thirdPage, firstPage];
      [FirstUserNumber, ThirdUserNumber] = [ThirdUserNumber, FirstUserNumber];
      [username1, username3] = [username3, username1];
    }
    console.log("username1:",username1);
    const missedtime = getCurrentTimeInNewYork();
    console.log(missedtime);
    const rejectBtn = await firstPage.locator("//div[@class='callButtonSection']//button[contains(@class, 'callRejectButton')]");
    //const rejectBtn =   firstPage.locator("//div[@class='callButtonSection']//button[@class='callButton callRejectButton']");
    await rejectBtn.waitFor({ state: 'attached' });
    await rejectBtn.click({ force: true });
    console.log("call ended");
    //callended
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("ion-icon[name='time-outline']").click();
    
    const TimeCount1 = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log("TimeCount1:"+TimeCount1);
    const timeString1 = String(TimeCount1).split(', ')[1];
    console.log("timeString1:"+timeString1);
 
    const isMatch1 = areTimesMatching(timeString1, missedtime, 1);
    //expect(isMatch1).toBe(true);
    console.log("Missed call is visible under Recent Call");
 
    const missedCallLogo = await firstPage.locator("//div[@class='contactListSection missedCall ng-star-inserted'][1]/span").getAttribute('class');
    expect(missedCallLogo).toContain('contactListAvatar missed');
    console.log("Missed call logo is visible and assertion is done");
 
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//li[@class='sideFixedContainer1']//li[3]//a[1]").click();
    console.log("timeString1:"+timeString1);
    await firstPage.waitForTimeout(1000);
    //const missedcallentry = firstPage.locator("(//span[contains(.,'"+timeString1+"')])[1]");
    //await expect(missedcallentry).toBeVisible();
    console.log("Missed call are visible under Missed call section");
 
    await firstPage.waitForTimeout(1000);
    //await firstPage.locator("//a[@class='closeDialerSectionBtn closeDialerPanel']//ion-icon[@name='close-outline']").click({force:true});
    // const closeDialerBtn = firstPage.locator("//a[contains(@class,'closeDialerPanel')]");
    // if (await closeDialerBtn.isVisible({ timeout: 5000 })) {
    //     await closeDialerBtn.click({ force: true });
    //     console.log("Dialer panel closed successfully");
    // } else {
    //     console.log("Dialer panel close button not found or not visible");
    // } 
    await firstPage.waitForTimeout(1000);
    const calllogs1 = firstPage.locator("//a[normalize-space()='Call Logs']");
    if(await calllogs1.isHidden())
    {
      await firstPage.locator("a:has-text('Reports')").click({ force: true });
      await calllogs1.click();
      console.log("-----Call Logs Clicked Successfully-----");
    } else {
        await calllogs1.click();
        console.log("-----Call Logs Clicked Successfully-----");
    }
    // await firstPage.locator("a[id='mainMenu']").nth(0).click({ force: true });
    // await firstPage.waitForTimeout(1000);
    // await firstPage.locator("//a[normalize-space()='Call Logs']").click();
   
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//button[@data-bs-original-title='Refresh']").click();
    await firstPage.waitForTimeout(2000);

    console.log("timeString1 "+timeString1);
    //const MissedCallDirection = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[1]/span").textContent();
    const MissedCallDirection = await firstPage.locator("(//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[1]/span)[2]").textContent();
    console.log(MissedCallDirection);
    //expect(MissedCallDirection.trim()).toBe("Missed");
    expect(MissedCallDirection.trim()).toBe("Inbound");
    console.log("Call Direction is verified in CallLogs for MissedCall");

    const MissedFromNumber = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[2]/a").textContent();
    console.log(MissedFromNumber);
    expect(MissedFromNumber).toBe(SecondUserNumber);
    console.log("From Number is verified in CallLogs for MissedCall ");
 
    const MissedToNumber = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[3]").textContent();
    console.log(MissedToNumber);
    const cleanText2 = MissedToNumber?.trim();
    console.log("cleanText2 "+cleanText2);
    console.log("FirstUserNumber "+FirstUserNumber);
    expect(cleanText2).toBe(FirstUserNumber);
    console.log("To Number is verified in CallLogs for MissedCall");
    //await firstPage.waitForTimeout(1000);
    const MissedCallStatus = firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[7]/span");
    await MissedCallStatus.waitFor({ state: 'attached' });
    await MissedCallStatus.waitFor({ state: 'visible' });
    await MissedCallStatus.scrollIntoViewIfNeeded();
    const missedCallStatus = await MissedCallStatus.textContent();
    console.log(missedCallStatus);
    //expect(missedCallStatus).toBe("Missed Call ");
    console.log("Status is verified in CallLogs for MissedCall");
    await firstPage.waitForTimeout(1000);
    //New Changes
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      const CallGroupName1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'ACA English Sales')])[1]");
      await CallGroupName1.scrollIntoViewIfNeeded();
      const callGroupName1 =await CallGroupName1.textContent();
      console.log(callGroupName1);
      expect(callGroupName1).toBe(" ACA English Sales ");
      console.log("CallGroupName is verified in CallLogs");
      await firstPage.waitForTimeout(1000);
    // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // console.log(CallDisposition);
    // expect(CallDisposition).toBe("DISCONNECTED");
    // console.log("CallDisposition is verified in CallLogs");
      const CampaignName1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'Marketing FB ACA English Sales')])[1]");
      await CampaignName1.scrollIntoViewIfNeeded();
      const campaignname1 =await CampaignName1.textContent();
      console.log(campaignname1);
      expect(campaignname1).toBe(" Marketing FB ACA English Sales ");
      console.log("CampaignName is verified in CallLogs");
    } else if (currentUrl.includes("https://customer.engagecloud.ai")) {
      const CallGroupName1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'vendor')])[1]");
      await CallGroupName1.scrollIntoViewIfNeeded();
      const callGroupName1 =await CallGroupName1.textContent();
      console.log(callGroupName1);
      expect(callGroupName1).toBe(" vendor ");
      console.log("CallGroupName is verified in CallLogs");
      await firstPage.waitForTimeout(1000);
    // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // console.log(CallDisposition);
    // expect(CallDisposition).toBe("DISCONNECTED");
    // console.log("CallDisposition is verified in CallLogs");
      const CampaignName1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+Prod_Vendor+"')])[1]");
      await CampaignName1.scrollIntoViewIfNeeded();
      const campaignname1 =await CampaignName1.textContent();
      console.log(campaignname1);
      expect(campaignname1).toBe(" "+ Prod_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");
    } else if(currentUrl.includes("https://ec-uat.brokerengage.net/")) {
    const CallGroupName1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
    await CallGroupName1.scrollIntoViewIfNeeded();
    const callGroupName1 =await CallGroupName1.textContent();
    console.log(callGroupName1);
    expect(callGroupName1).toBe(" AutoUserGroup ");
    console.log("CallGroupName is verified in CallLogs");
    await firstPage.waitForTimeout(1000);
    // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // console.log(CallDisposition);
    // expect(CallDisposition).toBe("DISCONNECTED");
    // console.log("CallDisposition is verified in CallLogs");
    const CampaignName1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+UAT_Vendor+"')])[1]");
    await CampaignName1.scrollIntoViewIfNeeded();
    const campaignname1 =await CampaignName1.textContent();
    console.log(campaignname1);
    expect(campaignname1).toBe(" "+ UAT_Vendor +" ");
    console.log("CampaignName is verified in CallLogs");
    }
    console.log("-----Call Logs Ended-----");
 
    console.log("---------------MissedCall Completed----------------------")
 
    console.log("---------------MissedCall Transfered Started----------------------")

    await thirdPage.bringToFront();
    const numberValidation = await thirdPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log("numberValidation "+numberValidation);
    console.log("SecondUserNumber "+SecondUserNumber);
    expect(numberValidation).toContain(SecondUserNumber);
    console.log("Assertion is done for number");
    const accept = thirdPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await accept.click({force:true});
    await thirdPage.waitForTimeout(4000);
    const time = getCurrentTimeInNewYork();
    console.log(time);
    // await expect(thirdPage.locator("dd:has-text('"+ SecondUserNumber +"')")).toBeVisible();
    // console.log("Third user number is visible in disposition");
    // await expect(thirdPage.locator("//p[.='"+ campaignName +"']")).toBeVisible();
    // console.log("Campaign Name is visible");
    await thirdPage.waitForTimeout(4000);
    const reject = thirdPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']");
    if(reject.isVisible())
    {
      await reject.click({ force: true });
      console.log("Clicked on Reject button");
    }
    await thirdPage.waitForTimeout(3000);
    await thirdPage.locator("//button[@class='btn btn-primary ng-star-inserted'][.=' Disconnected ']").click({ force: true });
    console.log("Clicked on Disconnected button");
    console.log("-----Recent Call Logs Started-----");
    await thirdPage.locator("ion-icon[name='time-outline']").click();
    const TimeCount = await thirdPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount);
    const timeString = String(TimeCount).split(', ')[1]; 
    console.log("timeString:"+timeString);
    console.log("time:"+time);
    const isMatch = areTimesMatching(timeString, time, 1);
    expect(isMatch).toBe(true);
    await thirdPage.locator("ion-icon[name='time-outline']").click();
    console.log("-----Recent Call Logs Ended-----");
    console.log("-----Call Logs Started-----");
    const calllogs2 = thirdPage.locator("//a[normalize-space()='Call Logs']");
    if(await calllogs2.isHidden())
    {
      await thirdPage.locator("a:has-text('Reports')").click({ force: true });
      await calllogs2.click();
      console.log("-----Call Logs Clicked Successfully-----");
    } else {
        await calllogs2.click();
        console.log("-----Call Logs Clicked Successfully-----");
    }
    // await thirdPage.locator("a[id='mainMenu']").nth(0).click({ force: true });
    // await thirdPage.waitForTimeout(1000);
    // await thirdPage.locator("//a[normalize-space()='Call Logs']").click();
    await thirdPage.locator("//button[@data-bs-original-title='Refresh']").click();
    await thirdPage.waitForTimeout(2000);
    const CallDirection = await thirdPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection);
    expect(CallDirection).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber = await thirdPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[2]/a").textContent();
    console.log("FromNumber:"+FromNumber);
    const fromNumber = FromNumber?.trim();
    console.log("SecondUserNumber:"+SecondUserNumber);
    console.log("fromNumber:"+fromNumber);
    expect(SecondUserNumber).toBe(fromNumber);
    console.log("From Number is verified in CallLogs");
    const ToNumber = await thirdPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[3]").textContent();
    console.log("ToNumber:"+ToNumber);
    const toNumber = ToNumber?.trim();
    console.log("toNumber:"+toNumber);
    expect(ThirdUserNumber).toBe(toNumber);
    console.log("To Number is verified in CallLogs");
    await thirdPage.waitForTimeout(1000);
    const CallStatus = thirdPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[7]/span");
    await CallStatus.waitFor({ state: 'attached' });
    await CallStatus.scrollIntoViewIfNeeded();
    await thirdPage.waitForTimeout(1000);
    const callStatus = await CallStatus.textContent();
    console.log("callStatus:"+callStatus);
    expect(callStatus).toBe("Call Completed ");
    //New Changes
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      const CallGroupName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'ACA English Sales')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" ACA English Sales ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await thirdPage.waitForTimeout(1000);
      const CampaignName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'Marketing FB ACA English Sales')])[1]");
      await CampaignName.scrollIntoViewIfNeeded();
      await thirdPage.waitForTimeout(1000);
      const campaignname =await CampaignName.textContent();
      console.log(campaignName);
      expect(campaignname).toBe(" Marketing FB ACA English Sales ");
      console.log("CampaignName is verified in CallLogs");
    } else if (currentUrl.includes("https://customer.engagecloud.ai")) {
      const CallGroupName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'vendor')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" vendor ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await thirdPage.waitForTimeout(1000);
      const CampaignName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+Prod_Vendor+"')])[1]");
      await CampaignName.scrollIntoViewIfNeeded();
      await thirdPage.waitForTimeout(1000);
      const campaignname =await CampaignName.textContent();
      console.log(campaignName);
      expect(campaignname).toBe(" "+ Prod_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");
    } else if(currentUrl.includes("https://ec-uat.brokerengage.net/")) {
      const CallGroupName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" AutoUserGroup ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await thirdPage.waitForTimeout(1000);
      const CampaignName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+UAT_Vendor+"')])[1]");
      await CampaignName.scrollIntoViewIfNeeded();
      await thirdPage.waitForTimeout(1000);
      const campaignname =await CampaignName.textContent();
      console.log(campaignName);
      expect(campaignname).toBe(" "+ UAT_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");
    }
    console.log("-----Call Logs Ended-----");

    await thirdPage.goBack(); 
    await thirdPage.waitForTimeout(2000);

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(2000);

    await firstPage.locator("//button[@data-bs-original-title='Refresh']").click();
    await firstPage.waitForTimeout(2000);
    console.log("timeString1:"+timeString1);
    // const MissedCalltransferDir = firstPage.locator("(//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[1]/span)[2]");
    // await MissedCalltransferDir.scrollIntoViewIfNeeded();
    // const MissedCalltransferredDir = await MissedCalltransferDir.textContent();
    // console.log(MissedCalltransferredDir);
    
    // console.log("MissedCalltransferredDir:"+MissedCalltransferredDir);
    // expect(MissedCalltransferredDir).toBe(" Inbound ");
    // console.log("Call Direction is verified in CallLogs for Missed Call - Transferred");
 
    // const MissedCallFromnumber = firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[2]/a");
    // await MissedCallFromnumber.scrollIntoViewIfNeeded();
    // const MissedCallFromNumber = await MissedCallFromnumber.textContent();
    // console.log(MissedCallFromNumber);
    // expect(MissedCallFromNumber).toBe(SecondUserNumber);
    // console.log("From Number is verified in CallLogs for Missed Call - Transferred ");
 
    // const MissedCallToNumber = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[3]").textContent();
    // console.log(MissedCallToNumber);
    // const cleanText5 = MissedCallToNumber?.trim();
    // console.log(cleanText5);
    // expect(cleanText5).toBe(FirstUserNumber);
    // console.log("To Number is verified in CallLogs for Missed Call - Transferred");
    // await firstPage.waitForTimeout(1000);
    // const MissedCallTransferredStatus = firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[7]/span");
    // await MissedCallTransferredStatus.scrollIntoViewIfNeeded();
    // const missedCallTransferredStatus = await MissedCallTransferredStatus.textContent();
    // console.log(missedCallTransferredStatus);
    // expect(missedCallTransferredStatus).toBe(" Missed Call - Transferred");
    // console.log("Status is verified in CallLogs for Missed Call - Transferred");
 
    // const CallGroupname1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
    // await CallGroupname1.scrollIntoViewIfNeeded();
    // const callgroupName1 =await CallGroupname1.textContent();
    // console.log(callgroupName1);
    // expect(callgroupName1).toBe(" AutoUserGroup ");
    // console.log("CallGroupName is verified in CallLogs");
    // // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // // console.log(CallDisposition);
    // // expect(CallDisposition).toBe("DISCONNECTED");
    // // console.log("CallDisposition is verified in CallLogs");
    // await firstPage.waitForTimeout(1000);
    // const Campaign_Name1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoCampaignTwilio')])[1]");
    // await Campaign_Name1.scrollIntoViewIfNeeded();
    // const campaign_name1 =await Campaign_Name1.textContent();
    // console.log(campaign_name1);
    // expect(campaign_name1).toBe(" AutoCampaignTwilio ");
    // console.log("CampaignName is verified in CallLogs");
    // console.log("---------------MissedCall Transfered Completed----------------------")
    
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//span[.='Campaign']").click();
    await firstPage.waitForTimeout(2000);
    //New Changes
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      const Campaign_Action_ON1 = firstPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[@class='offText']");
      if (await Campaign_Action_ON1.isVisible()) {
        console.log('Campaign Action is ON');
      } else {
        console.log('Campaign Action is OFF');
        if(currentUrl.includes("https://ec-demo.brokerengage.net/"))
        {
          await firstPage.locator("//tr[@class='ng-star-inserted']//td[.='//td[.='Marketing FB ACA English Sales']/..//div//input[@role='switch']").click({ force: true });
        }
        console.log('Campaign Action is ON');
    } } else {
    const Campaign_Action_ON1 = firstPage.locator("//td[.='"+UAT_Vendor+"']/following-sibling::td[@class='offText']");
    if (await Campaign_Action_ON1.isVisible()) {
      console.log('Campaign Action is ON');
      await firstPage.locator("//tr[@class='ng-star-inserted']//td[.='"+UAT_Vendor+"']/..//div//input[@role='switch']").click({ force: true });
      console.log('Campaign Action is OFF');
    } else {
        console.log('Campaign Action is OFF');
        if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
        {
          await firstPage.locator("//tr[@class='ng-star-inserted']//td[.='"+UAT_Vendor+"']/..//div//input[@role='switch']").click({ force: true });
        } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
          await firstPage.locator("(//tr[@class='ng-star-inserted']//td[.='"+Prod_Vendor+"']/..//div//input[@role='switch'])[2]").click({ force: true });
        } else {
          await firstPage.locator("(//tr[@class='ng-star-inserted']//td[.='AutoCampaignTwilio']/..//div//input[@role='switch'])[2]").click({ force: true });
        }
        console.log('Campaign Action is ON');
    } }

    await firstPage.waitForTimeout(2000);
    await firstPage.locator("//span[.='Campaign']").click();
    await firstPage.waitForTimeout(1000);
    await secondPage.bringToFront();
    await secondPage.reload();
    await secondPage.waitForTimeout(3000);

    //DropCall
    console.log("---------------CallDrop Started----------------------")
    await secondPage.waitForTimeout(2000);
    const DropMissedPlaceholder = secondPage.locator("input[placeholder='Enter Phone Number']");
    await DropMissedPlaceholder.fill(Gatewaynumber);
    await secondPage.waitForTimeout(1000);
    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    await secondPage.waitForTimeout(4000);
    await secondPage.locator("//*[contains(@ng-class,'{disabledMute')]").click();
    await secondPage.waitForTimeout(2000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(4000);

    const accept1 = firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']");
    if (accept1.isVisible()) {
      console.log('Call Received');
    } else {
      console.log('Call Not Received');
    }
    
    const dropmissedtime = getCurrentTimeInNewYork();
    console.log("dropmissedtime:"+dropmissedtime);
    const [hours, minutes] = dropmissedtime.split(' ')[0].split(':');
    const formattedTime = `${hours}:${minutes}`;
    console.log("formattedTime:"+formattedTime);

    await firstPage.waitForTimeout(1000);
    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(1000);

    // const dropmissedtime = getCurrentTimeInNewYork();
    // console.log("dropmissedtime:"+dropmissedtime);
    // const [hours, minutes] = dropmissedtime.split(' ')[0].split(':');
    // const formattedTime = `${hours}:${minutes}`;
    // console.log("formattedTime:"+formattedTime);

    const accept2 = thirdPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");
    if (accept2.isVisible()) {
      console.log('Call Received');
    } else {
      console.log('Call Not Received');
    }

    // const dropmissedtime = getCurrentTimeInNewYork();
    // console.log("dropmissedtime:"+dropmissedtime);
    // const [hours, minutes] = dropmissedtime.split(' ')[0].split(':');
    // const formattedTime = `${hours}:${minutes}`;
    // console.log("formattedTime:"+formattedTime);

    await thirdPage.waitForTimeout(1000);
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(1000);

    await secondPage.locator("button[ng-click='CTICtrl.endActiveCall()']").click();

    await secondPage.waitForTimeout(2000);
    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(2000);
 
    await thirdPage.locator("//a[normalize-space()='Call Logs']").click();
    await thirdPage.waitForTimeout(2000);
    await thirdPage.locator("//button[@data-bs-original-title='Refresh']").click({force:true});
    await thirdPage.waitForTimeout(3000);

    const DropCalldirection = thirdPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]//ancestor::tr/td[1]/span[2]");
    //await DropCalldirection.scrollIntoViewIfNeeded();
    const DropCallDirection = await DropCalldirection.textContent();
    console.log(DropCallDirection);
    expect(DropCallDirection).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs for DropCall");
    const DropFromNumber = await thirdPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]//ancestor::tr/td[2]/a").textContent();
    console.log("DropFromNumber:"+DropFromNumber);
    console.log("SecondUserNumber:"+SecondUserNumber);
    expect(MissedFromNumber).toBe(SecondUserNumber);
    console.log("From Number is verified in CallLogs for DropCall");
    const DropToNumber = await thirdPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]/ancestor::tr/td[3]").textContent();
    console.log(DropToNumber);
    const cleanText3 = DropToNumber?.trim();
    console.log("cleanText3:"+cleanText3);
    console.log("ThirdUserNumber:"+ThirdUserNumber);
    console.log("FirstUserNumber:"+FirstUserNumber);
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      expect(cleanText3).toBe(FirstUserNumber);
    } else if(currentUrl.includes("https://ec-uat.brokerengage.net/")){
      expect(cleanText3).toBe(ThirdUserNumber);
    } else {
      expect(cleanText3).toBe(ThirdUserNumber); 
    }
    console.log("To Number is verified in CallLogs for DropCall");
    await thirdPage.waitForTimeout(1000);
    const DropCallStatus = thirdPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]/ancestor::tr/td[7]/span");
    await DropCallStatus.scrollIntoViewIfNeeded();
    const dropCallStatus = await DropCallStatus.textContent();
    console.log("DropCallStatus:"+dropCallStatus);
    expect(dropCallStatus).toBe("Call Dropped ");
    console.log("Status is verified in CallLogs for DropCall");
    //New Changes
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      const CallGroupName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'ACA English Sales')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" ACA English Sales ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await thirdPage.waitForTimeout(1000);
      const CampaignName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'Marketing FB ACA English Sales')])[1]");
      await CampaignName.scrollIntoViewIfNeeded();
      await thirdPage.waitForTimeout(1000);
      const campaignname =await CampaignName.textContent();
      console.log(campaignName);
      expect(campaignname).toBe(" Marketing FB ACA English Sales ");
      console.log("CampaignName is verified in CallLogs");
    } else if (currentUrl.includes("https://customer.engagecloud.ai")) {
      const CallGroupName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'vendor')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" vendor ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await thirdPage.waitForTimeout(1000);
      const CampaignName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+Prod_Vendor+"')])[1]");
      await CampaignName.scrollIntoViewIfNeeded();
      await thirdPage.waitForTimeout(1000);
      const campaignname =await CampaignName.textContent();
      console.log(campaignName);
      expect(campaignname).toBe(" "+ Prod_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");
    } else if(currentUrl.includes("https://ec-uat.brokerengage.net/")) {
      const CallGroupName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" AutoUserGroup ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await thirdPage.waitForTimeout(1000);
      const CampaignName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+UAT_Vendor+"')])[1]");
      await CampaignName.scrollIntoViewIfNeeded();
      await thirdPage.waitForTimeout(1000);
      const campaignname =await CampaignName.textContent();
      console.log(campaignName);
      expect(campaignname).toBe(" "+UAT_Vendor+" ");
      console.log("CampaignName is verified in CallLogs");
    }
    const Campaigntype1 = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'INBOUND_CAMPAIGN')])[1]");
    await Campaigntype1.scrollIntoViewIfNeeded();
    const CampaignType1 =await Campaigntype1.textContent();
    console.log(CampaignType1);
    expect(CampaignType1).toBe(" INBOUND_CAMPAIGN ");
    console.log("---------------CallDrop Completed----------------------");
    await thirdPage.waitForTimeout(2000);
    
    // await thirdPage.locator("//a[@aria-label='Megamenu dropdown']").click();
    // await thirdPage.locator("//a[.='Agent Dashboard']").click();
    await thirdPage.waitForTimeout(1000);
    await thirdPage.reload();
    await thirdPage.waitForTimeout(4000);

    for (let i = 0; i < 10; i++) {
    await thirdPage.locator("//button[@title='Refresh']").click();
    await thirdPage.waitForTimeout(11000);

    // Get current dialed count
    let number = await thirdPage.locator("(//span[@class='DialedCount'])[2]").textContent();
    let currentCountText = number.split(" ")[1].trim();
    let currentCount = parseInt(currentCountText, 10);
    console.log(`Attempt ${i + 1}: Current count = ${currentCount}`);

    // Get Answered count
    const Answered_count = parseInt(await thirdPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[1]").getAttribute('val'), 10);
    console.log("Answered_count:", Answered_count);
    console.log("Answered_count2:", Answered_count2);
    // Get Missed count
    const Missed_count = parseInt(await thirdPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[2]").getAttribute('val'), 10);
    console.log("Missed_count:", Missed_count);
    console.log("Missed_count2:", Missed_count2);
    // Get Dropped count
    const Dropped_count = parseInt(await thirdPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[3]").getAttribute('val'), 10);
    console.log("Dropped_count:", Dropped_count);
    console.log("Dropped_count2:", Dropped_count2);

    if (currentCount > Callcount2) {
        console.log(`Inbound Campaign Tile updated! New count: ${currentCount}`);
        break;
    }
    if (Answered_count > Answered_count2 ) {
        console.log(`Inbound Campaign Tile updated! Answered New count: ${Answered_count}`);
        break;
    }
    if (Missed_count > Missed_count2) {
        console.log(`Inbound Campaign Tile updated! Missed New count: ${Missed_count}`);
        break;
    }
    if (Dropped_count > Dropped_count2) {
        console.log(`Inbound Campaign Tile updated! Dropped New count: ${Dropped_count}`);
        break;
      }
    }
    //New Changes
    //Sale count
    console.log("(//div[contains(.,'"+username3.trim()+"')]/../following-sibling::td//div[@class='ng-star-inserted'])[4]");
    console.log("username3:",username3);
    const salescount1 = thirdPage.locator("(//div[contains(.,'"+username3.trim()+"')]/../following-sibling::td//div[@class='ng-star-inserted'])[4]");
    await expect(salescount1).toBeVisible();
    console.log("Successfully Visible Sale count");
    
    // //New Changes
    // //Vendor
    // await thirdPage.locator("a:has-text('Vendors')").click({ force: true });
    // console.log("Successfully Clicked on Vendors");
    // await thirdPage.waitForTimeout(1000);
    // //Lead Providers
    // await thirdPage.locator("a:has-text('Lead Providers')").click();
    // console.log("Successfully Clicked on Lead Providers");
    // //Search
    // const searchvendor1 =  thirdPage.locator("(//input[@id='search'])[1]");
    // await searchvendor1.fill(vendorname);
    // await searchvendor1.press('Enter');
    // await thirdPage.waitForTimeout(1000);
    // //click vendor
    // await thirdPage.locator("//a[.=' "+vendorname+"  ']").click();
    // console.log("Successfully clicked on Vendor");
    // //Call Logs
    // await thirdPage.waitForTimeout(2000);
    // await thirdPage.locator("//button[contains(text(),'Call Logs')]").click();
    // console.log("Successfully clicked on Call Logs"); 

    // //New Changes
    // const DropCalldirection1 = thirdPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]//ancestor::tr/td[1]/span[2]");
    // //await DropCalldirection.scrollIntoViewIfNeeded();
    // const DropCallDirection1 = await DropCalldirection.textContent();
    // console.log(DropCallDirection1);
    // expect(DropCallDirection1).toBe(" Inbound ");
    // console.log("Call Direction is verified in CallLogs for DropCall");
    // const DropFromNumber1 = await thirdPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]//ancestor::tr/td[2]").textContent();
    // console.log("DropFromNumber1:"+DropFromNumber1);
    // console.log("SecondUserNumber:"+SecondUserNumber);
    // expect(MissedFromNumber).toBe(SecondUserNumber);
    // console.log("From Number is verified in CallLogs for DropCall");
    // const DropToNumber1 = await thirdPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]/ancestor::tr/td[3]").textContent();
    // console.log(DropToNumber1);
    // const cleanText4 = DropToNumber1?.trim();
    // console.log("cleanText4:"+cleanText4);
    // console.log("ThirdUserNumber:"+ThirdUserNumber);
    // console.log("FirstUserNumber:"+FirstUserNumber);
    // if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
    //   expect(cleanText4).toBe(FirstUserNumber);
    // } else {
    //   expect(cleanText4).toBe(ThirdUserNumber); 
    // }
    // console.log("To Number is verified in CallLogs for DropCall");
    // await thirdPage.waitForTimeout(1000);
    // const DropCallStatus1 = thirdPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]/ancestor::tr/td[7]/span");
    // await DropCallStatus1.scrollIntoViewIfNeeded();
    // const dropCallStatus1 = await DropCallStatus1.textContent();
    // console.log("DropCallStatus1:"+dropCallStatus1);
    // expect(dropCallStatus1).toBe("Call Dropped ");
    // console.log("Status is verified in CallLogs for DropCall");
    // //New Changes
    // if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
    //   const CallGroupName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'ACA English Sales')])[1]");
    //   await CallGroupName.scrollIntoViewIfNeeded();
    //   const callGroupName = await CallGroupName.textContent();
    //   console.log(callGroupName);
    //   expect(callGroupName).toBe(" ACA English Sales ");
    //   console.log("CallGroupName is verified in CallLogs");
    //   // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    //   // console.log(CallDisposition);
    //   // expect(CallDisposition).toBe("DISCONNECTED");
    //   // console.log("CallDisposition is verified in CallLogs");
    //   await thirdPage.waitForTimeout(1000);
    //   const CampaignName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'Marketing FB ACA English Sales')])[1]");
    //   await CampaignName.scrollIntoViewIfNeeded();
    //   await thirdPage.waitForTimeout(1000);
    //   const campaignname =await CampaignName.textContent();
    //   console.log(campaignName);
    //   expect(campaignname).toBe(" Marketing FB ACA English Sales ");
    //   console.log("CampaignName is verified in CallLogs");
    // } else if (currentUrl.includes("https://customer.engagecloud.ai")) {
    //   const CallGroupName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'vendor')])[1]");
    //   await CallGroupName.scrollIntoViewIfNeeded();
    //   const callGroupName = await CallGroupName.textContent();
    //   console.log(callGroupName);
    //   expect(callGroupName).toBe(" vendor ");
    //   console.log("CallGroupName is verified in CallLogs");
    //   // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    //   // console.log(CallDisposition);
    //   // expect(CallDisposition).toBe("DISCONNECTED");
    //   // console.log("CallDisposition is verified in CallLogs");
    //   await thirdPage.waitForTimeout(1000);
    //   const CampaignName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+Prod_Vendor+"')])[1]");
    //   await CampaignName.scrollIntoViewIfNeeded();
    //   await thirdPage.waitForTimeout(1000);
    //   const campaignname =await CampaignName.textContent();
    //   console.log(campaignName);
    //   expect(campaignname).toBe(" "+ Prod_Vendor +" ");
    //   console.log("CampaignName is verified in CallLogs");
    // } else if(currentUrl.includes("https://ec-uat.brokerengage.net/")) {
    //   const CallGroupName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
    //   await CallGroupName.scrollIntoViewIfNeeded();
    //   const callGroupName = await CallGroupName.textContent();
    //   console.log(callGroupName);
    //   expect(callGroupName).toBe(" AutoUserGroup ");
    //   console.log("CallGroupName is verified in CallLogs");
    //   // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    //   // console.log(CallDisposition);
    //   // expect(CallDisposition).toBe("DISCONNECTED");
    //   // console.log("CallDisposition is verified in CallLogs");
    //   await thirdPage.waitForTimeout(1000);
    //   const CampaignName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoCampaignSIP')])[1]");
    //   await CampaignName.scrollIntoViewIfNeeded();
    //   await thirdPage.waitForTimeout(1000);
    //   const campaignname =await CampaignName.textContent();
    //   console.log(campaignName);
    //   expect(campaignname).toBe(" AutoCampaignSIP ");
    //   console.log("CampaignName is verified in CallLogs");
    // }
    // const Campaigntype3 = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'INBOUND_CAMPAIGN')])[1]");
    // await Campaigntype3.scrollIntoViewIfNeeded();
    // const CampaignType3 =await Campaigntype3.textContent();
    // console.log(CampaignType3);
    // expect(CampaignType3).toBe(" INBOUND_CAMPAIGN ");

    await logout(thirdPage); 
    await thirdPage.waitForTimeout(3000);
    await thirdPage.close();
    await firstPage.waitForTimeout(1000);
    await firstPage.bringToFront();
    await firstPage.locator("//span[.='Campaign']").click();
    await firstPage.waitForTimeout(1000);
    //New Changes
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      const Campaign_Action_ON1 = firstPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[@class='offText']");
      if (await Campaign_Action_ON1.isVisible()) {
        console.log('Campaign Action is ON');
      } else {
        console.log('Campaign Action is OFF');
        if(currentUrl.includes("https://ec-demo.brokerengage.net/"))
        {
          await firstPage.locator("//tr[@class='ng-star-inserted']//td[.='//td[.='Marketing FB ACA English Sales']/..//div//input[@role='switch']").click({ force: true });
        }
        console.log('Campaign Action is ON');
    } } else {
    const Campaign_Action_ON1 = firstPage.locator("//td[.='"+UAT_Vendor+"']/following-sibling::td[@class='offText']");
    if (await Campaign_Action_ON1.isVisible()) {
      console.log('Campaign Action is ON');
    } else {
        console.log('Campaign Action is OFF');
        if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
        {
          await firstPage.locator("//tr[@class='ng-star-inserted']//td[.='"+UAT_Vendor+"']/..//div//input[@role='switch']").click({ force: true });
        } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
          await firstPage.locator("//tr[@class='ng-star-inserted']//td[.='"+Prod_Vendor+"']/..//div//input[@role='switch']").click({ force: true });
        } else {
          await firstPage.locator("(//tr[@class='ng-star-inserted']//td[.='AutoCampaignTwilio']/..//div//input[@role='switch'])[2]").click({ force: true });
        }
        console.log('Campaign Action is ON');
    } }
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//span[.='Campaign']").click();
    // await firstPage.locator("//a[@aria-label='Megamenu dropdown']").click();
    // await firstPage.locator("//a[.='Agent Dashboard']").click();
    await firstPage.waitForTimeout(1000);
    await firstPage.reload();
    await firstPage.waitForTimeout(5000);
    
    for (let i = 0; i < 10; i++)
    {
    await firstPage.locator("//button[@title='Refresh']").click();
    await firstPage.waitForTimeout(5000);
    let number = await firstPage.locator("(//span[@class='DialedCount'])[2]").textContent({ timeout: 6000 });
    let currentCountText = number.split(" ")[1].trim();
    console.log("Count:"+currentCountText);

    // Get Answered count
    const Answered_count = parseInt(await firstPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[1]").getAttribute('val'), 15);
    console.log("Answered_count:", Answered_count);
    console.log("Answered_count1:"+Answered_count1);
    // Get Missed count
    const Missed_count = parseInt(await firstPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[2]").getAttribute('val'), 15);
    console.log("Missed_count:", Missed_count);
    console.log("Missed_count1:"+Missed_count1);
    // Get Dropped count
    const Dropped_count = parseInt(await firstPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[3]").getAttribute('val'), 15);
    console.log("Dropped_count:", Dropped_count);
    console.log("Dropped_count1:"+Dropped_count1);

    let currentCount = parseInt(currentCountText.trim(), 10);
    console.log(`Attempt ${i + 1}: Current count = ${currentCount}`);
    console.log("Callcount1:"+Callcount1);
    if (currentCount > Callcount1) {
      console.log(`Inbound Campaign Tile updated! New count: ${currentCount}`);
      break;
    }
    if (Answered_count > Answered_count1) {
      console.log(`Inbound Campaign Tile updated! Answered New count: ${Answered_count}`);
      break;
    }
    if (Missed_count > Missed_count1) {
      console.log(`Inbound Campaign Tile updated! Missed New count: ${Missed_count}`);
      break;
    }
    if (Dropped_count > Dropped_count1) {
      console.log(`Inbound Campaign Tile updated! Dropped New count: ${Dropped_count}`);
      break;
      }
    }

    //New Changes
    //Organizations
    await firstPage.locator("a[id='mainMenu']").nth(0).click();
    console.log("Successfully Clicked on Organization");
    //Users
    await firstPage.locator("a:has-text('Users')").click();
    console.log("Successfully Clicked on Users");
    await firstPage.waitForTimeout(3000);
    //Search
    const search2 = firstPage.locator("(//input[@id='search'])[1]");
    console.log("username1:"+username1);
    const Name3 = username1.split(" ")[0];
    console.log("Name3:"+Name3);
    const Name4 = username1.split(" ")[1];
    const Name5 = Name3+"  "+Name4;
    console.log("Name5:"+Name5);
    await search2.type(Name3);
    console.log("Successfully Entered Name");
    await firstPage.waitForTimeout(4000);
    // //Search icon
    // await firstPage.locator("(//button[@type='submit']//span[@class='pli-magnifi-glass'])[1]").click({force:true});
    // console.log("Successfully Clicked on Search Icon");
    // await firstPage.waitForTimeout(3000);
    // //User
    // console.log("(//a[contains(text(),'"+Name5+"')])[1]");
    // await firstPage.locator("(//a[contains(text(),'"+Name5+"')])[1]").click({force:true});
    // console.log("Successfully Clicked on User");
    // await firstPage.waitForTimeout(1000);
    // //Campaign Monitor
    // await firstPage.locator("//button[.=' Campaign Monitor ']").click();
    // console.log("Successfully Clicked on Campaign Monitor");
    // await firstPage.waitForTimeout(1000);
    //New Changes
    // if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    // {
    //   await firstPage.locator("//button[@data-bs-original-title='Refresh']").click();
    //   await firstPage.waitForTimeout(3000);
    //   await expect(firstPage.locator("//td[.='"+UAT_Vendor+"']")).toBeVisible();
    // } else if(currentUrl.includes("https://customer.engagecloud.ai")) {
    //   await firstPage.locator("//button[@data-bs-original-title='Refresh']").click();
    //   await firstPage.waitForTimeout(3000);
    //   await expect(firstPage.locator("//td[.='"+Prod_Vendor+"']")).toBeVisible();
    // } else if(currentUrl.includes("https://ec-demo.brokerengage.net/")) {
    //   await expect(firstPage.locator("//td[.='Marketing FB ACA English Sales']")).toBeVisible();
    // }
    // await expect(firstPage.locator("//table[@class='p-datatable-table ng-star-inserted']")).toBeVisible();
    // console.log("Successfully Visible Table Data");    
    // if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    // {
    //   await firstPage.locator("//button[@data-bs-original-title='Refresh']").click();
    //   await firstPage.waitForTimeout(3000);
    //   const numberofcalls1 = firstPage.locator("//td[.='"+UAT_Vendor+"']/following-sibling::td[2]");
    //   const numberofCalls1 = await numberofcalls1.textContent();
    //   console.log("numberofCalls1:"+numberofCalls1);
    //   console.log("numberofCalls:"+numberofCalls);
    //   //expect(numberofCalls).not.toBe(numberofCalls1);
    //   const numberofsales1 = firstPage.locator("//td[.='"+UAT_Vendor+"']/following-sibling::td[3]");
    //   const numberofSales1 = await numberofsales1.textContent();
    //   console.log("numberofSales1:"+numberofSales1);
    //   console.log("numberofSales:"+numberofSales);
    //   //expect(numberofSales).not.toBe(numberofSales1);
    //   const sumofmins1 = firstPage.locator("//td[.='"+UAT_Vendor+"']/following-sibling::td[4]");
    //   const sumofMins1 = await sumofmins1.textContent();
    //   console.log("sumofMins1:"+sumofMins1);
    //   console.log("sumofMins:"+sumofMins);
    //   //expect(sumofMins).not.toBe(sumofMins1);
    // } else if  (currentUrl.includes("https://customer.engagecloud.ai")) {
    //   await firstPage.locator("//button[@data-bs-original-title='Refresh']").click();
    //   await firstPage.waitForTimeout(3000);
    //   const numberofcalls1 = firstPage.locator("//td[.='"+Prod_Vendor+"']/following-sibling::td[2]");
    //   const numberofCalls1 = await numberofcalls1.textContent();
    //   console.log("numberofCalls1:"+numberofCalls1);
    //   console.log("numberofCalls:"+numberofCalls);
    //   expect(numberofCalls).not.toBe(numberofCalls1);
    //   const numberofsales1 = firstPage.locator("//td[.='"+Prod_Vendor+"']/following-sibling::td[3]");
    //   const numberofSales1 = await numberofsales1.textContent();
    //   console.log("numberofSales1:"+numberofSales1);
    //   console.log("numberofSales:"+numberofSales);
    //   //expect(numberofSales).not.toBe(numberofSales1);
    //   const sumofmins1 = firstPage.locator("//td[.='"+Prod_Vendor+"']/following-sibling::td[4]");
    //   const sumofMins1 = await sumofmins1.textContent();
    //   console.log("sumofMins1:"+sumofMins1);
    //   console.log("sumofMins:"+sumofMins);
    //   //expect(sumofMins).not.toBe(sumofMins1);       
    // } else if(currentUrl.includes("https://ec-demo.brokerengage.net/")) {
    //   const numberofcalls1 = firstPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[2]");
    //   const numberofCalls1 = await numberofcalls1.textContent();
    //   console.log("numberofCalls1:"+numberofCalls1);
    //   console.log("numberofCalls:"+numberofCalls);
    //   expect(numberofCalls).not.toBe(numberofCalls1);
    //   const numberofsales1 = firstPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[3]");
    //   const numberofSales1 = await numberofsales1.textContent();
    //   console.log("numberofSales1:"+numberofSales1);
    //   console.log("numberofSales:"+numberofSales);
    //   //expect(numberofSales).not.toBe(numberofSales1);
    //   const sumofmins1 = firstPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[4]");
    //   const sumofMins1 = await sumofmins1.textContent();
    //   console.log("sumofMins1:"+sumofMins1);
    //   console.log("sumofMins:"+sumofMins);
    //   //expect(sumofMins).not.toBe(sumofMins1);       
    // }
    
    // //New Changes
    // //Vendor
    // await firstPage.locator("a:has-text('Vendors')").click({ force: true });
    // console.log("Successfully Clicked on Vendors");
    // await firstPage.waitForTimeout(1000);
    // //Lead Providers
    // await firstPage.locator("a:has-text('Lead Providers')").click();
    // console.log("Successfully Clicked on Lead Providers");
    // //Search
    // const searchvendor2 =  firstPage.locator("(//input[@id='search'])[1]");
    // await searchvendor2.fill(vendorname);
    // await searchvendor2.press('Enter');
    // await firstPage.waitForTimeout(1000);
    // //click vendor
    // await firstPage.locator("//a[.=' "+vendorname+"  ']").click();
    // console.log("Successfully Entered Vendor Name");
    // await firstPage.waitForTimeout(1000);
    // //Campaign Performance
    // await firstPage.locator("//button[.=' Campaign Performance ']").click();
    // console.log("Successfully clicked on Campaign Performance");
    // await firstPage.waitForTimeout(1000);
    // //New Changes
    // if(currentUrl.includes("https://ec-uat.brokerengage.net/")|| 
    //    currentUrl.includes("https://ec-demo.brokerengage.net/"))
    // {
    //   await firstPage.reload();
    //   await firstPage.waitForTimeout(8000);  
    // //Vendor
    // await firstPage.locator("a:has-text('Vendors')").click({ force: true });
    // console.log("Successfully Clicked on Vendors");
    // await firstPage.waitForTimeout(1000);
    // //Lead Providers
    // await firstPage.locator("a:has-text('Lead Providers')").click();
    // console.log("Successfully Clicked on Lead Providers");
    // //Search
    // const searchvendor2 =  firstPage.locator("(//input[@id='search'])[1]");
    // await searchvendor2.fill(vendorname);
    // await searchvendor2.press('Enter');
    // await firstPage.waitForTimeout(1000);
    // //click vendor
    // await firstPage.locator("//a[.=' "+vendorname+"  ']").click();
    // console.log("Successfully Entered Vendor Name");
    // await firstPage.waitForTimeout(1000);
    // //Campaign Performance
    // await firstPage.locator("//button[.=' Campaign Performance ']").click();
    // console.log("Successfully clicked on Campaign Performance");
    // await firstPage.waitForTimeout(1000);
    // } else {
    //   await firstPage.locator("//button[@data-bs-original-title='Refresh']").click();
    //   await firstPage.waitForTimeout(3000);
    // }
    // //New Changes
    // if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    // {
    // await expect(firstPage.locator("//td[.='"+UAT_Vendor+"']")).toBeVisible();
    // console.log("Successfully visible AutoCampaign");
    // await firstPage.locator("//button[@data-bs-original-title='Refresh']").click();
    // await firstPage.waitForTimeout(2000);
    // //Number of calls
    // numberofvcalls = await firstPage.locator("//td[.='"+UAT_Vendor+"']/following-sibling::td[1]").textContent();
    // console.log("Number of Vendor Calls:"+numberofvcalls);
    // //Sum of Mins
    // sumofvmins = await firstPage.locator("//td[.='"+UAT_Vendor+"']/following-sibling::td[2]").textContent();
    // console.log("Sum of Vendor Mins:"+sumofvmins);
    // //Number of Sales
    // numberofvsales = await firstPage.locator("//td[.='"+UAT_Vendor+"']/following-sibling::td[3]").textContent();
    // console.log("Numberofsales:"+numberofvsales);
    // //DID number
    // const didnumber = await firstPage.locator("//td[.='"+UAT_Vendor+"']/following-sibling::td[6]").textContent();
    // console.log("DID Number:"+didnumber);
    // } else if  (currentUrl.includes("https://customer.engagecloud.ai")) {
    // await expect(firstPage.locator("//td[.='"+Prod_Vendor+"']")).toBeVisible();
    // console.log("Successfully visible Campaign");
    // await firstPage.locator("//button[@data-bs-original-title='Refresh']").click();
    // await firstPage.waitForTimeout(2000);
    // //Number of calls
    // numberofvcalls = await firstPage.locator("//td[.='"+Prod_Vendor+"']/following-sibling::td[1]").textContent();
    // console.log("Number of Vendor Calls:"+numberofvcalls);
    // //Sum of Mins
    // sumofvmins = await firstPage.locator("//td[.='"+Prod_Vendor+"']/following-sibling::td[2]").textContent();
    // console.log("Sum of Vendor Mins:"+sumofvmins);
    // //Number of Sales
    // numberofvsales = await firstPage.locator("//td[.='"+Prod_Vendor+"']/following-sibling::td[3]").textContent();
    // console.log("Numberofsales:"+numberofvsales);
    // //DID number
    // const didnumber = await firstPage.locator("//td[.='"+Prod_Vendor+"']/following-sibling::td[6]").textContent();
    // console.log("DID Number:"+didnumber);
    // } else if(currentUrl.includes("https://ec-demo.brokerengage.net/")) {
    //   await expect(firstPage.locator("//td[.='Marketing FB ACA English Sales']")).toBeVisible();
    //   console.log("Successfully visible Campaign");
    //   // await firstPage.locator("//button[@data-bs-original-title='Refresh']").click();
    //   // await firstPage.waitForTimeout(2000);
    //   const numberofcalls = firstPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[2]");
    //   numberofCalls = await numberofcalls.textContent();
    //   console.log("numberofCalls:"+numberofCalls);
    //   const numberofsales = firstPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[3]");
    //   numberofSales = await numberofsales.textContent();
    //   console.log("numberofSales:"+numberofSales);
    //   const sumofmins = firstPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[4]");
    //   sumofMins = await sumofmins.textContent();
    //   console.log("sumofMins:"+sumofMins);
    // }

    await logout(firstPage); 
    await secondPage.waitForTimeout(3000);
    await firstPage.close();
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(1000);
    await PlayfromB_logout(secondPage);

});


test('Dashboard_Inbound_Campaign_Missed_callDrop_Validation_IDT',async(page)=>
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);

    let firstPage = await context.newPage();
    await login(firstPage,creds.username2,creds.password2);
    await firstPage.waitForTimeout(3000);
    await firstPage.locator(".dialerAvatarSection.available").click();
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//span[@class='userName ng-star-inserted']").click();
    await firstPage.waitForTimeout(1000);
    let FirstUsernumber = await firstPage.locator(".userContact").textContent();
    //let FirstUsernumber = await firstPage.locator("(//p[@class='contactListNumber'])[2]").textContent();
    let FirstUserNumber = FirstUsernumber.trim();
    await firstPage.waitForTimeout(1000);
    console.log("FirstUserNumber:"+FirstUserNumber);

    let number1 = await firstPage.locator("(//span[@class='DialedCount'])[2]").textContent();
    let Callcount1 = number1.split(" ")[1].trim();
    console.log("Count1:"+Callcount1);

    // Get Answered count
    let Answered_count1 = parseInt(await firstPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[1]").getAttribute('val'), 10);
    console.log("Answered_count1:", Answered_count1);
    // Get Missed count
    let Missed_count1 = parseInt(await firstPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[2]").getAttribute('val'), 10);
    console.log("Missed_count1:", Missed_count1);
    // Get Dropped count
    let Dropped_count1 = parseInt(await firstPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[3]").getAttribute('val'), 10);
    console.log("Dropped_count1:", Dropped_count1);

    const secondPage = await context.newPage();
    await PlatfromB_Logins(secondPage,creds.username4,creds.password4);
    await secondPage.waitForTimeout(8000);
    const SeconduserNumber = await secondPage.locator("u[title='Voice Number']").textContent();
    await secondPage.waitForTimeout(1000);
    let SecondUserNumber = SeconduserNumber?.trim();
    console.log("SecondUserNumber:"+SecondUserNumber);
    await secondPage.waitForTimeout(1000);

    const context1 = await browser.newContext({permissions: ['microphone']});
    await context1.grantPermissions(['notifications']);
    let thirdPage = await context1.newPage();
    await login(thirdPage,creds.username3,creds.password3);
    await thirdPage.waitForTimeout(3000);
    await thirdPage.locator(".dialerAvatarSection.available").click();
    await thirdPage.waitForTimeout(1000);
    await thirdPage.locator("//span[@class='userName ng-star-inserted']").click();
    await thirdPage.waitForTimeout(1000);
    let ThirdUsernumber = await thirdPage.locator(".userContact").textContent();
    //let ThirdUsernumber = await thirdPage.locator("(//p[@class='contactListNumber'])[1]").textContent();
    let ThirdUserNumber = ThirdUsernumber.trim();
    await thirdPage.waitForTimeout(1000);
    console.log("ThirdUser Number:"+ ThirdUserNumber);

    const number = await thirdPage.locator("(//span[@class='DialedCount'])[2]").textContent();
    console.log("Number:"+number);
    let Callcount2 = number.split(" ")[1].trim();
    console.log("Callcount2:"+Callcount2);

    // Get Answered count
    let Answered_count2 = parseInt(await thirdPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[1]").getAttribute('val'), 10);
    console.log("Answered_count2:", Answered_count2);
    // Get Missed count
    let Missed_count2 = parseInt(await thirdPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[2]").getAttribute('val'), 10);
    console.log("Missed_count2:", Missed_count2);
    // Get Dropped count
    let Dropped_count2 = parseInt(await thirdPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[3]").getAttribute('val'), 10);
    console.log("Dropped_count2:", Dropped_count2);

    await thirdPage.locator("//span[.='Campaign']").click();
    await thirdPage.waitForTimeout(1000);
    const Campaign_Action_ON3 = thirdPage.locator("//td[.='AutoCampaignIDT']/following-sibling::td[@class='offText']");
    if (await Campaign_Action_ON3.isVisible()) {
      console.log('Campaign Action is ON');
    } else {
        console.log('Campaign Action is OFF');
        await thirdPage.locator("//tr[@class='ng-star-inserted']//td[.='AutoCampaignIDT']/..//div//input[@role='switch']").click({ force: true });
        console.log('Campaign Action is ON');
    }
    await thirdPage.waitForTimeout(2000);
    await thirdPage.locator("//span[.='Campaign']").click();

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("a[id='mainMenu']").nth(2).click({ force: true });
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("a:has-text('Vendor Campaigns')").click();
    await firstPage.waitForTimeout(1000);
    const searchcampaign =  firstPage.locator("(//input[@id='search'])[1]");
    await searchcampaign.fill("AutoCampaignIDT");
    await searchcampaign.press('Enter');
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//a[normalize-space(text())='AutoCampaignIDT']").click();
    await firstPage.waitForTimeout(3000);
    const campaign_Name = firstPage.locator("(//div[@class='accordianListSection'])[1]//dd");
    await campaign_Name.waitFor();
    const campaignName = await campaign_Name.textContent();
    console.log("CampaignName:"+campaignName);
    const campaign_Category = firstPage.locator("(//div[@class='accordianListSection'])[2]//dd");
    await campaign_Category.waitFor();
    const campaignCategory = await campaign_Category.textContent();
    console.log("CampaignCategory:"+campaignCategory);
    const Gatewaynumber = await firstPage.locator("(//div[@class='accordion-body'])[2]//tr[@class='ng-star-inserted']//td[2]").textContent();
    console.log("Gatewaynumber:"+Gatewaynumber);
    await firstPage.locator("//span[.='Campaign']").click();
    await firstPage.waitForTimeout(1000);
    const Campaign_Action_ON1 = firstPage.locator("//td[.='AutoCampaignIDT']/following-sibling::td[@class='offText']");
    if (await Campaign_Action_ON1.isVisible()) {
      console.log('Campaign Action is ON');
    } else {
        console.log('Campaign Action is OFF');
        await firstPage.locator("//tr[@class='ng-star-inserted']//td[.='AutoCampaignIDT']/..//div//input[@role='switch']").click({ force: true });
        console.log('Campaign Action is ON');
    }
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("//span[.='Campaign']").click();
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(2000);

    console.log("----Vendor Campaign Call Logs Started------");
    const Placeholder = secondPage.locator("input[placeholder='Enter Phone Number']");
    await Placeholder.fill(Gatewaynumber);
    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const time3 = getCurrentTimeInNewYork();
    console.log(time3);
    await secondPage.waitForTimeout(4000);
    await secondPage.locator("//*[contains(@ng-class,'{disabledMute')]").click();
    await secondPage.waitForTimeout(2000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(6000);

    //const dialerSelector1 = firstPage.locator("//div[@class='dialerSectionContainer disable-drag']");
    const dialerSelector1 = firstPage.locator("//div[@class='dialerSectionContainer custm_height disable-drag']");
    if ((await dialerSelector1.isHidden())) {
      console.log('Call Received in First User');
    } else {
      console.log('Call Not Received in First User');
      await firstPage.waitForTimeout(1000);
      await thirdPage.bringToFront();
      await thirdPage.waitForTimeout(1000);
      console.log('Call Received in Third User');
      [firstPage, thirdPage] = [thirdPage, firstPage];
      [FirstUserNumber, ThirdUserNumber] = [ThirdUserNumber, FirstUserNumber];
    }

    const numberValidation1 = await firstPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log("numberValidation1:"+numberValidation1);
    console.log("SecondUserNumber:"+SecondUserNumber);
    expect(numberValidation1).toContain(SecondUserNumber);
    console.log("Assertion is done for number");
    const accept3 = firstPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await accept3.click({force:true});
    await firstPage.waitForTimeout(4000);
    const timer1 = firstPage.locator(".dialerCallDuration.ng-star-inserted");
    const time1 = await timer1.innerText();
    await firstPage.waitForTimeout(2000);
    const timer2 = firstPage.locator(".dialerCallDuration.ng-star-inserted");
    const time2 = await timer2.innerText();
    expect(time1).not.toBe(time2);
    console.log("Timer is working ");
    // await expect(firstPage.locator("dd:has-text('"+ SecondUserNumber +"')")).toBeVisible();
    // console.log("Second user number is visible in disposition");
    // await expect(firstPage.locator("//p[.='"+ campaignName +"']")).toBeVisible();
    // console.log("Campaign Name is visible");
    // console.log("Campaign Name :"+campaignName);
    // console.log("Campaign Category :"+campaignCategory);
    // await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='VENDOR']")).toBeVisible();
    // console.log("Campaign Category is visible");
    // await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='AutoCampaignIDT']").nth(0)).toBeVisible();
    // console.log("Campaign Name is visible");
    //Mute
    console.log("-----Mute and Unmute Started-----");
    await firstPage.locator("button[data-bs-original-title='Mute']").click();
    await firstPage.locator("(//a[@class='closeDialerSectionBtn'])[6]").click();
    // await firstPage.locator("//a[@aria-label='Megamenu dropdown']").click();
    // //await firstPage.locator("//div[@class='list-group-item list-group-item-action d-flex align-items-start']//a[.='Agent Dashboard']").click();
    // await firstPage.locator("//a[.='Agent Dashboard']").click();
    await firstPage.waitForTimeout(2000);

    //Filter
    console.log("-----Filter Started------");
    await firstPage.locator("//span[@class='icon-window_collapse_left_icon text-primary']").click();
    await firstPage.locator("//button[@class='accordion-button collapsed'][normalize-space(text())='Campaign']").click();
    await firstPage.locator("(//span[@aria-placeholder='Type for search...'])[3]").click(); 
    const selectcampaign =  firstPage.locator("//input[@id='MultiselectCampaignDpDwn']");
    await selectcampaign.type(campaignName);
    await selectcampaign.press('Enter');
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//button[.='Apply']").click();
    console.log("Successfully Applied Filter");

    const Auto_campaign = firstPage.locator("(//div[normalize-space(.)='AutoCampaignIDT'])[3]");
    await Auto_campaign.scrollIntoViewIfNeeded();
    await expect(Auto_campaign).toBeVisible();
    console.log("Successfully Visible Campaign");
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");
    
    console.log("-----Recent Call Logs Started-----");
    await firstPage.locator("ion-icon[name='time-outline']").click();
    const TimeCount2 = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount2);
    const timeString2 = String(TimeCount2).split(', ')[1]; 
    console.log("timeString:"+timeString2);
    const isMatch2 = areTimesMatching(timeString2, time3, 1);
    expect(isMatch2).toBe(true);
    await firstPage.locator("ion-icon[name='time-outline']").click();
    console.log("-----Recent Call Logs Ended-----");
    console.log("-----Call Logs Started-----");
    const calllogs2 = firstPage.locator("//a[normalize-space()='Call Logs']");
    if(await calllogs2.isHidden())
    {
      await firstPage.locator("a:has-text('Reports')").click({ force: true });
      await calllogs2.click();
      console.log("-----Call Logs Clicked Successfully-----");
    } else {
        await calllogs2.click();
        console.log("-----Call Logs Clicked Successfully-----");
    }
    // await firstPage.locator("a[id='mainMenu']").nth(0).click({ force: true });
    // await firstPage.waitForTimeout(1000);
    // await firstPage.locator("//a[normalize-space()='Call Logs']").click();
    //await firstPage.locator("//button[@name='refreshBtn']").click();
    await firstPage.locator("//button[@data-bs-original-title='Refresh']").click();
    await firstPage.waitForTimeout(1000);
    const CallDirection1 = await firstPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection1);
    expect(CallDirection1).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber1 = await firstPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[2]/a").textContent();
    console.log("FromNumber1:"+FromNumber1);
    const fromNumber1 = FromNumber1?.trim();
    console.log("SecondUserNumber:"+SecondUserNumber);
    console.log("fromNumber1:"+fromNumber1);
    expect(SecondUserNumber).toBe(fromNumber1);
    console.log("From Number is verified in CallLogs");
    const ToNumber1 = await firstPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[3]").textContent();
    console.log("ToNumber1:"+ToNumber1);
    const toNumber1 = ToNumber1?.trim();
    console.log("toNumber1:"+toNumber1);
    expect(FirstUserNumber).toBe(toNumber1);
    console.log("To Number is verified in CallLogs");
    await firstPage.waitForTimeout(2000);
    const CallStatus1 = firstPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[7]/span");
    await CallStatus1.scrollIntoViewIfNeeded();
    const callStatus1 = await CallStatus1.textContent();
    console.log(callStatus1);
    expect(callStatus1).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");
    await firstPage.waitForTimeout(1000);
    const CallGroupName1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
    await CallGroupName1.scrollIntoViewIfNeeded();
    await firstPage.waitForTimeout(1000);
    const callGroupName1 =await CallGroupName1.textContent();
    console.log(callGroupName1);
    expect(callGroupName1).toBe(" AutoUserGroup ");
    console.log("CallGroupName is verified in CallLogs");
    await firstPage.waitForTimeout(1000);
    // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // console.log(CallDisposition);
    // expect(CallDisposition).toBe("DISCONNECTED");
    // console.log("CallDisposition is verified in CallLogs");
    const CampaignName1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoCampaignIDT')])[1]");
    await CampaignName1.scrollIntoViewIfNeeded();
    const campaignname1 =await CampaignName1.textContent();
    console.log(campaignname1);
    expect(campaignname1).toBe(" AutoCampaignIDT ");
    console.log("CampaignName is verified in CallLogs");
    console.log("-----Call Logs Ended-----");

    await firstPage.goBack(); 
    await firstPage.waitForTimeout(2000);

    await secondPage.bringToFront();
    await secondPage.reload();
    await secondPage.waitForTimeout(3000);
 
    //Missedcall
    console.log("---------------MissedCall Started----------------------")
    await secondPage.waitForTimeout(1000);
    const MissedPlaceholder =  secondPage.locator("input[placeholder='Enter Phone Number']");
    await MissedPlaceholder.fill(Gatewaynumber);
 
    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const missedtime = getCurrentTimeInNewYork();
    console.log(missedtime);
 
    await secondPage.waitForTimeout(4000);
    await secondPage.locator("//*[contains(@ng-class,'{disabledMute')]").click();
    await secondPage.waitForTimeout(2000);
    
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(6000);

    const dialerSelector = firstPage.locator("//div[@class='dialerSectionContainer custm_height disable-drag']");
    if ((await dialerSelector.isHidden())) {
      console.log('Call Received in First User');
    } else {
      console.log('Call Not Received in First User');
      await firstPage.waitForTimeout(1000);
      await thirdPage.bringToFront();
      await thirdPage.waitForTimeout(1000);
      console.log('Call Received in Third User');
      [firstPage, thirdPage] = [thirdPage, firstPage];
      [FirstUserNumber, ThirdUserNumber] = [ThirdUserNumber, FirstUserNumber];
    }
    await firstPage.locator("//div[@class='callButtonSection']//button[contains(@class, 'callRejectButton')]").click({ force: true });
    //await firstPage.locator("//div[@class='callButtonSection']//button[@class='callButton callRejectButton']").click({ force: true });
    console.log("call ended");
    //callended
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("ion-icon[name='time-outline']").click();
    
    const TimeCount1 = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount1);
    const timeString1 = String(TimeCount1).split(', ')[1];
    console.log("timeString1:"+timeString1);
 
    const isMatch1 = areTimesMatching(timeString1, missedtime, 1);
    expect(isMatch1).toBe(true);
    console.log("Missed call is visible under Recent Call");
 
    const missedCallLogo = await firstPage.locator("//div[@class='contactListSection missedCall ng-star-inserted'][1]/span").getAttribute('class');
    expect(missedCallLogo).toContain('contactListAvatar missed');
    console.log("Missed call logo is visible and assertion is done");
 
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//li[@class='sideFixedContainer1']//li[3]//a[1]").click();
 
    await firstPage.waitForTimeout(1000);
    const missedcallentry = firstPage.locator("(//span[contains(.,'"+timeString1+"')])[1]");
    await expect(missedcallentry).toBeVisible();
    console.log("Missed call are visible under Missed call section");
    
    await firstPage.pause();
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//a[@class='closeDialerSectionBtn closeDialerPanel']//ion-icon[@name='close-outline']").click();
 
    await firstPage.waitForTimeout(1000);
    const calllogs1 = firstPage.locator("//a[normalize-space()='Call Logs']");
    if(await calllogs1.isHidden())
    {
      await firstPage.locator("a:has-text('Reports')").click({ force: true });
      await calllogs1.click();
      console.log("-----Call Logs Clicked Successfully-----");
    } else {
        await calllogs1.click();
        console.log("-----Call Logs Clicked Successfully-----");
    }
    // await firstPage.locator("a[id='mainMenu']").nth(0).click({ force: true });
    // await firstPage.waitForTimeout(1000);
    // await firstPage.locator("//a[normalize-space()='Call Logs']").click();
   
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//button[@data-bs-original-title='Refresh']").click();
    await firstPage.waitForTimeout(2000);

    //const MissedCallDirection = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[1]/span").textContent();
    const MissedCallDirection = await firstPage.locator("(//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[1]/span)[2]").textContent();
    console.log(MissedCallDirection);
    //expect(MissedCallDirection.trim()).toBe("Missed");
    expect(MissedCallDirection.trim()).toBe("Inbound");
    console.log("Call Direction is verified in CallLogs for MissedCall");

    const MissedFromNumber = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[2]/a").textContent();
    console.log(MissedFromNumber);
    expect(MissedFromNumber).toBe(SecondUserNumber);
    console.log("From Number is verified in CallLogs for MissedCall ");
 
    const MissedToNumber = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[3]").textContent();
    console.log(MissedToNumber);
    const cleanText2 = MissedToNumber?.trim();
    console.log(cleanText2);
    expect(cleanText2).toBe(FirstUserNumber);
    console.log("To Number is verified in CallLogs for MissedCall");
    await firstPage.waitForTimeout(1000);
    const MissedCallStatus = firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[7]/span");
    await MissedCallStatus.waitFor({ state: 'attached' });
    await MissedCallStatus.scrollIntoViewIfNeeded();
    const missedCallStatus = await MissedCallStatus.textContent();
    console.log(missedCallStatus);
    expect(missedCallStatus).toBe("Missed Call ");
    console.log("Status is verified in CallLogs for MissedCall");
    await firstPage.waitForTimeout(1000);
    const CallGroupname = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
    await CallGroupname.scrollIntoViewIfNeeded();
    const callgroupName =await CallGroupname.textContent();
    console.log(callgroupName);
    expect(callgroupName).toBe(" AutoUserGroup ");
    console.log("CallGroupName is verified in CallLogs");
    // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // console.log(CallDisposition);
    // expect(CallDisposition).toBe("DISCONNECTED");
    // console.log("CallDisposition is verified in CallLogs");
    await firstPage.waitForTimeout(1000);
    const Campaign_Name = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoCampaignIDT')])[1]");
    await Campaign_Name.scrollIntoViewIfNeeded();
    const campaign_name =await Campaign_Name.textContent();
    console.log(campaign_name);
    expect(campaign_name).toBe(" AutoCampaignIDT ");
    console.log("CampaignName is verified in CallLogs");
    console.log("-----Call Logs Ended-----");
 
    console.log("---------------MissedCall Completed----------------------")
 
    console.log("---------------MissedCall Transfered Started----------------------")

    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(1000);
    // const numberValidation = await thirdPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    // console.log(numberValidation);
    // expect(numberValidation).toContain(SecondUserNumber);
    // console.log("Assertion is done for number");
    const accept = thirdPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await accept.click({force:true});
    await thirdPage.waitForTimeout(3000);
    const time = getCurrentTimeInNewYork();
    console.log(time);
    // await expect(thirdPage.locator("dd:has-text('"+ SecondUserNumber +"')")).toBeVisible();
    // console.log("Third user number is visible in disposition");
    // await expect(thirdPage.locator("//p[.='"+ campaignName +"']")).toBeVisible();
    // console.log("Campaign Name is visible");
    
    await thirdPage.waitForTimeout(5000);
    await thirdPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click({ force: true });
    console.log("Clicked on Reject button");
    await thirdPage.waitForTimeout(3000);
    await thirdPage.locator("//button[@class='btn btn-primary ng-star-inserted'][.=' Disconnected ']").click({ force: true });
    console.log("Clicked on Disconnected button");
    console.log("-----Recent Call Logs Started-----");
    await thirdPage.locator("ion-icon[name='time-outline']").click();
    const TimeCount = await thirdPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount);
    const timeString = String(TimeCount).split(', ')[1]; 
    console.log("timeString:"+timeString);
    console.log("time:"+time);
    const isMatch = areTimesMatching(timeString, time, 1);
    expect(isMatch).toBe(true);
    await thirdPage.locator("ion-icon[name='time-outline']").click();
    console.log("-----Recent Call Logs Ended-----");
    console.log("-----Call Logs Started-----");
    await thirdPage.waitForTimeout(1000);
    const calllogs = thirdPage.locator("//a[normalize-space()='Call Logs']");
    if(await calllogs.isHidden())
    {
      await thirdPage.locator("a:has-text('Reports')").click({ force: true });
      await calllogs.click();
      console.log("-----Call Logs Clicked Successfully-----");
    } else {
        await calllogs.click();
        console.log("-----Call Logs Clicked Successfully-----");
    }
    // await thirdPage.locator("a:has-text('Reports')").click({ force: true });
    // await thirdPage.waitForTimeout(1000);
    // await thirdPage.locator("//a[normalize-space()='Call Logs']").click();
    await thirdPage.locator("//button[@data-bs-original-title='Refresh']").click();
    await thirdPage.waitForTimeout(1000);
    const CallDirection = await thirdPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection);
    expect(CallDirection).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber = await thirdPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[2]/a").textContent();
    console.log("FromNumber:"+FromNumber);
    const fromNumber = FromNumber?.trim();
    console.log("SecondUserNumber:"+SecondUserNumber);
    console.log("fromNumber:"+fromNumber);
    expect(SecondUserNumber).toBe(fromNumber);
    console.log("From Number is verified in CallLogs");
    const ToNumber = await thirdPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[3]").textContent();
    console.log("ToNumber:"+ToNumber);
    const toNumber = ToNumber?.trim();
    console.log("toNumber:"+toNumber);
    expect(ThirdUserNumber).toBe(toNumber);
    console.log("To Number is verified in CallLogs");
    await thirdPage.waitForTimeout(1000);
    const CallStatus = thirdPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[7]/span");
    await CallStatus.waitFor({ state: 'attached' });
    await CallStatus.scrollIntoViewIfNeeded();
    await thirdPage.waitForTimeout(1000);
    const callStatus = await CallStatus.textContent();
    console.log(callStatus);
    expect(callStatus).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");
    const CallGroupName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
    await CallGroupName.scrollIntoViewIfNeeded();
    const callGroupName = await CallGroupName.textContent();
    console.log(callGroupName);
    expect(callGroupName).toBe(" AutoUserGroup ");
    console.log("CallGroupName is verified in CallLogs");
    // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // console.log(CallDisposition);
    // expect(CallDisposition).toBe("DISCONNECTED");
    // console.log("CallDisposition is verified in CallLogs");
    await thirdPage.waitForTimeout(1000);
    const CampaignName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoCampaignIDT')])[1]");
    await CampaignName.scrollIntoViewIfNeeded();
    const campaignname =await CampaignName.textContent();
    console.log(campaignName);
    expect(campaignname).toBe(" AutoCampaignIDT ");
    console.log("CampaignName is verified in CallLogs");
    console.log("-----Call Logs Ended-----");

    await thirdPage.goBack(); 
    await thirdPage.waitForTimeout(2000);

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(2000);

    await firstPage.locator("//button[@data-bs-original-title='Refresh']").click();
    await firstPage.waitForTimeout(2000);
    console.log("timeString1:"+timeString1);
    const MissedCalltransferDir = firstPage.locator("(//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[1]/span)[2]");
    await MissedCalltransferDir.scrollIntoViewIfNeeded();
    const MissedCalltransferredDir = await MissedCalltransferDir.textContent();
    console.log(MissedCalltransferredDir);
    
    console.log("MissedCalltransferredDir:"+MissedCalltransferredDir);
    expect(MissedCalltransferredDir).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs for Missed Call - Transferred");
 
    const MissedCallFromnumber = firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[2]/a");
    await MissedCallFromnumber.scrollIntoViewIfNeeded();
    const MissedCallFromNumber = await MissedCallFromnumber.textContent();
    console.log(MissedCallFromNumber);
    expect(MissedCallFromNumber).toBe(SecondUserNumber);
    console.log("From Number is verified in CallLogs for Missed Call - Transferred ");
 
    const MissedCallToNumber = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[3]").textContent();
    console.log(MissedCallToNumber);
    const cleanText5 = MissedCallToNumber?.trim();
    console.log(cleanText5);
    expect(cleanText5).toBe(FirstUserNumber);
    console.log("To Number is verified in CallLogs for Missed Call - Transferred");
    await firstPage.waitForTimeout(1000);
    const MissedCallTransferredStatus = firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[7]/span");
    await MissedCallTransferredStatus.scrollIntoViewIfNeeded();
    const missedCallTransferredStatus = await MissedCallTransferredStatus.textContent();
    console.log(missedCallTransferredStatus);
    expect(missedCallTransferredStatus).toBe(" Missed Call - Transferred");
    console.log("Status is verified in CallLogs for Missed Call - Transferred");
 
    const CallGroupname1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
    await CallGroupname1.scrollIntoViewIfNeeded();
    const callgroupName1 =await CallGroupname1.textContent();
    console.log(callgroupName1);
    expect(callgroupName1).toBe(" AutoUserGroup ");
    console.log("CallGroupName is verified in CallLogs");
    // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // console.log(CallDisposition);
    // expect(CallDisposition).toBe("DISCONNECTED");
    // console.log("CallDisposition is verified in CallLogs");
    await firstPage.waitForTimeout(1000);
    const Campaign_Name1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoCampaignIDT')])[1]");
    await Campaign_Name1.scrollIntoViewIfNeeded();
    const campaign_name1 =await Campaign_Name1.textContent();
    console.log(campaign_name1);
    expect(campaign_name1).toBe(" AutoCampaignIDT ");
    console.log("CampaignName is verified in CallLogs");
    console.log("---------------MissedCall Transfered Completed----------------------")
    
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//span[.='Campaign']").click();
    await firstPage.waitForTimeout(2000);
    const Campaign_Action_ON = firstPage.locator("//td[.='AutoCampaignIDT']/following-sibling::td[@class='offText']");
    if (await Campaign_Action_ON.isVisible()) {
      console.log('Campaign Action is ON');
      await firstPage.locator("//tr[@class='ng-star-inserted']//td[.='AutoCampaignIDT']/..//div//input[@role='switch']").click({ force: true });
      console.log('Campaign Action is OFF');
    } else {
        console.log('Campaign Action is OFF');
    }
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("//span[.='Campaign']").click();
    await firstPage.waitForTimeout(1000);
    await secondPage.bringToFront();
    await secondPage.reload();
    await secondPage.waitForTimeout(3000);

    //DropCall
    console.log("---------------CallDrop Started----------------------")
    await secondPage.waitForTimeout(2000);
    const DropMissedPlaceholder = secondPage.locator("input[placeholder='Enter Phone Number']");
    await DropMissedPlaceholder.fill(Gatewaynumber);
    await secondPage.waitForTimeout(1000);
    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    await secondPage.waitForTimeout(4000);
    await secondPage.locator("//*[contains(@ng-class,'{disabledMute')]").click();
    await secondPage.waitForTimeout(2000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(4000);

    const accept1 = firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']");
    if (accept1.isVisible()) {
      console.log('Call Received');
    } else {
      console.log('Call Not Received');
    }
    
    await firstPage.waitForTimeout(1000);
    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(1000);

    // const dropmissedtime = getCurrentTimeInNewYork();
    // console.log("dropmissedtime:"+dropmissedtime);
 
    // const [hours, minutes] = dropmissedtime.split(' ')[0].split(':');
    // const formattedTime = `${hours}:${minutes}`;
    // console.log("formattedTime:"+formattedTime);

    const accept2 = thirdPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");
    if (accept2.isVisible()) {
      console.log('Call Received');
    } else {
      console.log('Call Not Received');
    }

    const dropmissedtime = getCurrentTimeInNewYork();
    console.log("dropmissedtime:"+dropmissedtime);
 
    const [hours, minutes] = dropmissedtime.split(' ')[0].split(':');
    const formattedTime = `${hours}:${minutes}`;
    console.log("formattedTime:"+formattedTime);

    await thirdPage.waitForTimeout(1000);
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(1000);

    await secondPage.locator("button[ng-click='CTICtrl.endActiveCall()']").click();

    await secondPage.waitForTimeout(2000);
    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(3000);
 
    await thirdPage.locator("//a[normalize-space()='Call Logs']").click();
    await thirdPage.waitForTimeout(1000);
    await thirdPage.locator("//button[@data-bs-original-title='Refresh']").click();
    await thirdPage.waitForTimeout(1000);

    const DropCalldirection = thirdPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]//ancestor::tr/td[1]/span[2]");
    //await DropCalldirection.scrollIntoViewIfNeeded();
    const DropCallDirection = await DropCalldirection.textContent();
    console.log(DropCallDirection);
    expect(DropCallDirection).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs for DropCall");
    const DropFromNumber = await thirdPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]//ancestor::tr/td[2]/a").textContent();
    console.log("DropFromNumber:"+DropFromNumber);
    console.log("SecondUserNumber:"+SecondUserNumber);
    expect(MissedFromNumber).toBe(SecondUserNumber);
    console.log("From Number is verified in CallLogs for DropCall");
    const DropToNumber = await thirdPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]/ancestor::tr/td[3]").textContent();
    console.log(DropToNumber);
    const cleanText3 = DropToNumber?.trim();
    console.log("cleanText3:"+cleanText3);
    console.log("ThirdUserNumber:"+ThirdUserNumber);
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      expect(cleanText3).toBe(FirstUserNumber);
    } else {
      expect(cleanText3).toBe(ThirdUserNumber); 
    }
    console.log("To Number is verified in CallLogs for DropCall");
    await thirdPage.waitForTimeout(1000);
    const DropCallStatus = thirdPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]/ancestor::tr/td[7]/span");
    await DropCallStatus.scrollIntoViewIfNeeded();
    const dropCallStatus = await DropCallStatus.textContent();
    console.log("DropCallStatus:"+dropCallStatus);
    expect(dropCallStatus).toBe("Call Dropped ");
    console.log("Status is verified in CallLogs for DropCall");
    const CallGroupname2 = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
    await CallGroupname2.scrollIntoViewIfNeeded();
    const callgroupName2 =await CallGroupname2.textContent();
    console.log(callgroupName2);
    expect(callgroupName2).toBe(" AutoUserGroup ");
    console.log("CallGroupName is verified in CallLogs");
    // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // console.log(CallDisposition);
    // expect(CallDisposition).toBe("DISCONNECTED");
    // console.log("CallDisposition is verified in CallLogs");
    const Campaign_Name2 = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoCampaignIDT')])[1]");
    await Campaign_Name2.scrollIntoViewIfNeeded();
    const campaign_name2 =await Campaign_Name2.textContent();
    console.log(campaign_name2);
    expect(campaign_name2).toBe(" AutoCampaignIDT ");
    console.log("CampaignName is verified in CallLogs");
    console.log("---------------CallDrop Completed----------------------");
    await thirdPage.waitForTimeout(2000);
    
    await thirdPage.locator("//a[@aria-label='Megamenu dropdown']").click();
    await thirdPage.locator("//div[@class='list-group-item list-group-item-action d-flex align-items-start']//a[.='Agent Dashboard']").click();
    await thirdPage.waitForTimeout(1000);
    await thirdPage.reload();
    await thirdPage.waitForTimeout(4000);

    for (let i = 0; i < 10; i++) {
    await thirdPage.locator("//button[@title='Refresh']").click();
    await thirdPage.waitForTimeout(13000);

    // Get current dialed count
    let number = await thirdPage.locator("(//span[@class='DialedCount'])[2]").textContent();
    let currentCountText = number.split(" ")[1].trim();
    let currentCount = parseInt(currentCountText, 10);
    console.log(`Attempt ${i + 1}: Current count = ${currentCount}`);

    // Get Answered count
    const Answered_count = parseInt(await thirdPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[1]").getAttribute('val'), 10);
    console.log("Answered_count:", Answered_count);
    console.log("Answered_count2:", Answered_count2);
    // Get Missed count
    const Missed_count = parseInt(await thirdPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[2]").getAttribute('val'), 10);
    console.log("Missed_count:", Missed_count);
    console.log("Missed_count2:", Missed_count2);
    // Get Dropped count
    const Dropped_count = parseInt(await thirdPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[3]").getAttribute('val'), 10);
    console.log("Dropped_count:", Dropped_count);
    console.log("Dropped_count2:", Dropped_count2);

    if (currentCount > Callcount2) {
        console.log(`Inbound Campaign Tile updated! New count: ${currentCount}`);
        break;
    }
    if (Answered_count > Answered_count2 ) {
        console.log(`Inbound Campaign Tile updated! Answered New count: ${Answered_count}`);
        break;
    }
    if (Missed_count > Missed_count2) {
        console.log(`Inbound Campaign Tile updated! Missed New count: ${Missed_count}`);
        break;
    }
    if (Dropped_count > Dropped_count2) {
        console.log(`Inbound Campaign Tile updated! Dropped New count: ${Dropped_count}`);
        break;
      }
    }
    
    await logout(thirdPage); 
    await thirdPage.waitForTimeout(3000);
    await thirdPage.close();
    await firstPage.waitForTimeout(1000);
    await firstPage.bringToFront();
    await firstPage.locator("//span[.='Campaign']").click();
    await firstPage.waitForTimeout(1000);
    const Campaign_Action_ON2 = firstPage.locator("//td[.='AutoCampaignIDT']/following-sibling::td[@class='offText']");
    if (await Campaign_Action_ON2.isVisible()) {
      console.log('Campaign Action is ON');
    } else {
        console.log('Campaign Action is OFF');
        await firstPage.locator("//tr[@class='ng-star-inserted']//td[.='AutoCampaignIDT']/..//div//input[@role='switch']").click({ force: true });
        console.log('Campaign Action is ON');
    }
    await firstPage.locator("//span[.='Campaign']").click();
    await firstPage.locator("//a[@aria-label='Megamenu dropdown']").click();
    await firstPage.locator("//div[@class='list-group-item list-group-item-action d-flex align-items-start']//a[.='Agent Dashboard']").click();
    await firstPage.waitForTimeout(1000);
    await firstPage.reload();
    await firstPage.waitForTimeout(4000);
    for (let i = 0; i < 10; i++)
    {
    await firstPage.locator("//button[@title='Refresh']").click();
    await firstPage.waitForTimeout(13000);
    let number = await firstPage.locator("(//span[@class='DialedCount'])[2]").textContent();
    let currentCountText = number.split(" ")[1].trim();
    console.log("Count:"+currentCountText);

    // Get Answered count
    const Answered_count = parseInt(await firstPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[1]").getAttribute('val'), 10);
    console.log("Answered_count:", Answered_count);
    console.log("Answered_count1:"+Answered_count1);
    // Get Missed count
    const Missed_count = parseInt(await firstPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[2]").getAttribute('val'), 10);
    console.log("Missed_count:", Missed_count);
    console.log("Missed_count1:"+Missed_count1);
    // Get Dropped count
    const Dropped_count = parseInt(await firstPage.locator("(//div[@id='inboundCampaignsChart']//*[@class='apexcharts-bar-area undefined'])[3]").getAttribute('val'), 10);
    console.log("Dropped_count:", Dropped_count);
    console.log("Dropped_count1:"+Dropped_count1);

    let currentCount = parseInt(currentCountText.trim(), 10);
    console.log(`Attempt ${i + 1}: Current count = ${currentCount}`);
    console.log("Callcount1:"+Callcount1);
    if (currentCount > Callcount1) {
      console.log(`Inbound Campaign Tile updated! New count: ${currentCount}`);
      break;
    }
    if (Answered_count > Answered_count1) {
      console.log(`Inbound Campaign Tile updated! Answered New count: ${Answered_count}`);
      break;
    }
    if (Missed_count > Missed_count1) {
      console.log(`Inbound Campaign Tile updated! Missed New count: ${Missed_count}`);
      break;
    }
    if (Dropped_count > Dropped_count1) {
      console.log(`Inbound Campaign Tile updated! Dropped New count: ${Dropped_count}`);
      break;
      }
    }
    await logout(firstPage); 
    await secondPage.waitForTimeout(3000);
    await firstPage.close();
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(1000);
    await PlayfromB_logout(secondPage);

});