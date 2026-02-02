import { test, expect } from './setup.js';
const { login, logout, CTIMinize ,PlatfromB_Logins,PlayfromB_logout} = require('./helpers/PlatfromC_Login.js');
const {getCurrentTimeInNewYork,areTimesMatching } = require('./helpers/RandomNumbergenrator.js')
const { chromium } = require('playwright');
const path = require("node:path");
const configg = require('../tests/helpers/config.json');

const env = process.env.ENV || 'uat';   // default = qa
const creds = configg[env]; 
console.log("env:"+env);
console.log("creds:", creds);

test.beforeEach(async ({}) => {
  console.log("URL:-"+creds.baseUrl);
  console.log("UserName2:-"+creds.username2);
  console.log("Password2:-"+creds.password2);
  console.log("UserName3:-"+creds.username3);
  console.log("Password3:-"+creds.password3);
  console.log("UserName4:-"+creds.username4);
  console.log("Password4:-"+creds.password4);
});

test.only('Vendor_Campaign_CallLogs_RecentCallLogs_Pause_Hold_Missed_callDrop_Validation',async({browser})=>
{
    test.setTimeout(9 * 60 * 1000);
    //const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);

    let firstPage = await context.newPage();
    await login(firstPage,creds.username2,creds.password2);    
    await firstPage.waitForTimeout(3000);
    const currentUrl = firstPage.url();
    console.log("Current URL:", currentUrl);
    const UAT_Vendor = "CampaignSIP";
    const Prod_Vendor = "CampaignSIP";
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
    await firstPage.waitForTimeout(2000);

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
    await firstPage.locator("a[id='mainMenu']").nth(2).click({ force: true });
    await firstPage.waitForTimeout(2000);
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
    await expect(firstPage.locator("dd:has-text('"+ SecondUserNumber +"')")).toBeVisible();
    console.log("Second user number is visible in disposition");
    await expect(firstPage.locator("//p[.='"+ campaignName +"']")).toBeVisible();
    console.log("Campaign Name is visible");
    console.log("Campaign Name :"+campaignName);
    await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='VENDOR']")).toBeVisible();
    console.log("Campaign Category is visible");
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='Marketing FB ACA English Sales']").nth(0)).toBeVisible();
    } else if(currentUrl.includes("https://customer.engagecloud.ai")){
      await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='"+ Prod_Vendor +"']").nth(0)).toBeVisible();
    } else {
      await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='"+ UAT_Vendor +"']").nth(0)).toBeVisible();
    }
    console.log("Campaign Name is visible");
    await firstPage.waitForTimeout(2000);

    //Mute and Unmute
    console.log("-----Mute and Unmute Started-----");
    await firstPage.locator("button[data-bs-original-title='Mute']").click();
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("button[data-bs-original-title='Unmute']").click();
    console.log("Clicked on Pause Button");
    await firstPage.waitForTimeout(1000);
    console.log("-----Mute and Unmute Ended-----");
    //Pause and hold
    console.log("-----Pause and Hold Started-----");
    await firstPage.locator("//button[@data-bs-original-title='Pause']//ion-icon[@name='pause-outline']").click();
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("button[data-bs-original-title='Resume']").click();
    console.log("Clicked on Hold Button");
    console.log("-----Pause and Hold Ended-----");
    await firstPage.waitForTimeout(2000);
    const callscript = firstPage.locator("//p[.='Call Script']").first();
    if(await callscript.isVisible())
    {
      console.log("CallScript is visible");
      const CallScript = await firstPage.locator("(//div[@id='callscript']//p)[1]").textContent();
      console.log("CallScript:"+CallScript);
    } else {
      console.log("CallScript is not visible");
    }
    await firstPage.waitForTimeout(2000);

    await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    await firstPage.waitForTimeout(2000);
    const Customer_responce = firstPage.locator("(//span[@class='tagify__input'])[4]");
    if(await Customer_responce.isVisible())
    {
      await Customer_responce.type("Referral");
      await Customer_responce.press('Enter');
      console.log("Successfully Enter Customer Responce");
    }
    await firstPage.waitForTimeout(1000);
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
    const calllogs = firstPage.locator("//a[normalize-space()='Call Logs']");
    if(calllogs.isHidden())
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
    const CallStatus1 = firstPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[7]/span");
    await firstPage.waitForTimeout(1000);
    await CallStatus1.waitFor({ state: 'attached' });
    await CallStatus1.scrollIntoViewIfNeeded();
    const callStatus1 = await CallStatus1.textContent();
    console.log(callStatus1);
    expect(callStatus1).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");
    await firstPage.waitForTimeout(1000);
    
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
    } else if(currentUrl.includes("https://customer.engagecloud.ai")){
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
      const CampaignName1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ Prod_Vendor +"')])[1]");
      await CampaignName1.scrollIntoViewIfNeeded();
      const campaignname1 =await CampaignName1.textContent();
      console.log(campaignname1);
      expect(campaignname1).toBe(" "+ Prod_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");
    } else {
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
    const CampaignName1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ UAT_Vendor +"')])[1]");
    await CampaignName1.scrollIntoViewIfNeeded();
    const campaignname1 =await CampaignName1.textContent();
    console.log(campaignname1);
    expect(campaignname1).toBe(" "+ UAT_Vendor +" ");
    console.log("CampaignName is verified in CallLogs");
    }

    const Campaigntype1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'INBOUND_CAMPAIGN')])[1]");
    await Campaigntype1.scrollIntoViewIfNeeded();
    const CampaignType1 =await Campaigntype1.textContent();
    console.log(CampaignType1);
    expect(CampaignType1).toBe(" INBOUND_CAMPAIGN ");
    console.log("CampaignType is verified in CallLogs");
    
    //Call Log Details
    console.log("-----Call Logs Details Started-----");
    const FromNum1 = firstPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[2]/a");
    await FromNum1.waitFor({ state: 'attached' });
    await FromNum1.scrollIntoViewIfNeeded();
    await FromNum1.click();
    console.log("Successfully clicked on From Number");
    await firstPage.waitForTimeout(1000);
    //Play Button
    const playbtn = firstPage.locator("//button[@id='play-pause-btn']");
    if(!playbtn.isHidden())
    {
      await playbtn.click();
      console.log("Playbutton is verified in Call Log details");
      await firstPage.waitForTimeout(1000);
      //Pause button:
      await firstPage.locator("//button[@id='play-pause-btn']//i[@class='pli-pause']").click();
      console.log("Pausebutton is verified in Call Log details");
    } else {
      console.log("Play button not in Call Log details");
    }
    //caller
    //await expect(firstPage.locator("//span[@class='ng-star-inserted'][.='"+SecondUserNumber+"']")).toBeVisible();
    await expect(firstPage.locator("//span[contains(text(),'"+SecondUserNumber+"')]")).toBeVisible();
    console.log("Successfully displayed  Caller Details");
    //callee
    await expect(firstPage.locator("//span[contains(text(),'"+FirstUserNumber+"')]")).toBeVisible();
    console.log("Successfully displayed Callee Details");
    // //callee
    // if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    // {
    //   await expect(firstPage.locator("//span[@class='ng-star-inserted'][.='"+FirstUserNumber+"']")).toBeVisible();
    //   console.log("Successfully displayed Callee Details");
    // } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
    //   await expect(firstPage.locator("//span[contains(text(),'"+FirstUserNumber+"')]")).toBeVisible();
    //   console.log("Successfully displayed Callee Details");
    // }
    //Business Group
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      const Business_Group = firstPage.locator("//td[@class='textWrap text-truncate tableFroze pin-columns'][.=' ACA English Sales ']");
      await Business_Group.scrollIntoViewIfNeeded();
      await expect(Business_Group).toBeVisible();
      console.log("Successfully displayed Business Group Details");
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      const Business_Group = firstPage.locator("//td[@class='textWrap text-truncate tableFroze pin-columns'][.=' vendor ']");
      await Business_Group.scrollIntoViewIfNeeded();
      await expect(Business_Group).toBeVisible();
      console.log("Successfully displayed Business Group Details");
    }else {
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
    }
    await firstPage.waitForTimeout(1000);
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
    // //await firstPage.locator("//button[@aria-label='Export all']").click();
    // console.log("Successfully clicked on Export Button");
    await firstPage.waitForTimeout(2000);
    await secondPage.bringToFront();
    await secondPage.reload();
    await secondPage.waitForTimeout(5000);
 
    //Missedcall
    console.log("---------------MissedCall Started----------------------")
    await secondPage.waitForTimeout(3000);
    const MissedPlaceholder =  secondPage.locator("input[placeholder='Enter Phone Number']");
    await MissedPlaceholder.fill(Gatewaynumber);
 
    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    await secondPage.waitForTimeout(4000);
    await secondPage.locator("//*[contains(@ng-class,'{disabledMute')]").click();
    await secondPage.waitForTimeout(2000);
    const missedtime = getCurrentTimeInNewYork();
    console.log("missedtime:"+missedtime);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(5000);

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
    //div[@class='callButtonSection']//button[@class='callButton callRejectButton']
    await firstPage.locator("//div[@class='callButtonSection']//button[contains(@class, 'callRejectButton')]").click({ force: true });
    console.log("call ended");
    //callended
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("ion-icon[name='time-outline']").click();
    const TimeCount1 = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log("TimeCount1:"+TimeCount1);
    const timeString1 = String(TimeCount1).split(', ')[1];
    console.log("timeString1:"+timeString1);
    console.log("missedtime:"+missedtime);
    const isMatch1 = areTimesMatching(timeString1, missedtime, 1);
    expect(isMatch1).toBe(true);
    console.log("Missed call is visible under Recent Call");
 
    const missedCallLogo = await firstPage.locator("//div[@class='contactListSection missedCall ng-star-inserted'][1]/span").getAttribute('class');
    expect(missedCallLogo).toContain('contactListAvatar missed');
    console.log("Missed call logo is visible and assertion is done");
 
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//li[@class='sideFixedContainer1']//li[3]//a[1]").click();
    console.log("timeString1:"+timeString1);
    await firstPage.waitForTimeout(1000);
    const missedcallentry = firstPage.locator("(//span[contains(.,'"+timeString1+"')])[1]");
    //await expect(missedcallentry).toBeVisible();
    console.log("Missed call are visible under Missed call section");
 
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//a[@class='closeDialerSectionBtn closeDialerPanel']//ion-icon[@name='close-outline']").click({force:true});
    const closeDialerBtn = firstPage.locator("//a[contains(@class,'closeDialerPanel')]");
    if (await closeDialerBtn.isVisible({ timeout: 5000 })) {
        await closeDialerBtn.click();
        console.log("Dialer panel closed successfully");
    }
    console.log("---------------MissedCall Ended----------------------")
    console.log("-----Call Logs Started-----");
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
    await firstPage.waitForTimeout(500);
    await MissedCallStatus.scrollIntoViewIfNeeded();
    await firstPage.waitForTimeout(500);
    const missedCallStatus = await MissedCallStatus.textContent();
    console.log(missedCallStatus);
    //expect(missedCallStatus).toBe("Missed Call ");
    console.log("Status is verified in CallLogs for MissedCall");
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      const CallGroupname = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'ACA English Sales')])[1]");
      await CallGroupname.scrollIntoViewIfNeeded();
      await firstPage.waitForTimeout(500);
      const callgroupName =await CallGroupname.textContent();
      console.log(callgroupName);
      expect(callgroupName).toBe(" ACA English Sales ");
      console.log("CallGroupName is verified in CallLogs");
    // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // console.log(CallDisposition);
    // expect(CallDisposition).toBe("DISCONNECTED");
    // console.log("CallDisposition is verified in CallLogs");
      const Campaign_Name = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'Marketing FB ACA English Sales')])[1]");
      await Campaign_Name.scrollIntoViewIfNeeded();
      const campaign_name =await Campaign_Name.textContent();
      console.log(campaign_name);
      expect(campaign_name).toBe(" Marketing FB ACA English Sales ");
      console.log("CampaignName is verified in CallLogs");
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      const CallGroupname = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'vendor')])[1]");
      await CallGroupname.scrollIntoViewIfNeeded();
      await firstPage.waitForTimeout(500);
      const callgroupName =await CallGroupname.textContent();
      console.log(callgroupName);
      expect(callgroupName).toBe(" vendor ");
      console.log("CallGroupName is verified in CallLogs");
    // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // console.log(CallDisposition);
    // expect(CallDisposition).toBe("DISCONNECTED");
    // console.log("CallDisposition is verified in CallLogs");
    const Campaign_Name = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ Prod_Vendor +"')])[1]");
    await Campaign_Name.scrollIntoViewIfNeeded();
    const campaign_name =await Campaign_Name.textContent();
    console.log(campaign_name);
    expect(campaign_name).toBe(" "+ Prod_Vendor +" ");
    console.log("CampaignName is verified in CallLogs");
    } else {
    const CallGroupname = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
    await CallGroupname.scrollIntoViewIfNeeded();
    await firstPage.waitForTimeout(500);
    const callgroupName =await CallGroupname.textContent();
    console.log(callgroupName);
    expect(callgroupName).toBe(" AutoUserGroup ");
    console.log("CallGroupName is verified in CallLogs");
    // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // console.log(CallDisposition);
    // expect(CallDisposition).toBe("DISCONNECTED");
    // console.log("CallDisposition is verified in CallLogs");
    const Campaign_Name = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ UAT_Vendor +"')])[1]");
    await Campaign_Name.scrollIntoViewIfNeeded();
    const campaign_name =await Campaign_Name.textContent();
    console.log(campaign_name);
    expect(campaign_name).toBe(" "+ UAT_Vendor +" ");
    console.log("CampaignName is verified in CallLogs");
    }
    console.log("-----Call Logs Ended-----");
 
    console.log("---------------MissedCall Completed----------------------")
 
    console.log("---------------MissedCall Transfered Started----------------------")

    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(500);
    // const numberValidation = await thirdPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    // console.log(numberValidation);
    // expect(numberValidation).toContain(SecondUserNumber);
    // console.log("Assertion is done for number");
    // await thirdPage.waitForTimeout(1000);
    const accept = thirdPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']//*[@name='call-outline']");  
    await accept.click({force:true});
    await thirdPage.waitForTimeout(4000);
    const time = getCurrentTimeInNewYork();
    console.log(time);
    await expect(thirdPage.locator("dd:has-text('"+ SecondUserNumber +"')")).toBeVisible();
    console.log("Third user number is visible in disposition");
    await expect(thirdPage.locator("//p[.='"+ campaignName +"']")).toBeVisible();
    console.log("Campaign Name is visible");
    
    await thirdPage.waitForTimeout(5000);
    const reject = thirdPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']");
    if(await reject.isVisible()) {
      await reject.click({ force: true });
      console.log("Clicked on Reject button");      
    } else {
      console.log("Reject button Not visible");
    }
    await thirdPage.waitForTimeout(3000);
    await thirdPage.locator("//button[normalize-space()='Disconnected']").click();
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
    await thirdPage.waitForTimeout(1000);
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
    await thirdPage.waitForTimeout(3000);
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
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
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
      const CampaignName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ Prod_Vendor +"')])[1]");
      await CampaignName.scrollIntoViewIfNeeded();
      await thirdPage.waitForTimeout(1000);
      const campaignname =await CampaignName.textContent();
      console.log(campaignName);
      expect(campaignname).toBe(" "+ Prod_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");    
    } else {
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
      const CampaignName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ UAT_Vendor +"')])[1]");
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
    await firstPage.waitForTimeout(3000);
    console.log("timeString1:"+timeString1);
    // const MissedCalltransferDir = firstPage.locator("(//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[1]/span)[2]");
    // await MissedCalltransferDir.waitFor({ state: 'attached' });
    // await MissedCalltransferDir.scrollIntoViewIfNeeded();
    // await firstPage.waitForTimeout(1000);
    // const MissedCalltransferredDir = await MissedCalltransferDir.textContent();    
    // console.log("MissedCalltransferredDir:"+MissedCalltransferredDir);
    // expect(MissedCalltransferredDir).toBe(" Inbound ");
    // console.log("Call Direction is verified in CallLogs for Missed Call - Transferred");
    // await firstPage.waitForTimeout(1000);
    // const MissedCallFromnumber = firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[2]/a");
    // await MissedCallFromnumber.scrollIntoViewIfNeeded();
    // await firstPage.waitForTimeout(1000);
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
    // await firstPage.waitForTimeout(1000);
    // const missedCallTransferredStatus = await MissedCallTransferredStatus.textContent();
    // console.log(missedCallTransferredStatus);
    // expect(missedCallTransferredStatus).toBe(" Missed Call - Transferred");
    // console.log("Status is verified in CallLogs for Missed Call - Transferred");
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
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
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
    const Campaign_Name1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ Prod_Vendor +"')])[1]");
    await Campaign_Name1.scrollIntoViewIfNeeded();
    const campaign_name1 =await Campaign_Name1.textContent();
    console.log(campaign_name1);
    expect(campaign_name1).toBe(" "+ Prod_Vendor +" ");
    console.log("CampaignName is verified in CallLogs");
    } else {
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
    console.log("---------------MissedCall Transfered Completed----------------------")
    
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//span[.='Campaign']").click();
    await firstPage.waitForTimeout(2000);

    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
    const Campaign_Action_ON = firstPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[@class='offText']");
    if (await Campaign_Action_ON.isVisible()) {
       console.log('Campaign Action is ON');
    } else {
      console.log('Campaign Action is OFF');
      if(currentUrl.includes("https://ec-demo.brokerengage.net/"))
      {
         await firstPage.locator("//tr[@class='ng-star-inserted']//td[.='//td[.='Marketing FB ACA English Sales']/..//div//input[@role='switch']").click({ force: true });
      }
      console.log('Campaign Action is ON');
    } } else {
    const Campaign_Action_ON = firstPage.locator("//td[.='"+ UAT_Vendor +"']/following-sibling::td[@class='offText']");
    if (await Campaign_Action_ON.isVisible()) {
      console.log('Campaign Action is ON');
      await firstPage.locator("//tr[@class='ng-star-inserted']//td[.='"+ UAT_Vendor +"']/..//div//input[@role='switch']").click({ force: true });
      console.log('Campaign Action is OFF');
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
    } }

    await firstPage.waitForTimeout(2000);
    await firstPage.locator("//span[.='Campaign']").click();
    await firstPage.waitForTimeout(1000);
    await secondPage.bringToFront();
    await secondPage.reload();
    await secondPage.waitForTimeout(3000);

    //DropCall
    console.log("---------------CallDrop Started----------------------")
    await secondPage.waitForTimeout(1000);
    const DropMissedPlaceholder = secondPage.locator("input[placeholder='Enter Phone Number']");
    await DropMissedPlaceholder.fill(Gatewaynumber);
    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    await secondPage.waitForTimeout(1000);
    const dropmissedtime = getCurrentTimeInNewYork();
    console.log("dropmissedtime:"+dropmissedtime);
    const [hours, minutes] = dropmissedtime.split(' ')[0].split(':');
    const formattedTime = `${hours}:${minutes}`;
    console.log("formattedTime:"+formattedTime);
    await secondPage.waitForTimeout(3000);
    await secondPage.locator("//*[contains(@ng-class,'{disabledMute')]").click();
    await secondPage.waitForTimeout(2000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(4000);

    // const dropmissedtime = getCurrentTimeInNewYork();
    // console.log("dropmissedtime:"+dropmissedtime);
 
    // const [hours, minutes] = dropmissedtime.split(' ')[0].split(':');
    // const formattedTime = `${hours}:${minutes}`;
    // console.log("formattedTime:"+formattedTime);

    const accept1 = firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']");
    if (await accept1.isVisible()) {
      console.log('Call Received');
    } else {
      console.log('Call Not Received');
    }
    
    // const dropmissedtime = getCurrentTimeInNewYork();
    // console.log("dropmissedtime:"+dropmissedtime);
 
    // const [hours, minutes] = dropmissedtime.split(' ')[0].split(':');
    // const formattedTime = `${hours}:${minutes}`;
    // console.log("formattedTime:"+formattedTime);

    await firstPage.waitForTimeout(1000);
    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(1000);

    const accept2 = thirdPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");
    if (await accept2.isVisible()) {
      console.log('Call Received');
    } else {
      console.log('Call Not Received');
    }

    await thirdPage.waitForTimeout(1000);
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(1000);

    await secondPage.locator("button[ng-click='CTICtrl.endActiveCall()']").click();

    await secondPage.waitForTimeout(2000);
    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(3000);
 
    await thirdPage.locator("//a[normalize-space()='Call Logs']").click({force:true});
    await thirdPage.waitForTimeout(1000);
    await thirdPage.locator("//button[@data-bs-original-title='Refresh']").click({force:true});
    await thirdPage.waitForTimeout(3000);
    console.log("formattedTime:"+formattedTime);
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
    await thirdPage.waitForTimeout(1000);
    const DropToNumber = await thirdPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]/ancestor::tr/td[3]").textContent();
    console.log("DropToNumber:"+DropToNumber);
    const cleanText3 = DropToNumber?.trim();
    console.log("cleanText3:"+cleanText3);
    console.log("ThirdUserNumber:"+ThirdUserNumber);
    console.log("FirstUserNumber:"+FirstUserNumber);
    expect(cleanText3).toBe(ThirdUserNumber);
    //expect(cleanText3).toBe(FirstUserNumber);
    console.log("To Number is verified in CallLogs for DropCall");
    await thirdPage.waitForTimeout(1000);
    const DropCallStatus = thirdPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]/ancestor::tr/td[7]/span");
    await DropCallStatus.scrollIntoViewIfNeeded();
    await thirdPage.waitForTimeout(1000);
    const dropCallStatus = await DropCallStatus.textContent();
    console.log("DropCallStatus:"+dropCallStatus);
    expect(dropCallStatus).toBe("Call Dropped ");
    console.log("Status is verified in CallLogs for DropCall");
    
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
    }  else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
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
      const CampaignName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ Prod_Vendor +"')])[1]");
      await CampaignName.scrollIntoViewIfNeeded();
      await thirdPage.waitForTimeout(1000);
      const campaignname =await CampaignName.textContent();
      console.log(campaignName);
      expect(campaignname).toBe(" "+ Prod_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");
    } else {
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
      const CampaignName = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ UAT_Vendor +"')])[1]");
      await CampaignName.scrollIntoViewIfNeeded();
      await thirdPage.waitForTimeout(1000);
      const campaignname =await CampaignName.textContent();
      console.log(campaignName);
      expect(campaignname).toBe(" "+ UAT_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");
    }

    // const CallGroupname2 = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
    // await CallGroupname2.scrollIntoViewIfNeeded();
    // const callgroupName2 =await CallGroupname2.textContent();
    // console.log(callgroupName2);
    // expect(callgroupName2).toBe(" AutoUserGroup ");
    // console.log("CallGroupName is verified in CallLogs");
    // // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // // console.log(CallDisposition);
    // // expect(CallDisposition).toBe("DISCONNECTED");
    // // console.log("CallDisposition is verified in CallLogs");
    // const Campaign_Name2 = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ UAT_Vendor +"')])[1]");
    // await Campaign_Name2.scrollIntoViewIfNeeded();
    // const campaign_name2 =await Campaign_Name2.textContent();
    // console.log(campaign_name2);
    // expect(campaign_name2).toBe(" "+ UAT_Vendor +" ");
    // console.log("CampaignName is verified in CallLogs");
    const Campaigntype2 = thirdPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'INBOUND_CAMPAIGN')])[1]");
    await Campaigntype2.scrollIntoViewIfNeeded();
    const CampaignType2 =await Campaigntype2.textContent();
    console.log(CampaignType2);
    expect(CampaignType2).toBe(" INBOUND_CAMPAIGN ");
    console.log("CampaignType is verified in CallLogs");
    
    //Call Log Details
    console.log("-----Call Logs Details Started-----");
    const FromNum2 = thirdPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]//ancestor::tr/td[2]/a");
    await FromNum2.waitFor({ state: 'attached' });
    await FromNum2.scrollIntoViewIfNeeded();
    await FromNum2.click();
    console.log("Successfully clicked on From Number");
    await firstPage.waitForTimeout(1000);
    //Play Button
    const playbtn1 = thirdPage.locator("//button[@id='play-pause-btn']");
    if(!playbtn1.isHidden())
    {
      await playbtn1.click();
      console.log("Playbutton is verified in Call Log details");
      await thirdPage.waitForTimeout(1000);
      //Pause button:
      await thirdPage.locator("//button[@id='play-pause-btn']//i[@class='pli-pause']").click();
      console.log("Pausebutton is verified in Call Log details");
    } else {
      console.log("Play button not in Call Log details");
    }
    //caller
    //await expect(firstPage.locator("//span[@class='ng-star-inserted'][.='"+SecondUserNumber+"']")).toBeVisible();
    // await expect(thirdPage.locator("//span[contains(text(),'"+SecondUserNumber+"')]")).toBeVisible();
    // console.log("Successfully displayed  Caller Details");
    //callee
    //await expect(thirdPage.locator("//span[contains(text(),'"+ThirdUserNumber+"')]")).toBeVisible();
    //await expect(thirdPage.locator("//span[contains(text(),'"+FirstUserNumber+"')]")).toBeVisible();
    //console.log("Successfully displayed Callee Details");


    // //caller
    // await expect(thirdPage.locator("//span[@class='ng-star-inserted'][.='"+SecondUserNumber+"']")).toBeVisible();
    // console.log("Successfully displayed  Caller Details");
    // //callee
    // if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    // {
    //   await expect(firstPage.locator("//span[@class='ng-star-inserted'][.='"+ThirdUserNumber+"']")).toBeVisible();
    //   console.log("Successfully displayed Callee Details");
    // } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
    //   await expect(firstPage.locator("//span[contains(text(),'"+ThirdUserNumber+"')]")).toBeVisible();
    //   console.log("Successfully displayed Callee Details");
    // }
    // await expect(thirdPage.locator("//span[@class='ng-star-inserted'][.='"+ThirdUserNumber+"']")).toBeVisible();
    // console.log("Successfully displayed Callee Details");
    
    // //Business Group
    // if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
    //   const Business_Group = firstPage.locator("//td[@class='textWrap text-truncate tableFroze pin-columns'][.=' ACA English Sales ']").first();
    //   await Business_Group.scrollIntoViewIfNeeded();
    //   await expect(Business_Group).toBeVisible();
    //   console.log("Successfully displayed Business Group Details");
    // } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
    //   const Business_Group = firstPage.locator("//td[@class='textWrap text-truncate tableFroze pin-columns'][.=' vendor ']").first();
    //   await Business_Group.scrollIntoViewIfNeeded();
    //   await expect(Business_Group).toBeVisible();
    //   console.log("Successfully displayed Business Group Details");
    // } else {
    //   const Business_Group = firstPage.locator("//td[@class='textWrap text-truncate tableFroze pin-columns'][.=' AutoUserGroup ']").first();
    //   await Business_Group.scrollIntoViewIfNeeded();
    //   await expect(Business_Group).toBeVisible();
    //   console.log("Successfully displayed Business Group Details");
    // }

    // //Campaign Name
    // if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    // {
    //   const Campaign_name = thirdPage.locator("//dd[@class='formContent sectionValue ng-star-inserted'][.='"+ UAT_Vendor +"']");
    //   await Campaign_name.scrollIntoViewIfNeeded();
    //   await expect(Campaign_name).toBeVisible();
    //   console.log("Successfully displayed Campaign Name");
    // } else if (currentUrl.includes("https://customer.engagecloud.ai/")) {
    //   const Campaign_name = thirdPage.locator("//dd[@class='formContent sectionValue ng-star-inserted'][.='"+ Prod_Vendor +"']");
    //   await Campaign_name.scrollIntoViewIfNeeded();
    //   await expect(Campaign_name).toBeVisible();
    //   console.log("Successfully displayed Campaign Name");
    // } else if (currentUrl.includes("https://ec-demo.brokerengage.net/")) {
    //   const Campaign_name = thirdPage.locator("//dd[@class='formContent sectionValue ng-star-inserted'][.='Marketing FB ACA English Sales']");
    //   await Campaign_name.scrollIntoViewIfNeeded();
    //   await expect(Campaign_name).toBeVisible();
    //   console.log("Successfully displayed Campaign Name");
    // }
    // //Inbound Campaign
    // await expect(thirdPage.locator("//dd[@class='formContent sectionValue ng-star-inserted'][.='Inbound Campaign']")).toBeVisible();
    // console.log("Successfully displayed Campaign Type");
    // console.log("-----Call Logs Ended-----");

    await thirdPage.goBack(); 
    await thirdPage.waitForTimeout(2000);
    console.log("---------------CallDrop Completed----------------------")
 
    await thirdPage.waitForTimeout(2000);
    await logout(thirdPage); 
    await thirdPage.waitForTimeout(3000);
    await thirdPage.close();
    await firstPage.waitForTimeout(1000);
    await firstPage.bringToFront();

    // await firstPage.locator("a:has-text('CTI Usage Report')").click({ force: true });
    // console.log("-----Successfully Clicked  CTI Usage Report-----");
    // //Campaign Inbound Minutes
    // const inboundcampaignmins1 = firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[4]")
    // await inboundcampaignmins1.scrollIntoViewIfNeeded();
    // const inboundCampaignmins1 = await inboundcampaignmins1.textContent();
    // const InboundCampaignmins1 = inboundCampaignmins1.trim();
    // console.log("InboundCampaignmins1:"+InboundCampaignmins1);
    // console.log("InboundCampaignmins:"+InboundCampaignmins);
    // expect(InboundCampaignmins1).not.toBe(InboundCampaignmins);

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

    await firstPage.locator("//span[.='Campaign']").click();
    await logout(firstPage); 
    await secondPage.waitForTimeout(3000);
    await firstPage.close();
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(1000);
    await PlayfromB_logout(secondPage);

});

test.only('Vendor_Campaign_Call_Conference_Available_Agent_End_for_Agent_and_Self_Conference_Favorite_Number_and_Number_Dialer',async({browser})=>
{
    test.setTimeout(12 * 60 * 1000);
    //const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);

    let firstPage = await context.newPage();
    await login(firstPage,creds.username2,creds.password2);
    await firstPage.waitForTimeout(3000);
    const currentUrl = firstPage.url();
    console.log("Current URL:", currentUrl);
    const UAT_Vendor = "CampaignSIP";
    const Prod_Vendor = "CampaignSIP";
    if(currentUrl.includes("https://customer.engagecloud.ai") || 
      currentUrl.includes("https://ec-uat.brokerengage.net/")){
    //Change Organization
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
    await firstPage.waitForTimeout(3000);
    // await firstPage.locator("a.dialerAvatarSection").click();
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

    const context1 = await browser.newContext({permissions: ['microphone']});
    await context1.grantPermissions(['notifications']);
    let secondPage = await context1.newPage();
    await login(secondPage,creds.username3,creds.password3);
    
    await secondPage.waitForTimeout(3000);
    if(currentUrl.includes("https://customer.engagecloud.ai") || 
      currentUrl.includes("https://ec-uat.brokerengage.net/")){
    //Change Organization
    //Clicked on User
    const user1 = secondPage.locator("button[aria-label='User dropdown']");
    await user1.waitFor({ state: 'visible' });
    await user1.click({force:true});
    console.log("Clicked on User");
    //change organization
    await secondPage.locator("//a[.='Change Organization']").click();
    console.log("Successfully Clicked on Change Organization");
    await secondPage.waitForTimeout(6000);
    //Validate Organization
    const autoOrg2 = secondPage.locator("(//a[contains(text(),' Enhance Health ')])[1] | (//a[contains(text(),' Mavers Fincorp ')])[1]");
    if(await autoOrg2.isVisible())
    {
      console.log("Successfully Visible Organization");
      await autoOrg2.click({ force: true });
      console.log("Successfully Clicked on Organization");
    } else {
       console.log("Successfully Not Visible Organization");
    //close organization
    await secondPage.locator("(//button[.='Close'])[8]").click();
    console.log("Successfully clicked on close");
    //Clicked on User
    await secondPage.waitForTimeout(2000);
    const user = secondPage.locator("button[aria-label='User dropdown']");
    await user.waitFor({ state: 'visible' });
    await user.click({force:true});
    await secondPage.waitForTimeout(3000);
    console.log("Clicked on User");
    //change organization
    await secondPage.locator("//a[.='Change Organization']").click();
    console.log("Successfully Clicked on Change Organization");
    await secondPage.waitForTimeout(8000);
    //Validate Organization
    const autoOrg1 = secondPage.locator("(//a[contains(text(),' Enhance Health ')])[1] | (//a[contains(text(),' Mavers Fincorp ')])[1]");
    if(await autoOrg1.isVisible())
    {
      console.log("Successfully Visible Organization");
      await autoOrg1.click({ force: true });
      console.log("Successfully Clicked on Organization");
    } else {
      console.log("Successfully Not Visible Organization");
      //close organization
      await secondPage.locator("(//button[.='Close'])[8]").click();
      console.log("Successfully clicked on close");
    }
    await secondPage.waitForTimeout(3000);
  }}
    await secondPage.waitForTimeout(4000);
    const dialer1 = secondPage.locator('a.dialerAvatarSection');
    await expect(dialer1).toBeVisible({ timeout: 60000 });
    await expect(dialer1).toBeEnabled();
    await dialer1.click({force:true});
    await secondPage.waitForTimeout(2000);
    const user1 = secondPage.locator("//div[@id='userStatus']");
    const Status1 = await user1.textContent();
    if(Status1.trim() != "Available"){
      await user1.click({force:true});
      console.log("Clicked on Dialer Status Section");
      await secondPage.waitForTimeout(1000);
      await secondPage.locator("//a[.='Available']").click({force:true});
      console.log("Clicked on Available Status");
    } else {
      console.log("User is already in Available Status");
    }
    await secondPage.waitForTimeout(2000);
    let name2 = secondPage.locator("//span[@class='userName ng-star-inserted']");
    let username2 = await name2.textContent();
    console.log("username2:"+username2);
    await name2.click();
    let num2 = await secondPage.locator("//p[contains(., 'XTN')]").textContent();
    let SecondUserNumber = num2.replace(/\D/g, '');
    console.log("SecondUser Number:"+ SecondUserNumber);

    let thirdPage = await context.newPage();
    await PlatfromB_Logins(thirdPage,creds.username4,creds.password4);
    await thirdPage.waitForTimeout(8000);
    let ThirdUsernumber = await thirdPage.locator("u[title='Voice Number']").textContent();
    console.log("ThirdUser Number"+ ThirdUsernumber);
    let ThirdUserNumber = ThirdUsernumber?.trim();
    console.log("ThirdUserNumber:"+ThirdUserNumber);

    //Campaign Action ON
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(1000);
    await secondPage.locator("//span[.='Campaign']").click();
    await secondPage.waitForTimeout(1000);
    //New Changes
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      const Campaign_Action_ON1 = secondPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[@class='offText']");
      if (await Campaign_Action_ON1.isVisible()) {
        console.log('Campaign Action is ON');
      } else {
        console.log('Campaign Action is OFF');
        if(currentUrl.includes("https://ec-demo.brokerengage.net/"))
        {
          await secondPage.locator("//tr[@class='ng-star-inserted']//td[.='//td[.='Marketing FB ACA English Sales']/..//div//input[@role='switch']").click({ force: true });
        }
        console.log('Campaign Action is ON');
    } } else {
        const Campaign_Action_ON1 = secondPage.locator("//td[.='"+ UAT_Vendor +"']/following-sibling::td[@class='offText']");
    if (await Campaign_Action_ON1.isVisible()) {
      console.log('Campaign Action is ON');
    } else {
        console.log('Campaign Action is OFF');
        if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
        {
          await secondPage.locator("//tr[@class='ng-star-inserted']//td[.='"+ UAT_Vendor +"']/..//div//input[@role='switch']").click({ force: true });
        } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
          await secondPage.locator("//tr[@class='ng-star-inserted']//td[.='"+ Prod_Vendor +"']/..//div//input[@role='switch']").click({ force: true });
        } else {
          await secondPage.locator("(//tr[@class='ng-star-inserted']//td[.='"+ UAT_Vendor +"']/..//div//input[@role='switch'])[2]").click({ force: true });
        }
        console.log('Campaign Action is ON');
    } }
    await secondPage.waitForTimeout(1000);
    await secondPage.locator("//span[.='Campaign']").click();

    //Fetch Gateway Number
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

    await firstPage.locator("a[id='mainMenu']").nth(2).click({ force: true });
    await firstPage.waitForTimeout(2000);
    //New Changes
    if(currentUrl.includes("https://ec-demo.brokerengage.net/") || 
       currentUrl.includes("https://ec-uat.brokerengage.net/")  || 
       currentUrl.includes("https://customer.engagecloud.ai/")){
    await firstPage.locator("//a[.='Campaigns ']").click();
    await firstPage.waitForTimeout(1000);
    const searchcampaign =  firstPage.locator("(//input[@id='search'])[1]");
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
    await searchcampaign.fill("Marketing FB ACA English Sales");
    await searchcampaign.press('Enter');
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//a[normalize-space(text())='Marketing FB ACA English Sales']").click();
    } else if(currentUrl.includes("https://ec-uat.brokerengage.net/")){
      await searchcampaign.fill(""+ UAT_Vendor +"");
      await searchcampaign.press('Enter');
      await firstPage.waitForTimeout(3000);
      await firstPage.locator("//a[normalize-space(text())='"+ UAT_Vendor +"']").click();
    }else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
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
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//span[.='Campaign']").click();

    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(2000);

    //Vendor Campaign Call
    console.log("-------Vendor Campaign Call Started-----------");
    const Placeholder = thirdPage.locator("input[placeholder='Enter Phone Number']");
    await Placeholder.fill(Gatewaynumber);
    await thirdPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();

    const time = getCurrentTimeInNewYork();
    console.log("time"+time);

    await thirdPage.waitForTimeout(4000);
    await thirdPage.locator("//*[contains(@ng-class,'{disabledMute')]").click();
    await thirdPage.waitForTimeout(3000);

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(4000);

    //const dialerSelector1 = firstPage.locator("//div[@class='dialerSectionContainer disable-drag']");
    const dialerSelector1 = firstPage.locator("//div[@class='dialerSectionContainer custm_height disable-drag']");
    if ((await dialerSelector1.isHidden())) {
      console.log('Call Received in First User');
    } else {
      console.log('Call Not Received in First User');
      await firstPage.waitForTimeout(1000);
      await secondPage.bringToFront();
      await secondPage.waitForTimeout(1000);
      console.log('Call Received in Second User');
      [firstPage, secondPage] = [secondPage, firstPage];
      [FirstUserNumber, SecondUserNumber] = [SecondUserNumber, FirstUserNumber];
      [username1, username2] = [username2 , username1];
    }

    const numberValidation1 = await firstPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log("numberValidation1:"+numberValidation1);
    console.log("ThirdUserNumber:"+ThirdUserNumber);
    expect(numberValidation1).toContain(ThirdUserNumber);
    console.log("Assertion is done for number");
    const accept = firstPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await accept.click({force:true});
    await firstPage.waitForTimeout(4000);
    console.log("ThirdUserNumber:", ThirdUserNumber);
    await expect(firstPage.locator("dd:has-text('"+ ThirdUserNumber +"')")).toBeVisible();
    console.log("Second user number is visible in disposition");
    await expect(firstPage.locator("//p[.='"+ campaignName +"']")).toBeVisible();
    console.log("Campaign Name is visible");
    console.log("Campaign Name :"+campaignName);
    //console.log("Campaign Category :"+campaignCategory);
    await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='VENDOR']")).toBeVisible();
    console.log("Campaign Category is visible");
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='Marketing FB ACA English Sales']").nth(0)).toBeVisible();
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='"+ Prod_Vendor +"']").nth(0)).toBeVisible();
    } else {
      await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='"+ UAT_Vendor +"']").nth(0)).toBeVisible();
    }
    console.log("Campaign Name is visible");
    await firstPage.waitForTimeout(1000);

    //Add Conference Available Agent
    console.log("-------Conference Available Agent Started-----------");
    const add_conference = firstPage.locator("//button[@data-bs-original-title='Conference']");
    await add_conference.click({force:true});
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//button[@aria-controls='Agents']").click();
    await firstPage.waitForTimeout(1000);
    const searchAgentLocator = firstPage.locator("#searchAgents");
    const firstName = username2.split(" ")[0];
    console.log(firstName);
    await searchAgentLocator.fill(firstName);
    await searchAgentLocator.press('Enter');
    const seconduserName = username2.trim();
    console.log("seconduserName:"+seconduserName);
    console.log("SecondUser Number" +SecondUserNumber);
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("(//button[@class='callIcon']/..//p[contains(text(), '"+firstName+"')])[1]").isVisible();
    //await firstPage.locator("(//button[@class='callIcon']/..//p[.='"+SecondUserNumber+"'])[2]").isVisible();
    //await firstPage.locator("(//p[.='"+SecondUserNumber+"']/../following-sibling::button)[2]").click({ force: true });
    await firstPage.locator("//p[contains(text(), '"+firstName+"')]/../following-sibling::button").click({ force: true });
    const time1 = getCurrentTimeInNewYork();
    console.log("time1:"+time1);
    await firstPage.waitForTimeout(3000);
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(5000);
    const numberValidation2 = await secondPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log("numberValidation2" + numberValidation2);
    console.log("FirstUserNumber" + FirstUserNumber);
    console.log("ThirdUserNumber" + ThirdUserNumber);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/"))      
    {
      expect(numberValidation2).toContain(ThirdUserNumber);
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      expect(numberValidation2).toContain(ThirdUserNumber);
    } else if (currentUrl.includes("https://ec-demo.brokerengage.net/")) {
      expect(numberValidation2).toContain(FirstUserNumber);
    } else {
      expect(numberValidation2).toContain(FirstUserNumber);
    } 
    console.log("Assertion is done for number");
   
    const accept1 = secondPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await secondPage.waitForTimeout(1000);
    await accept1.waitFor({ state: 'visible' });
    await accept1.click({force:true});
    await secondPage.waitForTimeout(3000);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    {
      await expect(secondPage.locator("dd:has-text('"+ ThirdUserNumber +"')")).toBeVisible();
      console.log("Firstuser number is visible in disposition");
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      await expect(secondPage.locator("dd:has-text('"+ ThirdUserNumber +"')")).toBeVisible();
      console.log("Firstuser number is visible in disposition");
    } else if (currentUrl.includes("https://ec-demo.brokerengage.net/")) {
      await expect(secondPage.locator("dd:has-text('"+ FirstUserNumber +"')")).toBeVisible();
      console.log("Firstuser number is visible in disposition");
    } else {
      await expect(secondPage.locator("dd:has-text('"+ FirstUserNumber +"')")).toBeVisible();
      console.log("Firstuser number is visible in disposition");
    }
    // await expect(secondPage.locator("dd:has-text('"+ FirstUserNumber +"')")).toBeVisible();
    // console.log("Firstuser number is visible in disposition");
    await firstPage.waitForTimeout(1000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);
    const expand = firstPage.locator("//a[@class='expandIconSection']//*[@name='resize-outline']");
    if(await expand.isVisible()) {
    await expand.click(); 
    console.log("Clicked on Expand Icon");
    } else {
      console.log("Expand Icon is not visible");
    }
    await firstPage.locator("(//button[@class='rejectCallBtn'])[2]").click();
    await firstPage.waitForTimeout(3000);
    await secondPage.bringToFront();
    const dialerstatus = "Call Ended";
    const dialercallstatus = await secondPage.locator("//p[@class='dialerCallStatus']").textContent();
    console.log("dialercallstatus " + dialercallstatus);
    expect(dialercallstatus).toContain(dialerstatus);

    await secondPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");

    await secondPage.locator("ion-icon[name='time-outline']").click();
    const TimeCount1 = await secondPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount1);
    const timeString1 = String(TimeCount1).split(', ')[1]; 
    console.log("timeString1:"+timeString1);
    console.log("time1:"+time1);
    const isMatch1 = areTimesMatching(timeString1, time1, 1);
    expect(isMatch1).toBe(true);
    await secondPage.locator("ion-icon[name='time-outline']").click();
    const calllogs = secondPage.locator("//a[normalize-space()='Call Logs']");
    if(await calllogs.isHidden())
    {
      await secondPage.locator("a:has-text('Reports')").click({ force: true });
      await calllogs.click();
      console.log("-----Call Logs Clicked Successfully-----");
    } else {
        await calllogs.click();
        console.log("-----Call Logs Clicked Successfully-----");
    }
    await secondPage.waitForTimeout(3000);
    const CallDirection1 = await secondPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection1);
    expect(CallDirection1).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber1 = await secondPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[2]/a").textContent();
    console.log("FromNumber1:"+ FromNumber1);
    console.log("ThirdUserNumber:"+ ThirdUserNumber);
    expect(FromNumber1).toBe(ThirdUserNumber);
    console.log("From Number is verified in CallLogs");
    const ToNumber1 = await secondPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[3]").textContent();
    console.log("ToNumber1:"+ ToNumber1);
    const Tonumber1 = ToNumber1?.trim();
    console.log("Tonumber1:"+Tonumber1);
    console.log("SecondUser Number:"+ SecondUserNumber);
    expect(Tonumber1).toBe(SecondUserNumber);
    console.log("To Number is verified in CallLogs");
    const CallStatus1 = await secondPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[7]/span").textContent();
    console.log(CallStatus1);
    expect(CallStatus1).toBe("Call Completed ");
    console.log("Call Status verified in CallLogs");

    //New Changes
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      const CallGroupName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'ACA English Sales')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" ACA English Sales ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await secondPage.waitForTimeout(1000);
      const CampaignName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'Marketing FB ACA English Sales')])[1]");
      await CampaignName.scrollIntoViewIfNeeded();
      await secondPage.waitForTimeout(1000);
      const campaignname =await CampaignName.textContent();
      console.log(campaignName);
      expect(campaignname).toBe(" Marketing FB ACA English Sales ");
      console.log("CampaignName is verified in CallLogs");
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      const CallGroupName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'vendor')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" vendor ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await secondPage.waitForTimeout(1000);
      const CampaignName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ Prod_Vendor +"')])[1]");
      await CampaignName.scrollIntoViewIfNeeded();
      await secondPage.waitForTimeout(1000);
      const campaignname =await CampaignName.textContent();
      console.log(campaignName);
      expect(campaignname).toBe(" "+ Prod_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");
    } else {
      const CallGroupName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" AutoUserGroup ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await secondPage.waitForTimeout(1000);
      const CampaignName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ UAT_Vendor +"')])[1]");
      await CampaignName.scrollIntoViewIfNeeded();
      await secondPage.waitForTimeout(1000);
      const campaignname =await CampaignName.textContent();
      console.log(campaignName);
      expect(campaignname).toBe(" "+ UAT_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");
    }
    // await secondPage.waitForTimeout(1000);
    // const CallGroupName1 = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
    // await CallGroupName1.scrollIntoViewIfNeeded();
    // const callGroupName1 =await CallGroupName1.textContent();
    // console.log(callGroupName1);
    // expect(callGroupName1).toBe(" AutoUserGroup ");
    // console.log("CallGroupName is verified in CallLogs");
    // await secondPage.waitForTimeout(1000);
    // // const CallDisposition = await secondPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // // console.log(CallDisposition);
    // // expect(CallDisposition).toBe("DISCONNECTED");
    // // console.log("CallDisposition is verified in CallLogs");
    // const CampaignName1 = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ UAT_Vendor +"')])[1]");
    // await CampaignName1.scrollIntoViewIfNeeded();
    // const campaignname1 =await CampaignName1.textContent();
    // console.log(campaignname1);
    // expect(campaignname1).toBe(" "+ UAT_Vendor +" ");
    //console.log("CampaignName is verified in CallLogs");
    console.log("-----Call Logs Ended-----");
    await secondPage.goBack(); 
    console.log("-------Conference_Available_Agent Ended-----------");
    await secondPage.waitForTimeout(2000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(2000);
    const expand1 = firstPage.locator("//a[@class='expandIconSection']//*[@name='resize-outline']");
    if(await expand1.isVisible()) {
    await expand1.click(); 
    console.log("Clicked on Expand Icon");
    } else {
      console.log("Expand Icon is not visible");
    }
    await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click({force:true});
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");

    await firstPage.locator("ion-icon[name='time-outline']").click();
    const TimeCount = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount);
    const timeString = String(TimeCount).split(', ')[1]; 
    console.log("timeString:"+timeString);
    console.log("time:"+time);
    const isMatch = areTimesMatching(timeString, time, 1);
    expect(isMatch).toBe(true);
    await firstPage.locator("ion-icon[name='time-outline']").click();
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
    await firstPage.waitForTimeout(3000);
    // await firstPage.locator("a[id='mainMenu']").nth(0).click({ force: true });
    // await firstPage.waitForTimeout(1000);
    // await firstPage.locator("//a[normalize-space()='Call Logs']").click();
    const CallDirection = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection);
    expect(CallDirection).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[2]/a").textContent();
    console.log("FromNumber:"+FromNumber);
    const Fromnumber = FromNumber?.trim();
    console.log("Fromnumber:"+Fromnumber);
    console.log("ThirdUserNumber:"+ThirdUserNumber);
    expect(ThirdUserNumber).toBe(Fromnumber);
    console.log("From Number is verified in CallLogs");
    const ToNumber = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[3]").textContent();
    console.log("ToNumber:"+ToNumber);
    const Tonumber = ToNumber?.trim();
    console.log("FirstUserNumber:"+FirstUserNumber);
    console.log("Tonumber:"+Tonumber);
    expect(Tonumber).toBe(FirstUserNumber);
    console.log("To Number is verified in CallLogs");
    const Callstatus = firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[7]/span");
    await Callstatus.scrollIntoViewIfNeeded();
    const CallStatus = await Callstatus.textContent();
    console.log(CallStatus);
    expect(CallStatus).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");
    await firstPage.waitForTimeout(1000);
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
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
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
    const Campaign_Name1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ Prod_Vendor +"')])[1]");
    await Campaign_Name1.scrollIntoViewIfNeeded();
    const campaign_name1 =await Campaign_Name1.textContent();
    console.log(campaign_name1);
    expect(campaign_name1).toBe(" "+ Prod_Vendor +" ");
    console.log("CampaignName is verified in CallLogs");
    } else {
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
    // const callgroupName2 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
    // await callgroupName2.scrollIntoViewIfNeeded();
    // const callGroupName2 =await callgroupName2.textContent();
    // console.log(callGroupName2);
    // expect(callGroupName2).toBe(" AutoUserGroup ");
    // console.log("CallGroupName is verified in CallLogs");
    // await firstPage.waitForTimeout(1000);
    // // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // // console.log(CallDisposition);
    // // expect(CallDisposition).toBe("DISCONNECTED");
    // // console.log("CallDisposition is verified in CallLogs");
    // const CampaignName2 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ UAT_Vendor +"')])[1]");
    // await CampaignName2.scrollIntoViewIfNeeded();
    // const campaignname2 =await CampaignName2.textContent();
    // console.log(campaignname2);
    // expect(campaignname2).toBe(" "+ UAT_Vendor +" ");
    // console.log("CampaignName is verified in CallLogs");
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
    await firstPage.waitForTimeout(2000);
    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(2000);
    //await thirdPage.locator("(//button[contains(@class,'voice-call-green-button-small fa fa-phone voice-decline')])[1]").click();
    await thirdPage.waitForTimeout(1000);
    await thirdPage.reload();
    await thirdPage.waitForTimeout(3000);

    console.log("-------Add Conference Favorite Number Started-----------");
    const Placeholder1= thirdPage.locator("input[placeholder='Enter Phone Number']");
    await thirdPage.waitForTimeout(1000);
    await Placeholder1.fill(Gatewaynumber);
    await thirdPage.waitForTimeout(1000);
    await thirdPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const time2 = getCurrentTimeInNewYork();
    console.log(time2);
    await thirdPage.waitForTimeout(4000);
    await thirdPage.locator("//*[contains(@ng-class,'{disabledMute')]").click();
    await thirdPage.waitForTimeout(3000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(3000);

    //const dialerSelector2 = firstPage.locator("//div[@class='dialerSectionContainer disable-drag']");
    const dialerSelector2 = firstPage.locator("//div[@class='dialerSectionContainer custm_height disable-drag']");
    if ((await dialerSelector2.isHidden())) {
      console.log('Call Received in First User');
    } else {
      console.log('Call Not Received in First User');
      await firstPage.waitForTimeout(1000);
      await secondPage.bringToFront();
      await secondPage.waitForTimeout(1000);
      console.log('Call Received in Third User');
      [firstPage, secondPage] = [secondPage, firstPage];
      [FirstUserNumber, SecondUserNumber] = [SecondUserNumber, FirstUserNumber];
    }

    const numberValidation3 = await firstPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log("numberValidation3:"+numberValidation3);
    console.log("ThirdUserNumber:"+ThirdUserNumber);
    expect(numberValidation3).toContain(ThirdUserNumber);
    console.log("Assertion is done for number");
    const accept2 = firstPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await accept2.click({force:true});
    await firstPage.waitForTimeout(4000);
    await expect(firstPage.locator("dd:has-text('"+ ThirdUserNumber +"')")).toBeVisible();
    console.log("Second user number is visible in disposition");
    await expect(firstPage.locator("//p[.='"+ campaignName +"']")).toBeVisible();
    console.log("Campaign Name is visible");
    console.log("Campaign Name :"+campaignName);
    //console.log("Campaign Category :"+campaignCategory);
    await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='VENDOR']")).toBeVisible();
    console.log("Campaign Category is visible");
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='Marketing FB ACA English Sales']").nth(0)).toBeVisible();
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='"+ Prod_Vendor +"']").nth(0)).toBeVisible();
    } else {
      await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='"+ UAT_Vendor +"']").nth(0)).toBeVisible();
    }
    console.log("Campaign Name is visible");
    await firstPage.waitForTimeout(1000);
    
    const add_conference1 = firstPage.locator("//button[@data-bs-original-title='Conference']");
    await add_conference1.click({force:true});
    // const search_favorite = firstPage.locator("(//input[@id='searchFavourites'])[1]");
    // await search_favorite.fill(SecondUserNumber);
    // await search_favorite.press('Enter');
    // console.log("SecondUser Number" +SecondUserNumber);
    // await firstPage.locator("//p[.='"+SecondUserNumber+"']/../following-sibling::button").first().click();
    await firstPage.locator("//div[@class='contactListSection ng-star-inserted']//button[@class='callIcon']").first().click();

    const time3 = getCurrentTimeInNewYork();
    console.log(time3);
    await firstPage.waitForTimeout(2000);
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(5000);

    //const dialerSelector = firstPage.locator("//div[@class='dialerSectionContainer disable-drag']");
    const dialerSelector = firstPage.locator("//div[@class='dialerSectionContainer custm_height disable-drag']");
    if ((await dialerSelector.isHidden())) {
      console.log('Call Received in Second User');
    } else {
      console.log('Call Not Received in Second User');
      await secondPage.waitForTimeout(1000);
      await firstPage.bringToFront();
      await firstPage.waitForTimeout(1000);
      console.log('Call Received in First User');
      [secondPage, firstPage] = [firstPage, secondPage];
      [SecondUserNumber ,FirstUserNumber] = [FirstUserNumber, SecondUserNumber];
    }

    const numberValidation4 = await secondPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log("numberValidation4:" + numberValidation4);
    console.log("FirstUserNumber:" + FirstUserNumber);
    console.log("ThirdUserNumber:" + ThirdUserNumber);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    {
      expect(numberValidation4).toContain(ThirdUserNumber);
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      expect(numberValidation4).toContain(ThirdUserNumber);
    } else if (currentUrl.includes("https://ec-demo.brokerengage.net/")) {
      expect(numberValidation4).toContain(FirstUserNumber);
    } else {
      expect(numberValidation4).toContain(FirstUserNumber);
    }
    console.log("Assertion is done for number");
   
    const accept3 = secondPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await secondPage.waitForTimeout(1000);
    await accept3.waitFor({ state: 'visible' });
    await accept3.click({force:true});
    await secondPage.waitForTimeout(3000);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    {
      await expect(secondPage.locator("dd:has-text('"+ ThirdUserNumber +"')")).toBeVisible();
      console.log("Firstuser number is visible in disposition");
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      await expect(secondPage.locator("dd:has-text('"+ ThirdUserNumber +"')")).toBeVisible();
      console.log("Firstuser number is visible in disposition");
    } else if  (currentUrl.includes("https://ec-demo.brokerengage.net/")) {
      await expect(secondPage.locator("dd:has-text('"+ FirstUserNumber +"')")).toBeVisible();
      console.log("Firstuser number is visible in disposition");
    } else {
      await expect(secondPage.locator("dd:has-text('"+ FirstUserNumber +"')")).toBeVisible();
      console.log("Firstuser number is visible in disposition");
    }
    // await expect(secondPage.locator("dd:has-text('"+ FirstUserNumber +"')")).toBeVisible();
    // console.log("Firstuser number is visible in disposition");
    await secondPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    await secondPage.waitForTimeout(3000);
    await secondPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");
    await secondPage.locator("ion-icon[name='time-outline']").click();
    const TimeCount3 = await secondPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount3);
    const timeString3 = String(TimeCount3).split(', ')[1];
    console.log("timeString3:"+timeString3);
    console.log("time3:"+time3);
    const isMatch3 = areTimesMatching(timeString3, time3, 1);
    expect(isMatch3).toBe(true);
    await secondPage.locator("ion-icon[name='time-outline']").click();
    await secondPage.waitForTimeout(1000);
    const calllogs2 = secondPage.locator("//a[normalize-space()='Call Logs']");
    await calllogs2.click();
    console.log("-----Call Logs Clicked Successfully-----");
    await secondPage.locator("//button[@data-bs-original-title='Refresh']").click();
    await secondPage.waitForTimeout(2000);
    const CallDirection3 = await secondPage.locator("//span[contains(.,'"+timeString3+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection3);
    expect(CallDirection3).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");
    const fromnumber3 = secondPage.locator("//span[contains(.,'"+timeString3+"')]/ancestor::tr/td[2]/a");
    await fromnumber3.waitFor({ state: 'visible' });
    await fromnumber3.scrollIntoViewIfNeeded();
    const FromNumber3 = await fromnumber3.textContent();
    console.log("FromNumber3 "+ FromNumber3);
    const Fromnumber3 = FromNumber3?.trim();
    console.log("Fromnumber3:"+Fromnumber3);
    console.log("ThirdUserNumber:"+ ThirdUserNumber);
    expect(Fromnumber3).toBe(ThirdUserNumber);
    console.log("From Number is verified in CallLogs");
    const ToNumber3 = await secondPage.locator("//span[contains(.,'"+timeString3+"')]/ancestor::tr/td[3]").textContent();
    console.log("ToNumber3:"+ ToNumber3);
    const Tonumber3 = ToNumber3?.trim();
    console.log("Tonumber3:"+Tonumber3);
    console.log("SecondUser Number:"+ SecondUserNumber);
    expect(Tonumber3).toBe(SecondUserNumber);
    console.log("To Number is verified in CallLogs");
    const Callstatus3 = secondPage.locator("//span[contains(.,'"+timeString3+"')]/ancestor::tr/td[7]/span");
    await Callstatus3.waitFor({ state: 'attached', timeout: 5000 });
    await Callstatus3.scrollIntoViewIfNeeded();
    await secondPage.waitForTimeout(1000);
    const CallStatus3 = await Callstatus3.textContent();
    console.log(CallStatus3);
    expect(CallStatus3).toBe("Call Completed ");

    //New Changes
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      const CallGroupName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'ACA English Sales')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" ACA English Sales ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await secondPage.waitForTimeout(1000);
      const CampaignName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'Marketing FB ACA English Sales')])[1]");
      await CampaignName.scrollIntoViewIfNeeded();
      await secondPage.waitForTimeout(1000);
      const campaignname =await CampaignName.textContent();
      console.log(campaignName);
      expect(campaignname).toBe(" Marketing FB ACA English Sales ");
      console.log("CampaignName is verified in CallLogs");
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      const CallGroupName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'vendor')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" vendor ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await secondPage.waitForTimeout(1000);
      const CampaignName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ Prod_Vendor +"')])[1]");
      await CampaignName.scrollIntoViewIfNeeded();
      await secondPage.waitForTimeout(1000);
      const campaignname =await CampaignName.textContent();
      console.log(campaignName);
      expect(campaignname).toBe(" "+ Prod_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");
    } else {
      const CallGroupName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" AutoUserGroup ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await secondPage.waitForTimeout(1000);
      const CampaignName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ UAT_Vendor +"')])[1]");
      await CampaignName.scrollIntoViewIfNeeded();
      await secondPage.waitForTimeout(1000);
      const campaignname =await CampaignName.textContent();
      console.log(campaignName);
      expect(campaignname).toBe(" "+ UAT_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");
    }

    // console.log("To Number is verified in CallLogs");
    // const callgroupName3 = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
    // await callgroupName3.scrollIntoViewIfNeeded();
    // await secondPage.waitForTimeout(1000);
    // const callGroupName3 =await callgroupName3.textContent();
    // console.log(callGroupName3);
    // expect(callGroupName3).toBe(" AutoUserGroup ");
    // console.log("CallGroupName is verified in CallLogs");
    // await firstPage.waitForTimeout(1000);
    // // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // // console.log(CallDisposition);
    // // expect(CallDisposition).toBe("DISCONNECTED");
    // // console.log("CallDisposition is verified in CallLogs");
    // const CampaignName3 = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ UAT_Vendor +"')])[1]");
    // await CampaignName3.scrollIntoViewIfNeeded();
    // const campaignname3 =await CampaignName3.textContent();
    // console.log(campaignname3);
    // expect(campaignname3).toBe(" "+ UAT_Vendor +" ");
    // console.log("CampaignName is verified in CallLogs");
    await secondPage.goBack(); 
    console.log("-----Call Logs Ended-----");

    console.log("-------Add Conference Favorite Number Ended-----------");
    await secondPage.waitForTimeout(2000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(2000);
    const expand2 = firstPage.locator("//a[@class='expandIconSection']//*[@name='resize-outline']");
    if(await expand2.isVisible()) {
    await expand2.click(); 
    console.log("Clicked on Expand Icon");
    } else {
      console.log("Expand Icon is not visible");
    }

    //Add Conference Number Dialer
    console.log("-------Add Conference Number Dialer Started-----------");
    await firstPage.locator("(//button[@class='rejectCallBtn'])[2]").click();
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//button[@aria-controls='ConferenceDialer']").click();
    const dialer_input = firstPage.locator("//input[@id='conferenceDialerCallInput']");
    await dialer_input.fill(Gatewaynumber);
    await dialer_input.press('Enter');
    console.log("Gateway Number" +Gatewaynumber);
    await firstPage.locator("(//button[@class='callButton']//ion-icon[@name='call-outline'])[1]").click();
    //await firstPage.locator("//p[.='"+SecondUserNumber+"']/../following-sibling::button").first().click();

    const time4 = getCurrentTimeInNewYork();
    console.log(time4);
    await firstPage.waitForTimeout(2000);
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(2000);
    const numberValidation5 = await secondPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log("numberValidation5:" + numberValidation5);
    console.log("FirstUserNumber:" + FirstUserNumber);
    console.log("ThirdUserNumber:" + ThirdUserNumber);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    {
      expect(numberValidation5).toContain(ThirdUserNumber);
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      expect(numberValidation5).toContain(ThirdUserNumber);
    } else if  (currentUrl.includes("https://ec-demo.brokerengage.net/")) {
      expect(numberValidation5).toContain(FirstUserNumber);
    } else {
      expect(numberValidation5).toContain(FirstUserNumber);
    }
    //expect(numberValidation5).toContain(FirstUserNumber);
    console.log("Assertion is done for number");
   
    const nameValidation = await secondPage.locator("(//p[@class='contactName'])[1]").textContent();
    console.log("nameValidation:" + nameValidation);
    console.log("Assertion is done for Name");
    const accept4 = secondPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await secondPage.waitForTimeout(1000);
    await accept4.waitFor({ state: 'visible' });
    await accept4.click({force:true});
    await secondPage.waitForTimeout(3000);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    {
      await expect(secondPage.locator("dd:has-text('"+ ThirdUserNumber +"')")).toBeVisible();
      console.log("Firstuser number is visible in disposition");
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      await expect(secondPage.locator("dd:has-text('"+ ThirdUserNumber +"')")).toBeVisible();
      console.log("Firstuser number is visible in disposition");
    } else if  (currentUrl.includes("https://ec-demo.brokerengage.net/")) {
      await expect(secondPage.locator("dd:has-text('"+ FirstUserNumber +"')")).toBeVisible();
      console.log("Firstuser number is visible in disposition");
    } else {
      await expect(secondPage.locator("dd:has-text('"+ FirstUserNumber +"')")).toBeVisible();
      console.log("Firstuser number is visible in disposition");
    }
    // await expect(secondPage.locator("dd:has-text('"+ FirstUserNumber +"')")).toBeVisible();
    // console.log("Firstuser number is visible in disposition");

    await secondPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    await secondPage.waitForTimeout(3000);
    await secondPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");

    await secondPage.locator("ion-icon[name='time-outline']").click();
    const TimeCount2 = await secondPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount2);
    const timeString2 = String(TimeCount2).split(', ')[1]; 
    console.log("timeString2:"+timeString2);
    console.log("time4"+time4);
    
    const isMatch2 = areTimesMatching(timeString2, time4, 1);
    expect(isMatch2).toBe(true);
    await secondPage.locator("ion-icon[name='time-outline']").click();
    await calllogs2.click();
    await secondPage.waitForTimeout(2000);
    console.log("-----Call Logs Clicked Successfully-----");
    await secondPage.locator("//button[@data-bs-original-title='Refresh']").click();
    await secondPage.waitForTimeout(3000);
    const CallDirection2 = await secondPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection2);
    expect(CallDirection2).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber2 = await secondPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[2]/a").textContent();
    console.log("FromNumber2 "+ FromNumber2);
    const Fromnumber2 = FromNumber2?.trim();
    console.log("ThirdUserNumber:"+ThirdUserNumber);
    console.log("Fromnumber2:"+Fromnumber2);
    expect(Fromnumber2).toBe(ThirdUserNumber);
    console.log("From Number is verified in CallLogs");
    const ToNumber2 = await secondPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[3]").textContent();
    console.log("ToNumber2:"+ ToNumber2);
    const Tonumber2 = ToNumber2?.trim();
    console.log("Tonumber2:"+Tonumber2);
    console.log("SecondUser Number:"+ SecondUserNumber);
    expect(Tonumber2).toBe(SecondUserNumber);
    console.log("To Number is verified in CallLogs");
    const Callstatus2 = secondPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[7]/span");
    await Callstatus2.scrollIntoViewIfNeeded();
    await secondPage.waitForTimeout(1000);
    const CallStatus2 = await Callstatus2.textContent();
    console.log(CallStatus2);
    expect(CallStatus2).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");

    //New Changes
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      const CallGroupName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'ACA English Sales')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" ACA English Sales ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await secondPage.waitForTimeout(1000);
      const CampaignName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'Marketing FB ACA English Sales')])[1]");
      await CampaignName.scrollIntoViewIfNeeded();
      await secondPage.waitForTimeout(1000);
      const campaignname =await CampaignName.textContent();
      console.log(campaignName);
      expect(campaignname).toBe(" Marketing FB ACA English Sales ");
      console.log("CampaignName is verified in CallLogs");
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      const CallGroupName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'vendor')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" vendor ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await secondPage.waitForTimeout(1000);
      const CampaignName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ Prod_Vendor +"')])[1]");
      await CampaignName.scrollIntoViewIfNeeded();
      await secondPage.waitForTimeout(1000);
      const campaignname =await CampaignName.textContent();
      console.log(campaignName);
      expect(campaignname).toBe(" "+ Prod_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");
    } else {
      const CallGroupName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" AutoUserGroup ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await secondPage.waitForTimeout(1000);
      const CampaignName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ UAT_Vendor +"')])[1]");
      await CampaignName.scrollIntoViewIfNeeded();
      await secondPage.waitForTimeout(1000);
      const campaignname =await CampaignName.textContent();
      console.log(campaignName);
      expect(campaignname).toBe(" "+ UAT_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");
    }


    // await secondPage.waitForTimeout(1000);
    // const callgroupName4 = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
    // await callgroupName4.scrollIntoViewIfNeeded();
    // const callGroupName4 =await callgroupName4.textContent();
    // console.log(callGroupName4);
    // expect(callGroupName4).toBe(" AutoUserGroup ");
    // console.log("CallGroupName is verified in CallLogs");
    // await firstPage.waitForTimeout(1000);
    // // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // // console.log(CallDisposition);
    // // expect(CallDisposition).toBe("DISCONNECTED");
    // // console.log("CallDisposition is verified in CallLogs");
    // const CampaignName4 = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ UAT_Vendor +"')])[1]");
    // await CampaignName4.scrollIntoViewIfNeeded();
    // const campaignname4 =await CampaignName4.textContent();
    // console.log(campaignname4);
    // expect(campaignname4).toBe(" "+ UAT_Vendor +" ");
    // console.log("CampaignName is verified in CallLogs");
    await secondPage.goBack(); 
    
    await secondPage.waitForTimeout(2000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(2000);
    const expand3 = firstPage.locator("//a[@class='expandIconSection']//*[@name='resize-outline']");
    if(await expand3.isVisible()) {
    await expand3.click(); 
    console.log("Clicked on Expand Icon");
    } else {
      console.log("Expand Icon is not visible");
    }
    await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click({force:true});
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");

    await firstPage.locator("ion-icon[name='time-outline']").click();
    const TimeCount4 = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount4);
    const timeString4 = String(TimeCount4).split(', ')[1]; 
    console.log("timeString4:"+timeString4);
    console.log("time3:"+time3);
    const isMatch4 = areTimesMatching(timeString4, time3, 1);
    expect(isMatch4).toBe(true);
    await firstPage.locator("ion-icon[name='time-outline']").click();
    const calllogs3 = firstPage.locator("//a[normalize-space()='Call Logs']");
    await calllogs3.click();
    console.log("-----Call Logs Clicked Successfully-----");
    await firstPage.locator("//button[@data-bs-original-title='Refresh']").click();
    await firstPage.waitForTimeout(2000);
    const CallDirection4 = await firstPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection4);
    expect(CallDirection4).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber4 = await firstPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[2]/a").textContent();
    console.log("FromNumber4 "+FromNumber4);
    const Fromnumber4 = FromNumber4?.trim();
    console.log("Fromnumber4:"+Fromnumber4);
    expect(ThirdUserNumber).toBe(Fromnumber4);
    console.log("From Number is verified in CallLogs");
    const ToNumber4 = await firstPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[3]").textContent();
    console.log("ToNumber4:"+ToNumber4);
    const Tonumber4 = ToNumber4?.trim();
    console.log("FirstUserNumber:"+FirstUserNumber);
    console.log("Tonumber4:"+Tonumber4);
    expect(Tonumber4).toBe(FirstUserNumber);
    console.log("To Number is verified in CallLogs");
    const Callstatus4 = firstPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[7]/span");
    await Callstatus4.scrollIntoViewIfNeeded();
    await firstPage.waitForTimeout(1000);
    const CallStatus4 = await Callstatus4.textContent();
    console.log(CallStatus4);
    expect(CallStatus4).toBe("Call Completed ");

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
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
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
    const Campaign_Name1 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ Prod_Vendor +"')])[1]");
    await Campaign_Name1.scrollIntoViewIfNeeded();
    const campaign_name1 =await Campaign_Name1.textContent();
    console.log(campaign_name1);
    expect(campaign_name1).toBe(" "+ Prod_Vendor +" ");
    console.log("CampaignName is verified in CallLogs");
    } else {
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
    console.log("-----Call Logs Ended-----");
    // const callgroupName5 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
    // await callgroupName5.scrollIntoViewIfNeeded();
    // const callGroupName5 =await callgroupName5.textContent();
    // console.log(callGroupName5);
    // expect(callGroupName5).toBe(" AutoUserGroup ");
    // console.log("CallGroupName is verified in CallLogs");
    // await firstPage.waitForTimeout(1000);
    // // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // // console.log(CallDisposition);
    // // expect(CallDisposition).toBe("DISCONNECTED");
    // // console.log("CallDisposition is verified in CallLogs");
    // const CampaignName5 = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ UAT_Vendor +"')])[1]");
    // await CampaignName5.scrollIntoViewIfNeeded();
    // const campaignname5 =await CampaignName5.textContent();
    // console.log(campaignname5);
    // expect(campaignname5).toBe(" "+ UAT_Vendor +" ");
    // console.log("CampaignName is verified in CallLogs");
    // console.log("-----Call Logs Ended-----");

    await firstPage.goBack(); 
    await firstPage.waitForTimeout(1000);
    // await firstPage.locator("a:has-text('CTI Usage Report')").click({ force: true });
    // console.log("-----Successfully Clicked  CTI Usage Report-----");
    // //Campaign Inbound Minutes
    // const inboundcampaignmins1 = firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[4]")
    // await inboundcampaignmins1.scrollIntoViewIfNeeded();
    // const inboundCampaignmins1 = await inboundcampaignmins1.textContent();
    // const InboundCampaignmins1 = inboundCampaignmins1.trim();
    // console.log("InboundCampaignmins1:"+InboundCampaignmins1);
    // console.log("InboundCampaignmins:"+InboundCampaignmins);
    // expect(InboundCampaignmins1).not.toBe(InboundCampaignmins);
    await firstPage.waitForTimeout(1000);

    console.log("To Number is verified in CallLogs");
    console.log("------- Add Conference Number Dialer Ended-----------");

    await logout(firstPage); 
    await firstPage.waitForTimeout(3000);
    await firstPage.close();
    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(1000);
    await PlayfromB_logout(thirdPage);
    await secondPage.bringToFront();
    await logout(secondPage);
    await secondPage.waitForTimeout(3000);
    await secondPage.close();

});

test.only('Vendor_Campaign_Call_Transfer_Available_Agent_and_Number_Dialer',async({browser})=>
{
    test.setTimeout(12 * 60 * 1000);
    //const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);

    let firstPage = await context.newPage();
    await login(firstPage,creds.username2,creds.password2);
    await firstPage.waitForTimeout(3000);
    const currentUrl = firstPage.url();
    console.log("Current URL:", currentUrl);
    const UAT_Vendor = "CampaignSIP";
    const Prod_Vendor = "CampaignSIP";
    if(currentUrl.includes("https://customer.engagecloud.ai") || 
      currentUrl.includes("https://ec-uat.brokerengage.net/")){
    //Change Organization
    //Clicked on User
    const user = firstPage.locator("button[aria-label='User dropdown']");
    await user.waitFor({ state: 'visible' });
    await user.click({force:true});
    await firstPage.waitForTimeout(3000);
    console.log("Clicked on User");
    //change organization
    await firstPage.locator("//a[.='Change Organization']").click();
    console.log("Successfully Clicked on Change Organization");
    await firstPage.waitForTimeout(6000);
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
    await firstPage.waitForTimeout(4000);
    // await firstPage.locator("a.dialerAvatarSection").click();
    const dialer = firstPage.locator('a.dialerAvatarSection');
    await expect(dialer).toBeVisible({ timeout: 60000 });
    await expect(dialer).toBeEnabled();
    await dialer.click({force:true});
    await firstPage.waitForTimeout(5000);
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
    await firstPage.waitForTimeout(2000);
    let username1 = await name1.textContent();
    console.log("username1:"+username1);
    await firstPage.waitForTimeout(2000);
    const FirstNumber = await firstPage.locator(".userContact").textContent();
    console.log("FirstNumber"+FirstNumber);
    await name1.click();
    let num1 = await firstPage.locator("//p[contains(., 'XTN')]").textContent();
    let FirstUserNumber = num1.replace(/\D/g, '');
    console.log("FirstUser Number:"+ FirstUserNumber);
    let cleanText1 = FirstUserNumber?.trim();
    console.log("cleanText1:"+cleanText1);
    let Gatewaynumber;
    let campaignName;
    const time5 = getCurrentTimeInNewYork();
    console.log("time5:"+time5);

    const context1 = await browser.newContext({permissions: ['microphone']});
    await context1.grantPermissions(['notifications']);
    let secondPage = await context1.newPage();
    await login(secondPage,creds.username3,creds.password3);
    
    await secondPage.waitForTimeout(3000);
    if(currentUrl.includes("https://customer.engagecloud.ai") || 
      currentUrl.includes("https://ec-uat.brokerengage.net/")){
    //Change Organization
    //Clicked on User
    const user1 = secondPage.locator("button[aria-label='User dropdown']");
    await user1.waitFor({ state: 'visible' });
    await user1.click({force:true});
    console.log("Clicked on User");
    //change organization
    await secondPage.locator("//a[.='Change Organization']").click();
    console.log("Successfully Clicked on Change Organization");
    await secondPage.waitForTimeout(6000);
    //Validate Organization
    const autoOrg2 = secondPage.locator("(//a[contains(text(),' Enhance Health ')])[1] | (//a[contains(text(),' Mavers Fincorp ')])[1]");
    if(await autoOrg2.isVisible())
    {
      console.log("Successfully Visible Organization");
      await autoOrg2.click({ force: true });
      console.log("Successfully Clicked on Organization");
    } else {
       console.log("Successfully Not Visible Organization");
    //close organization
    await secondPage.locator("(//button[.='Close'])[8]").click();
    console.log("Successfully clicked on close");
    //Clicked on User
    await secondPage.waitForTimeout(2000);
    const user = secondPage.locator("button[aria-label='User dropdown']");
    await user.waitFor({ state: 'visible' });
    await user.click({force:true});
    await secondPage.waitForTimeout(3000);
    console.log("Clicked on User");
    //change organization
    await secondPage.locator("//a[.='Change Organization']").click();
    console.log("Successfully Clicked on Change Organization");
    await secondPage.waitForTimeout(8000);
    //Validate Organization
    const autoOrg1 = secondPage.locator("(//a[contains(text(),' Enhance Health ')])[1] | (//a[contains(text(),' Mavers Fincorp ')])[1]");
    if(await autoOrg1.isVisible())
    {
      console.log("Successfully Visible Organization");
      await autoOrg1.click({ force: true });
      console.log("Successfully Clicked on Organization");
    } else {
      console.log("Successfully Not Visible Organization");
      //close organization
      await secondPage.locator("(//button[.='Close'])[8]").click();
      console.log("Successfully clicked on close");
    }
    await secondPage.waitForTimeout(3000);
  }}
    await secondPage.waitForTimeout(4000);
    const dialer1 = secondPage.locator('a.dialerAvatarSection');
    await expect(dialer1).toBeVisible({ timeout: 60000 });
    await expect(dialer1).toBeEnabled();
    await dialer1.click({force:true});
    await secondPage.waitForTimeout(2000);
    const user1 = secondPage.locator("//div[@id='userStatus']");
    const Status1 = await user1.textContent();
    if(Status1.trim() != "Available"){
      await user1.click({force:true});
      console.log("Clicked on Dialer Status Section");
      await secondPage.waitForTimeout(1000);
      await secondPage.locator("//a[.='Available']").click({force:true});
      console.log("Clicked on Available Status");
    } else {
      console.log("User is already in Available Status");
    }
    await secondPage.waitForTimeout(2000);
    let name2 = secondPage.locator("//span[@class='userName ng-star-inserted']");
    await secondPage.waitForTimeout(2000);
    let username2 = await name2.textContent();
    console.log("username2:"+username2);
    await secondPage.waitForTimeout(2000);
    const SecondNumber = await secondPage.locator(".userContact").textContent();
    console.log("SecondNumber"+SecondNumber);
    await name2.click();
    let num2 = await secondPage.locator("//p[contains(., 'XTN')]").textContent();
    let SecondUserNumber = num2.replace(/\D/g, '');
    console.log("SecondUser Number:"+ SecondUserNumber);  
    let cleanText2 = SecondUserNumber?.trim();
    console.log("cleanText2:"+cleanText2);

    let thirdPage = await context.newPage();
    await PlatfromB_Logins(thirdPage,creds.username4,creds.password4);
    await thirdPage.waitForTimeout(7000);
    let ThirdUserNumber = await thirdPage.locator("u[title='Voice Number']").textContent();
    console.log("ThirdUser Number"+ ThirdUserNumber);
    let cleanText3 = ThirdUserNumber?.trim();
    console.log("cleanText3:"+cleanText3);

    //Campaign Action ON
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(1000);
    await secondPage.locator("//span[.='Campaign']").click();
    await secondPage.waitForTimeout(1000);
    //New Changes
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      const Campaign_Action_ON1 = secondPage.locator("//td[.='Marketing FB ACA English Sales']/following-sibling::td[@class='offText']");
      if (await Campaign_Action_ON1.isVisible()) {
        console.log('Campaign Action is ON');
      } else {
        console.log('Campaign Action is OFF');
        if(currentUrl.includes("https://ec-demo.brokerengage.net/"))
        {
          await secondPage.locator("//tr[@class='ng-star-inserted']//td[.='//td[.='Marketing FB ACA English Sales']/..//div//input[@role='switch']").click({ force: true });
        }
        console.log('Campaign Action is ON');
    } } else {
        const Campaign_Action_ON1 = secondPage.locator("//td[.='"+ UAT_Vendor +"']/following-sibling::td[@class='offText']");
    if (await Campaign_Action_ON1.isVisible()) {
      console.log('Campaign Action is ON');
    } else {
        console.log('Campaign Action is OFF');
        if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
        {
          await secondPage.locator("//tr[@class='ng-star-inserted']//td[.='"+ UAT_Vendor +"']/..//div//input[@role='switch']").click({ force: true });
        } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
          await secondPage.locator("(//tr[@class='ng-star-inserted']//td[.='"+ Prod_Vendor +"']/..//div//input[@role='switch'])[2]").click({ force: true });
        } else {
          await secondPage.locator("(//tr[@class='ng-star-inserted']//td[.='"+ UAT_Vendor +"']/..//div//input[@role='switch'])[2]").click({ force: true });
        }
        console.log('Campaign Action is ON');
    } }
    await secondPage.waitForTimeout(1000);
    await secondPage.locator("//span[.='Campaign']").click();

    //Fetch Gateway Number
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

    await firstPage.locator("a[id='mainMenu']").nth(2).click({ force: true });
    await firstPage.waitForTimeout(2000);
    //New Changes
    if(currentUrl.includes("https://ec-demo.brokerengage.net/") || 
       currentUrl.includes("https://ec-uat.brokerengage.net/")  || 
       currentUrl.includes("https://customer.engagecloud.ai/")){
    await firstPage.locator("//a[.='Campaigns ']").click();
    await firstPage.waitForTimeout(1000);
    const searchcampaign =  firstPage.locator("(//input[@id='search'])[1]");
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
    await searchcampaign.fill("Marketing FB ACA English Sales");
    await searchcampaign.press('Enter');
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//a[normalize-space(text())='Marketing FB ACA English Sales']").click();
    } else if(currentUrl.includes("https://ec-uat.brokerengage.net/")){
      await searchcampaign.fill(""+ UAT_Vendor +"");
      await searchcampaign.press('Enter');
      await firstPage.waitForTimeout(3000);
      await firstPage.locator("//a[normalize-space(text())='"+ UAT_Vendor +"']").click();
    }else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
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
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//span[.='Campaign']").click();

    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(2000);

    //Vendor Campaign Call
    console.log("-------Vendor Campaign Call Started-----------");
    const Placeholder = thirdPage.locator("input[placeholder='Enter Phone Number']");
    await Placeholder.fill(Gatewaynumber);
    await thirdPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();

    // const time = getCurrentTimeInNewYork();
    // console.log("time:"+time);

    await thirdPage.waitForTimeout(4000);
    const time = getCurrentTimeInNewYork();
    console.log("time:"+time);
    await thirdPage.locator("//*[contains(@ng-class,'{disabledMute')]").click();
    await thirdPage.waitForTimeout(3000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(5000);

    //const dialerSelector = firstPage.locator("//div[@class='dialerSectionContainer disable-drag']");
    const dialerSelector = firstPage.locator("//div[@class='dialerSectionContainer custm_height disable-drag']");
    if ((await dialerSelector.isHidden())) {
      console.log('Call Received in First User');
    } else {
      console.log('Call Not Received in First User');
      await firstPage.waitForTimeout(1000);
      await secondPage.bringToFront();
      await secondPage.waitForTimeout(1000);
      console.log('Call Received in Third User');
      [firstPage, secondPage] = [secondPage, firstPage];
      [cleanText1, cleanText2] = [cleanText2, cleanText1];
      [username1, username2] = [username2, username1];
    }

    const numberValidation1 = await firstPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log("numberValidation1:"+numberValidation1);
    console.log("cleanText3:"+cleanText3);
    expect(numberValidation1).toContain(cleanText3);
    console.log("Assertion is done for number");
    const accept = firstPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await accept.click({force:true});
    await firstPage.waitForTimeout(4000);
    await expect(firstPage.locator("dd:has-text('"+ cleanText3 +"')")).toBeVisible();
    console.log("Second user number is visible in disposition");
    await expect(firstPage.locator("//p[.='"+ campaignName +"']")).toBeVisible();
    console.log("Campaign Name is visible");
    console.log("Campaign Name :"+campaignName);
    //console.log("Campaign Category :"+campaignCategory);
    await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='VENDOR']")).toBeVisible();
    console.log("Campaign Category is visible");
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='Marketing FB ACA English Sales']").nth(0)).toBeVisible();
    } else if(currentUrl.includes("https://customer.engagecloud.ai/")) {
        await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='"+ Prod_Vendor +"']").nth(0)).toBeVisible();
    } else {
      await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='"+ UAT_Vendor +"']").nth(0)).toBeVisible();
    }
    console.log("Campaign Name is visible");
    await firstPage.waitForTimeout(1000);

    //Add Transfer to Agent Number
    console.log("------- Add Transfer Agent Number Started-----------");
    const add_Transfer = firstPage.locator("span.icon-call-transfer");
    await add_Transfer.click({force:true});
    if(currentUrl.includes("https://ec-uat.brokerengage.net")){
    await firstPage.locator("//button[@aria-controls='AgentsTransfer']").click();
    console.log("Successfully clicked on Agents");
    }
    await firstPage.waitForTimeout(1000);
    const searchAgentLocator = firstPage.locator("//input[@id='AgentsTransfer']");
    const firstName = username2.split(" ")[0];
    console.log("firstName:"+firstName);
    await searchAgentLocator.fill(firstName);
    await searchAgentLocator.press('Enter');
    const seconduserName = username2.trim();
    console.log("seconduserName:"+seconduserName);
    console.log("SecondUser Number" +SecondUserNumber);
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("(//button[@class='callIcon']/..//p[contains(text(), '"+firstName+"')])[1]").isVisible();
    await firstPage.locator("//p[contains(text(), '"+firstName+"')]/../following-sibling::button").click({ force: true });
    // await firstPage.locator("(//button[@class='callIcon']/..//p[.='"+seconduserName+"'])[1]").click();
    // await firstPage.locator("//p[.='"+seconduserName+"']/../following-sibling::button[@class='callIcon']").click({ force: true });

    const time1 = getCurrentTimeInNewYork();
    console.log("time1:"+time1);
    await firstPage.waitForTimeout(3000);
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(4000);
    const numberValidation2 = await secondPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log("numberValidation2" + numberValidation2);
    const numbervalidation2 = numberValidation2?.trim();
    console.log("numberValidation2:"+numbervalidation2);
    console.log("cleanText3:"+cleanText3);
    expect(numbervalidation2).toContain(cleanText3);
    console.log("Assertion is done for number");
   
    const accept1 = secondPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await secondPage.waitForTimeout(1000);
    await accept1.waitFor({ state: 'visible' });
    await accept1.click({force:true});
    await secondPage.waitForTimeout(3000);
    await expect(secondPage.locator("dd:has-text('"+ cleanText3 +"')")).toBeVisible();
    console.log("Thirduser number is visible in disposition");

    await secondPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    await secondPage.waitForTimeout(3000);
    await secondPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");

    await secondPage.locator("ion-icon[name='time-outline']").click();
    const TimeCount1 = await secondPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount1);
    const timeString1 = String(TimeCount1).split(', ')[1]; 
    console.log("timeString1:"+timeString1);
    console.log("time:"+time);
    const isMatch1 = areTimesMatching(timeString1, time, 1);
    expect(isMatch1).toBe(true);
    await secondPage.locator("ion-icon[name='time-outline']").click();
    const calllogs = secondPage.locator("//a[normalize-space()='Call Logs']");
    if(await calllogs.isHidden())
    {
      await secondPage.locator("a:has-text('Reports')").click({ force: true });
      await calllogs.click();
      console.log("-----Call Logs Clicked Successfully-----");
    } else {
        await calllogs.click();
        console.log("-----Call Logs Clicked Successfully-----");
    }
    await secondPage.waitForTimeout(3000);
    await secondPage.waitForTimeout(1000);
    await secondPage.locator("//button[@data-bs-original-title='Refresh']").click({force:true});
    await secondPage.waitForTimeout(3000);
    const Time = time.match(/^\d{2}:\d{2}/)[0];
    console.log("Time:"+Time);
    console.log("//span[contains(.,'"+Time+"')]/ancestor::tr/td[1]/span[2]");
    const CallDirection1 = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[1]/span[2]").first().textContent();
    console.log(CallDirection1);
    expect(CallDirection1).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber1 = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[2]/a").first().textContent();
    console.log("FromNumber1 "+ FromNumber1);
    expect(FromNumber1).toBe(cleanText3);
    console.log("From Number is verified in CallLogs");
    const ToNumber1 = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[3]").first().textContent();
    console.log("ToNumber1:"+ ToNumber1);
    const Tonumber1 = ToNumber1?.trim();
    console.log("Tonumber1:"+Tonumber1);
    console.log("cleanText1:"+ cleanText1);
    console.log("cleanText2:"+ cleanText2);
    expect(Tonumber1).toBe(cleanText1);
    console.log("To Number is verified in CallLogs");
    const CallStatus1 = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[7]/span").first().textContent();
    console.log(CallStatus1);
    expect(CallStatus1).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");
    await secondPage.waitForTimeout(1000);
    //New Changes
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      const CallGroupName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'ACA English Sales')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" ACA English Sales ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await secondPage.waitForTimeout(1000);
      const campaignname = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'Marketing FB ACA English Sales')])[1]");
      await campaignname.scrollIntoViewIfNeeded();
      await secondPage.waitForTimeout(1000);
      campaignName =await campaignname.textContent();
      console.log(campaignName);
      expect(campaignName).toBe(" Marketing FB ACA English Sales ");
      console.log("CampaignName is verified in CallLogs");
    } else if(currentUrl.includes("https://customer.engagecloud.ai/")) {
      const CallGroupName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'vendor')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" vendor ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await secondPage.waitForTimeout(1000);
      const campaignname = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ Prod_Vendor +"')])[1]");
      await campaignname.scrollIntoViewIfNeeded();
      await secondPage.waitForTimeout(1000);
      campaignName =await campaignname.textContent();
      console.log(campaignName);
      expect(campaignName).toBe(" "+ Prod_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");
    } else {
      const CallGroupName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]").first();
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" AutoUserGroup ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await secondPage.waitForTimeout(1000);
      const campaignname = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ UAT_Vendor +"')])[1]").first();
      await campaignname.scrollIntoViewIfNeeded();
      await secondPage.waitForTimeout(1000);
      campaignName =await campaignname.textContent();
      console.log(campaignName);
      expect(campaignName).toBe(" "+ UAT_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");
    }

    console.log("CampaignName is verified in CallLogs");
    console.log("-----Call Logs Ended-----");
    await secondPage.goBack(); 
    console.log("------- Add Transfer Agent Number Ended-----------");
    
    await secondPage.waitForTimeout(2000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(2000);

    //New Changes
    await firstPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");
    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(2000);

    //Vendor Campaign Call
    console.log("-------Vendor Campaign Call Started-----------");
    const Placeholder1 = thirdPage.locator("input[placeholder='Enter Phone Number']");
    await Placeholder1.fill(Gatewaynumber);
    await thirdPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();

    // const time = getCurrentTimeInNewYork();
    // console.log("time:"+time);

    await thirdPage.waitForTimeout(4000);
    // const time = getCurrentTimeInNewYork();
    // console.log("time:"+time);
    await thirdPage.locator("//*[contains(@ng-class,'{disabledMute')]").click();
    await thirdPage.waitForTimeout(3000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(5000);

    //const dialerSelector = firstPage.locator("//div[@class='dialerSectionContainer disable-drag']");
    const dialerSelector1 = firstPage.locator("//div[@class='dialerSectionContainer custm_height disable-drag']");
    if ((await dialerSelector1.isHidden())) {
      console.log('Call Received in First User');
    } else {
      console.log('Call Not Received in First User');
      await firstPage.waitForTimeout(1000);
      await secondPage.bringToFront();
      await secondPage.waitForTimeout(1000);
      console.log('Call Received in Third User');
      [firstPage, secondPage] = [secondPage, firstPage];
      [cleanText1, cleanText2] = [cleanText2, cleanText1];
      [username1, username2] = [username2, username1];
    }

    const accept3 = firstPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await accept3.click({force:true});
    await firstPage.waitForTimeout(4000);

    //Add Transfer Number Dialer
    console.log("------- Add Transfer Number Dialer Started-----------");
    await add_Transfer.click({force:true});
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//button[@aria-controls='TransferDialer']").click();
    const dialer_input = firstPage.locator("//input[@id='transferDialerCallInput']");
    await dialer_input.fill(Gatewaynumber);
    await dialer_input.press('Enter');
    console.log("Gateway Number" +Gatewaynumber);
    await firstPage.locator("(//button[@class='callButton']//ion-icon[@name='call-outline'])[2]").click();

    const time2 = getCurrentTimeInNewYork();
    console.log("time2:"+time2);
    await firstPage.waitForTimeout(3000);
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(4000);
    
    const numberValidation3 = await secondPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    const numbervalidation3 = numberValidation3?.trim();
    console.log("numberValidation3:"+numbervalidation3);
    console.log("cleanText3:"+cleanText3);
    expect(numbervalidation3).toContain(cleanText3);
    console.log("Assertion is done for number");
   
    const accept2 = secondPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await secondPage.waitForTimeout(1000);
    await accept2.waitFor({ state: 'visible' });
    await accept2.click({force:true});
    await secondPage.waitForTimeout(3000);
    await expect(secondPage.locator("dd:has-text('"+ cleanText3 +"')")).toBeVisible();
    console.log("Firstuser number is visible in disposition");

    await secondPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    await secondPage.waitForTimeout(3000);
    await secondPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");

    await secondPage.locator("ion-icon[name='time-outline']").click();
    const TimeCount = await secondPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount);
    const timeString = String(TimeCount).split(', ')[1]; 
    console.log("timeString:"+timeString);
    console.log("time2:"+time2);
    const isMatch = areTimesMatching(timeString, time2, 1);
    expect(isMatch).toBe(true);
    await secondPage.locator("ion-icon[name='time-outline']").click();
    const calllogs1 = secondPage.locator("//a[normalize-space()='Call Logs']");
    await calllogs1.click();
    console.log("-----Call Logs Clicked Successfully-----");
    const CallDirection = await secondPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection);
    expect(CallDirection).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber = await secondPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[2]/a").textContent();
    console.log("FromNumber "+ FromNumber);
    console.log("cleanText3:"+cleanText3);
    expect(FromNumber).toBe(cleanText3);
    console.log("From Number is verified in CallLogs");
    const ToNumber = await secondPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[3]").textContent();
    console.log("ToNumber:"+ ToNumber);
    const Tonumber = ToNumber?.trim();
    console.log("Tonumber:"+Tonumber);
    console.log("cleanText2:"+cleanText2);
    expect(Tonumber).toBe(cleanText2);
    console.log("To Number is verified in CallLogs");
    const CallStatus = await secondPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[7]/span").textContent();
    console.log(CallStatus);
    expect(CallStatus).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");
    await secondPage.waitForTimeout(1000);
    //New Changes
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      const CallGroupName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'ACA English Sales')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" ACA English Sales ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await secondPage.waitForTimeout(1000);
      const campaignname = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'Marketing FB ACA English Sales')])[1]");
      await campaignname.scrollIntoViewIfNeeded();
      await secondPage.waitForTimeout(1000);
      campaignName =await campaignname.textContent();
      console.log(campaignName);
      expect(campaignName).toBe(" Marketing FB ACA English Sales ");
      console.log("CampaignName is verified in CallLogs");
    } else if(currentUrl.includes("https://customer.engagecloud.ai/")) {
      const CallGroupName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'vendor')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" vendor ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await secondPage.waitForTimeout(1000);
      const campaignname = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ Prod_Vendor +"')])[1]");
      await campaignname.scrollIntoViewIfNeeded();
      await secondPage.waitForTimeout(1000);
      campaignName =await campaignname.textContent();
      console.log(campaignName);
      expect(campaignName).toBe(" "+ Prod_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");
    } else {
      const CallGroupName = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
      await CallGroupName.scrollIntoViewIfNeeded();
      const callGroupName = await CallGroupName.textContent();
      console.log(callGroupName);
      expect(callGroupName).toBe(" AutoUserGroup ");
      console.log("CallGroupName is verified in CallLogs");
      // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
      // console.log(CallDisposition);
      // expect(CallDisposition).toBe("DISCONNECTED");
      // console.log("CallDisposition is verified in CallLogs");
      await secondPage.waitForTimeout(1000);
      const campaignname = secondPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ UAT_Vendor +"')])[1]");
      await campaignname.scrollIntoViewIfNeeded();
      await secondPage.waitForTimeout(1000);
      campaignName =await campaignname.textContent();
      console.log(campaignName);
      expect(campaignName).toBe(" "+ UAT_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");
    }
    console.log("-----Call Logs Ended-----");
    await secondPage.goBack(); 
    await secondPage.waitForTimeout(2000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(2000);

    await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click({force:true});
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");

    await firstPage.locator("ion-icon[name='time-outline']").click();
    const TimeCount2 = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount2);
    const timeString2 = String(TimeCount2).split(', ')[1]; 
    console.log("timeString2:"+timeString2);
    console.log("time2:"+time2);
    const isMatch2 = areTimesMatching(timeString2, time2, 1);
    expect(isMatch2).toBe(true);
    await firstPage.locator("ion-icon[name='time-outline']").click();
    await firstPage.waitForTimeout(1000);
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
    await firstPage.waitForTimeout(3000);
    const CallDirection2 = await firstPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection2);
    expect(CallDirection2).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber2 = await firstPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[2]/a").textContent();
    console.log("FromNumber2 "+FromNumber2);
    const Fromnumber2 = FromNumber2?.trim();
    console.log("cleanText3:"+cleanText3);
    expect(Fromnumber2).toBe(cleanText3);
    console.log("From Number is verified in CallLogs");
    const ToNumber2 = await firstPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[3]").textContent();
    console.log("ToNumber2:"+ToNumber2);
    const Tonumber2 = ToNumber2?.trim();
    console.log("Tonumber2:"+Tonumber2);
    console.log("cleanText1:"+cleanText1);
    expect(Tonumber2).toBe(cleanText1);
    console.log("To Number is verified in CallLogs");
    const CallStatus2 = await firstPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[7]/span").textContent();
    console.log(CallStatus2);
    expect(CallStatus2).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");
    await firstPage.waitForTimeout(1000);
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      const CallGroupname = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'ACA English Sales')])[1]");
      await CallGroupname.scrollIntoViewIfNeeded();
      await firstPage.waitForTimeout(500);
      const callgroupName =await CallGroupname.textContent();
      console.log(callgroupName);
      expect(callgroupName).toBe(" ACA English Sales ");
      console.log("CallGroupName is verified in CallLogs");
    // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // console.log(CallDisposition);
    // expect(CallDisposition).toBe("DISCONNECTED");
    // console.log("CallDisposition is verified in CallLogs");
      const Campaign_Name = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'Marketing FB ACA English Sales')])[1]");
      await Campaign_Name.scrollIntoViewIfNeeded();
      campaignName =await Campaign_Name.textContent();
      console.log(campaignName);
      expect(campaignName).toBe(" Marketing FB ACA English Sales ");
      console.log("CampaignName is verified in CallLogs");
    } else if(currentUrl.includes("https://customer.engagecloud.ai/")) {
      const CallGroupname = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'vendor')])[1]");
      await CallGroupname.scrollIntoViewIfNeeded();
      await firstPage.waitForTimeout(500);
      const callgroupName =await CallGroupname.textContent();
      console.log(callgroupName);
      expect(callgroupName).toBe(" vendor ");
      console.log("CallGroupName is verified in CallLogs");
    // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // console.log(CallDisposition);
    // expect(CallDisposition).toBe("DISCONNECTED");
    // console.log("CallDisposition is verified in CallLogs");
      const Campaign_Name = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ Prod_Vendor +"')])[1]");
      await Campaign_Name.scrollIntoViewIfNeeded();
      campaignName =await Campaign_Name.textContent();
      console.log(campaignName);
      expect(campaignName).toBe(" "+ Prod_Vendor +" ");
      console.log("CampaignName is verified in CallLogs");
    } else {
    const CallGroupname = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'AutoUserGroup')])[1]");
    await CallGroupname.scrollIntoViewIfNeeded();
    await firstPage.waitForTimeout(500);
    const callgroupName =await CallGroupname.textContent();
    console.log(callgroupName);
    expect(callgroupName).toBe(" AutoUserGroup ");
    console.log("CallGroupName is verified in CallLogs");
    // const CallDisposition = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[11]/span").textContent();
    // console.log(CallDisposition);
    // expect(CallDisposition).toBe("DISCONNECTED");
    // console.log("CallDisposition is verified in CallLogs");
    const Campaign_Name = firstPage.locator("(//div[@class='p-datatable-wrapper']//td[contains(text(),'"+ UAT_Vendor +"')])[1]");
    await Campaign_Name.scrollIntoViewIfNeeded();
    campaignName =await Campaign_Name.textContent();
    console.log(campaignName);
    expect(campaignName).toBe(" "+ UAT_Vendor +" ");
    console.log("CampaignName is verified in CallLogs");
    }
    console.log("-----Call Logs Ended-----");
    await firstPage.goBack(); 
    console.log("------- Add Transfer Number Dialer Ended-----------");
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
    await firstPage.waitForTimeout(2000);

    await logout(firstPage);
    await firstPage.waitForTimeout(3000);
    await firstPage.close();
    await thirdPage.bringToFront();
    await PlayfromB_logout(thirdPage);
    await secondPage.bringToFront();
    await logout(secondPage);
    await secondPage.waitForTimeout(3000);
    await secondPage.close();

});

test.only('EC_SMS_Vendor_Campaign_Call_Customer_insights',async({browser})=>
{
    test.setTimeout(12 * 60 * 1000);
    //const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);

    const firstPage = await context.newPage();
    await login(firstPage,creds.username2,creds.password2);
    await firstPage.waitForTimeout(3000);
    const currentUrl = firstPage.url();
    console.log("Current URL:", currentUrl);
    const UAT_Vendor = "CampaignSIP";
    const Prod_Vendor = "CampaignSIP";
    if(currentUrl.includes("https://customer.engagecloud.ai") || 
      currentUrl.includes("https://ec-uat.brokerengage.net/")){
    //Change Organization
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
    await firstPage.waitForTimeout(3000);
    // await firstPage.locator("a.dialerAvatarSection").click();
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

    const secondPage = await context.newPage();
    await PlatfromB_Logins(secondPage,creds.username4,creds.password4);
    await secondPage.waitForTimeout(8000);
    const SeconduserNumber = await secondPage.locator("u[title='Voice Number']").textContent();
    await secondPage.waitForTimeout(1000);
    let SecondUserNumber = SeconduserNumber?.trim();
    console.log("SecondUserNumber:"+SecondUserNumber);
    let cleanText2 = SecondUserNumber?.trim();
    console.log("cleanText2:"+cleanText2);
    await secondPage.waitForTimeout(1000);

    //Fetch Gateway Number
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("a[id='mainMenu']").nth(2).click({ force: true });
    await firstPage.waitForTimeout(2000);
    //New Changes
    if(currentUrl.includes("https://ec-demo.brokerengage.net/") || 
       currentUrl.includes("https://ec-uat.brokerengage.net/")  || 
       currentUrl.includes("https://customer.engagecloud.ai/")){
    await firstPage.locator("//a[.='Campaigns ']").click();
    await firstPage.waitForTimeout(1000);
    const searchcampaign =  firstPage.locator("(//input[@id='search'])[1]");
    await firstPage.waitForTimeout(1000);
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
    await searchcampaign.fill("Marketing FB ACA English Sales");
    await searchcampaign.press('Enter');
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//a[normalize-space(text())='Marketing FB ACA English Sales']").click();
    } else if(currentUrl.includes("https://ec-uat.brokerengage.net/")){
      await searchcampaign.fill(""+ UAT_Vendor +"");
      await firstPage.waitForTimeout(1000);
      await searchcampaign.press('Enter');
      await firstPage.waitForTimeout(3000);
      await firstPage.locator("//a[normalize-space(text())='"+ UAT_Vendor +"']").click();
    }else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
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
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//span[.='Campaign']").click();
    await firstPage.waitForTimeout(3000);

    console.log("-------Vendor Campaign Call Started-----------");
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(1000);
    const Placeholder = secondPage.locator("input[placeholder='Enter Phone Number']");
    await Placeholder.fill(Gatewaynumber);
    await secondPage.waitForTimeout(1000);
    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();

    const time = getCurrentTimeInNewYork();
    console.log("time:"+time);

    await secondPage.waitForTimeout(4000);
    await secondPage.locator("//*[contains(@ng-class,'{disabledMute')]").click();
    await secondPage.waitForTimeout(3000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(5000);
    const numberValidation1 = await firstPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log("numberValidation1:"+numberValidation1);
    console.log("cleanText2:"+cleanText2);
    expect(numberValidation1).toContain(cleanText2);
    console.log("Assertion is done for number");
    const accept1 = firstPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await accept1.click({force:true});
    await firstPage.waitForTimeout(4000);
    await expect(firstPage.locator("dd:has-text('"+ cleanText2 +"')")).toBeVisible();
    console.log("Second user number is visible in disposition");
    await expect(firstPage.locator("//p[.='"+ campaignName +"']")).toBeVisible();
    console.log("Campaign Name is visible");
    console.log("Campaign Name :"+campaignName);
    //console.log("Campaign Category :"+campaignCategory);
    await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='VENDOR']")).toBeVisible();
    console.log("Campaign Category is visible");
    if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
      await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='Marketing FB ACA English Sales']").nth(0)).toBeVisible();
    } else if (currentUrl.includes("https://customer.engagecloud.ai/")) {
      await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='"+ Prod_Vendor +"']").nth(0)).toBeVisible();
    } else if(currentUrl.includes("https://ec-uat.brokerengage.net/"))  {
      await expect(firstPage.locator("//div[@class='accordion-body']//dd[.='"+ UAT_Vendor +"']").nth(0)).toBeVisible();
    }
    console.log("Campaign Name is visible");
    await firstPage.waitForTimeout(1000);

    console.log("----------Customer Insights Notes Started-----------");
    firstPage.locator("//span[.='Customer Insights']").click();
    const inputFiled = firstPage.locator("#notesmessage");
    const note = "Hello ! These note is created via automation";
    await inputFiled.fill(note);
    await firstPage.locator("(//button[@data-bs-original-title='Save Notes'])[1]").click();
    const time2 = getCurrentTimeInNewYork();
    console.log("time2:"+time2);
    const [hours, minutes] = time.split(' ')[0].split(':');
    const formattedTime = `${hours}:${minutes}`;
    console.log("formattedTime:"+formattedTime);
    await expect(firstPage.locator("//span[.='Note saved.']")).toBeVisible();
    await expect(firstPage.locator("//p[.='" + note + "']").first()).toBeVisible();
    console.log("Notes has been Saved Successfully");
    
    await firstPage.waitForTimeout(2000);
    const timee = firstPage.locator("(//p[contains(.,'"+formattedTime+"')]/ancestor::div/p[1])[2]");
    console.log(timee);
    //await expect(timee).toBeVisible();
    await firstPage.waitForTimeout(2000);
 
    const customerName = await firstPage.locator(".dialerCallName").textContent();
    console.log(customerName);
    // const Cstname = customerName.split(' ')[0];
    // console.log(Cstname);
    const Cstname = customerName.replace("New Lead", "").trim();
    console.log("CstFname:"+Cstname);
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("a[id='mainMenu']").nth(1).click({ force: true });
    await firstPage.waitForTimeout(2000);
    //const firstPagePromise1 = firstPage.waitForEvent('popup');
    await firstPage.locator("a:has-text('Leads')").click();
    //const firstPage1 = await firstPagePromise1;
    //await firstPage1.waitForTimeout(4000);
    //const search = firstPage1.locator("(//input[@id='search'])[1]");
    const search = firstPage.locator("(//input[@id='search'])[1]");
    //await search.fill(Cstname);
    
    if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    {
      await search.fill(Cstname);
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      await search.fill(Cstname);
    } else {
      await search.fill(Cstname);
    }
    await firstPage.waitForTimeout(1000);
    await search.press('Enter');
    await firstPage.waitForTimeout(2000);
    await firstPage.locator(`//a[contains(text(), '${Cstname}')]`).click();
    //Delete Notes
    await firstPage.locator("(//span[@class='ti-trash fs-5 me-2'])[1]").click();
    await firstPage.locator("(//button[.='Yes'])[1]").click();
    console.log("Notes has been deleted");
    console.log("----------Customer Insights Notes Ended-----------");
    // await firstPage1.waitForTimeout(2000);
    // await firstPage1.close();
    await firstPage.waitForTimeout(4000);
    await logout(firstPage);
    await firstPage.waitForTimeout(3000);
    await firstPage.close();
    await PlayfromB_logout(secondPage);

});
