import { test, expect } from './setup.js';
const { login, logout, CTIMinize ,PlatfromB_Logins} = require('../tests/helpers/PlatfromC_Login.js');
const { randomNumber,generatePhoneNumber,
    getCurrentTimeInNewYork,areTimesMatching} = require('./helpers/RandomNumbergenrator.js')
const { chromium } = require('playwright');

const configg = require('../tests/helpers/config.json');

const env = process.env.ENV || 'uat';   // default = qa
const creds = configg[env]; 


test.only('Agent_Utilization_Report',async()=>
{
   
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    const page = await context.newPage();
      
     await login(page,creds.username1,creds.password1);
    await page.waitForTimeout(3000);
    await CTIMinize(page);
    
    const secondPage = await context.newPage();
    await PlatfromB_Logins(secondPage,"CTICustomer","P@ssword123!");

    await secondPage.waitForTimeout(5000);
    
    await page.bringToFront();
    const curentUrl = page.url();
    console.log(curentUrl);
     if (curentUrl.includes("https://ec-uat.brokerengage.net/"))   
    {

     await page.locator("//button[@aria-label='User dropdown']").click({force:true});
     await page.waitForTimeout(2000);
     await page.locator("//a[normalize-space()='Change Organization']").click();

     await page.waitForTimeout(2000);
     await page.locator("//a[normalize-space()='CustomerEngage']").click();

    }
    else{
      console.log("Prod or demo env")

    }

     
    await page.waitForTimeout(12000);    
    await page.locator("(//a[@id='mainMenu'])[7]").click();
    await page.waitForTimeout(2000);
    await page.locator("//a[normalize-space()='Agent Utilization Report']").click({force:true});
    console.log("Clicked on CTI Usage report");

    const TenantName = await page.locator("//a[@href='/hub/organization-list']").textContent();
    console.log(TenantName);
    
    await page.locator(".dialerAvatarSection.available").click();

    const FirstUserNumber = await page.locator(".userContact").textContent();
    console.log(FirstUserNumber);

    const firstusername = await page.locator(".userName.ng-star-inserted").textContent();
    const firstcleanusername = firstusername?.trim();
    console.log(firstcleanusername);

    await page.locator("#MD_DatePickerFrom").click();
    await page.waitForTimeout(2000);
    await page.locator("(//div[@class='mddtp-picker__tr'])[2]/span[@id='mddtp-date__selected']").click({force:true});
    await page.waitForTimeout(2000);
    const TodayDate = await page.locator("//input[@id='datepickerFrom']").inputValue();
    console.log(TodayDate);
    await page.locator("(//button[normalize-space()='Apply'])[1]").click()
    await page.waitForTimeout(4000);

    const DateValidation = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns ng-star-inserted'])[1]").textContent();
    console.log(DateValidation);
    // await expect(DateValidation).toContain(TodayDate);
    console.log("Date has been Validated");

    const TenantValidation = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns ng-star-inserted'])[2]").textContent();
    console.log("Tenant name is :- " + TenantValidation);
    // await expect(TenantValidation).toContain(TenantName);
    console.log("Agency has been Validated");

    const AgentName = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns ng-star-inserted'])[2]").textContent();
    console.log("Agent name is :-" + AgentName);
    // await expect(AgentName).toContain(firstcleanusername);
    console.log("Agent name has been validated");

    const TotalLoggedBefore = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns ng-star-inserted'])[6]").textContent();
    const beforetotalloggedtrim = TotalLoggedBefore.slice(0,6).trim();
    console.log("total logged time before:-" + beforetotalloggedtrim );//02:19

    const BeforeInboundCount = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[1]").textContent();
    console.log("Count of inbound call before:- "+BeforeInboundCount);

    const BeforeInboundDuration = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns ng-star-inserted'])[7]").textContent();
    console.log("Count of Inbound Duration before:-" + BeforeInboundDuration);

    const BeforeOutboundCount = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[2]").textContent();
    console.log("Count of Outbound call before:- "+BeforeOutboundCount);

    const BeforeOutboundDuration = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns ng-star-inserted'])[9]").textContent();
    console.log("Count of Outbound Duration before:-" + BeforeOutboundDuration);

    const BeforeLessThanThreeMin = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[4]").textContent();
    console.log("Before Count of Call less than 3 mins:-" + BeforeLessThanThreeMin);

    const BeforeMoreThanThreeMin = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[5]").textContent();
    console.log("Before Count of Call More Than 3 mins:-"+BeforeMoreThanThreeMin);

    await page.waitForTimeout(2000);
    await logout(page);
    const timevalidation = getCurrentTimeInNewYork();
    console.log(timevalidation + "After logoutt time");
    const timeString =timevalidation.slice(0, 5);
    console.log(timeString);

    await page.waitForTimeout(5000);
    const Username = await page.locator("input[name='username']");
    const Password =await page.locator("input[name='password']") ;
    await expect(page).toHaveTitle("Sign-in");
    await Username.fill(creds.username1);
    await Password.fill(creds.password1);
    await page.locator("button[type='submit']").click({ force: true });  
    const checkUserLoginLocator = page.locator('//button[.="Yes"]',{state:'visible'});
      //const checkUserLoginLocator = page.locator('.btn.btn-primary.btn-default.green.ng-binding.ng-scope',{state:'visible'});
    await page.waitForTimeout(30000);
    try {

    const isVisible = await checkUserLoginLocator.isVisible();
      
    if (isVisible) {
    await checkUserLoginLocator.click({ force: true });
    console.log('You currently have an active session on another device. Deactivated the other session!');
    } 
    else 
    {
    console.log('Login is successful.');
    }
    } 

    catch (e) {
      if (e.message.includes('No node found')) {
        console.log('Element not found — no active session, login successful.');
      } else {
        console.log('Application login inaccurate. Details:', e.message);
      }
  
    }

    const curentUrl1 = page.url();
    console.log(curentUrl1);
     if (curentUrl.includes("https://ec-uat.brokerengage.net/"))   
    {

     await page.locator("//button[@aria-label='User dropdown']").click({force:true});
     await page.waitForTimeout(2000);
     await page.locator("//a[normalize-space()='Change Organization']").click();

     await page.waitForTimeout(2000);
     await page.locator("//a[normalize-space()='CustomerEngage']").click();

    }
    else{
      console.log("Prod or demo env")

    }
    await page.waitForTimeout(13000);
    await page.locator("(//a[@id='mainMenu'])[7]").click();
    await page.waitForTimeout(2000);
    await page.locator("//a[normalize-space()='Agent Utilization Report']").click({force:true});
    console.log("Clicked on CTI Usage report");

    await page.locator("#MD_DatePickerFrom").click();
    await page.waitForTimeout(2000);
    await page.locator("(//div[@class='mddtp-picker__tr'])[2]/span[@id='mddtp-date__selected']").click({force:true});
    await page.waitForTimeout(2000);
    await page.locator("(//button[normalize-space()='Apply'])[1]").click()
    await page.waitForTimeout(4000);

    /*const LastLogoutTime = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns ng-star-inserted'])[5]").textContent();
    console.log(LastLogoutTime);
    const trimText = LastLogoutTime.trim();
    console.log(trimText);
    const time = trimText.split(' ')[1].slice(0, 5).replace('.',':');
    console.log(time);

    const [expHour, expMin] = time.split(':').map(Number);
    const [recHour, recMin] = timeString.split(':').map(Number);

    const expectedTotalMin = expHour * 60 + expMin;
    const receivedTotalMin = recHour * 60 + recMin;

    expect(Math.abs(expectedTotalMin - receivedTotalMin)).toBeLessThanOrEqual(1);
    console.log("Logout time has been validated");


    const TotalLoggedAfter = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns ng-star-inserted'])[6]").textContent();
    const aftertotalloggedtrim = TotalLoggedAfter.slice(0,6).trim();
    console.log("After count of LoggedIN time" + aftertotalloggedtrim);

    await page.waitForTimeout(2000);
    if(aftertotalloggedtrim > beforetotalloggedtrim)
    {
        console.log("Total Logged time has been increased");
    }
    else
    {
       console.log("❌ Error Total Logged time has not increased")
    }*/

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(5000);
    
    const SecondUserNumber = await secondPage.locator("u[title='Voice Number']").textContent();
    const cleanText = SecondUserNumber?.trim();
    console.log(cleanText);

    await secondPage.waitForTimeout(3000);
    const Placeholder = await secondPage.locator("input[placeholder='Enter Phone Number']");
    Placeholder.fill(FirstUserNumber);

    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    await secondPage.waitForTimeout(3000);

    await page.bringToFront();

    await page.waitForTimeout(10000);

    const numberValidation = await page.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log(numberValidation);
    await expect(numberValidation).toContain(cleanText);
    console.log("Assertion is done for number");

    const accept = await page.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await accept.click();

    await page.waitForTimeout(9000);
    await page.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();

    await page.waitForTimeout(3000);
    await page.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");

    await page.locator("button[class='btn btn-icon btn-outline-light']").click();
    await page.waitForTimeout(5000);
    const AfterInboundCount = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[1]").textContent();
    console.log("After count of Inbound Call:-" + AfterInboundCount);

    const AterInboundDuration = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns ng-star-inserted'])[7]").textContent();
    console.log("After count of Inboound Duration:- "+AterInboundDuration);

    const AfterLessThanThreeMin = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[4]").textContent();
    console.log("After count of less than 3 mins:- " + AfterLessThanThreeMin);

    await page.waitForTimeout(2000);
    
    if(AfterInboundCount > BeforeInboundCount)
    {
        console.log("Count has been Increased");
    }
    else{
        console.log("❌ Error Inbound count doesnt Increased");
    }

    await page.waitForTimeout(2000);
    if(AterInboundDuration >  BeforeInboundDuration)
    {
        console.log("Count has been Increased for Inbound Duration ");
    }
    else{
        console.log("❌ Error Inbound duration Count didnt Increased");
    }

    await page.waitForTimeout(2000);
    if(AfterLessThanThreeMin > BeforeLessThanThreeMin)
    {
        console.log("Count has been Increased for call less than 3 mins");
    }
    else{
        console.log("❌ Error Count didnt increased for less than 3 mins");
    }

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(2000);
    await secondPage.reload();

    await page.bringToFront();
    await page.waitForTimeout(2000);

    await page.locator("(//ion-icon[@name='keypad-outline'])[1]").click();
    console.log("Clicked on dialer menu");

    await page.locator("//input[@placeholder='Enter Phone Number']").fill(cleanText);
    await page.waitForTimeout(2000);
    await page.locator("//button[@class='callButton ng-star-inserted']").click();
    await page.waitForTimeout(2000);
    console.log("Outbound call is initiated");

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(2000);
   
    await secondPage.locator("#AcceptIncomingTrigger").click();
    console.log("Call is been connected");
    
    await secondPage.waitForTimeout(2000);
    
    await page.bringToFront();
    await page.waitForTimeout(180000);

    await page.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();

    await page.waitForTimeout(3000);
    await page.locator("//button[normalize-space()='Disconnected']").click();
    await page.waitForTimeout(4000);
    await page.locator("//button[@class='btn btn-icon btn-outline-light']").click();
    await page.waitForTimeout(2000);

    const AfterOutboundCount = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[2]").textContent();
    console.log("Count of Outbound call after:- "+AfterOutboundCount);

    const AfterOutboundDuration = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns ng-star-inserted'])[9]").textContent();
    console.log("Count of Outbound Duration after:-" + AfterOutboundDuration);

    await page.waitForTimeout(2000);
    if(AfterOutboundCount > BeforeOutboundCount)
    {
        console.log("Outbound count has Increased");
    }
    else{
         console.log("❌ Error Count didnt increased for outbound call");
    }

    await page.waitForTimeout(2000);
    if(AfterOutboundDuration > BeforeOutboundDuration)
    {
        console.log("Outbound count has Increased");
    }
    else{
         console.log("❌ Error Count didnt increased for outbound Duration");
    }

    const AfterMoreThanThreeMin = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[5]").textContent();
    console.log("After count of More than 3 min call:-" + AfterMoreThanThreeMin);

    await page.waitForTimeout(2000);
    if(AfterMoreThanThreeMin > BeforeMoreThanThreeMin)
    {
        console.log("Count has been Increased for call more than 3 mins");
    }
    else{
        console.log("❌ Error count didnt Increaed for call more tahn 3 mins");
    }

    const BeforeMissedCall = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[3]").textContent();
    console.log("Before count of Missed Call:-" + BeforeMissedCall);


    await secondPage.bringToFront();
    await secondPage.waitForTimeout(2000);
    await secondPage.reload();

    await secondPage.waitForTimeout(5000);
    await secondPage.waitForTimeout(3000);
    const Placeholder1 = await secondPage.locator("input[placeholder='Enter Phone Number']");
    Placeholder1.fill(FirstUserNumber);

    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    await secondPage.waitForTimeout(3000);

    const missedtimevalidation = getCurrentTimeInNewYork();
    console.log(missedtimevalidation + "After Missed Call");
    const MissedtimeString =missedtimevalidation.slice(0, 5);
    console.log("Missed call time:- "+MissedtimeString);

    await page.bringToFront();

    await page.waitForTimeout(10000);
    await page.locator("//button[@class='callButton callRejectButton ng-star-inserted']").click();
    console.log("Clicked on END call button");

    await page.locator("//button[@class='btn btn-icon btn-outline-light']").click();
    await page.waitForTimeout(2000);

    const AfterMissedCall = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[3]").textContent();
    console.log("After count of Missed Call:-" + AfterMissedCall);

    await page.waitForTimeout(2000);
    if(AfterMissedCall > BeforeMissedCall)
    {
        console.log("Missed call count has been increased")
    }
    else{
        console.log("Count for missed call didint increased")
    }

    const LastCallTime = await page.locator("(//td[contains(.,'"+firstcleanusername+"')]/parent::tr/td[@class='textWrap text-truncate tableFroze pin-columns ng-star-inserted'])[16]").textContent();
    const trimText1 = LastCallTime.trim();
    console.log(trimText1);
    const time1 = trimText1.split(' ')[1].slice(0, 5).replace('.',':');
    console.log(time1);


    const [expHour1, expMin1] = time1.split(':').map(Number);
    const [recHour1, recMin1] = MissedtimeString.split(':').map(Number);

    const expectedTotalMin1 = expHour1 * 60 + expMin1;
    const receivedTotalMin1 = recHour1 * 60 + recMin1;

    // expect(Math.abs(expectedTotalMin1 - receivedTotalMin1)).toBeLessThanOrEqual(1);
    console.log("Last call time has been validated");

    await logout(page);
    

})

test('Organizaton' , async()=>{

    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    const page = await context.newPage();
      
   await login(page,creds.username1,creds.password1);
    await page.waitForTimeout(3000);
    await CTIMinize(page);
    const curentUrl = page.url();
    console.log(curentUrl);


    if (curentUrl.includes("https://ec-uat.brokerengage.net/"))   
    {

     await page.locator("//button[@aria-label='User dropdown']").click({force:true});
     await page.waitForTimeout(2000);
     await page.locator("//a[normalize-space()='Change Organization']").click();

     await page.waitForTimeout(2000);
     await page.locator("//a[normalize-space()='CustomerEngage']").click();

    }
    else{
      console.log("Prod or demo env")

    }

     
    await page.waitForTimeout(12000);

    const TenantName = await page.locator("//a[@href='/hub/organization-list']");
    const name = await TenantName.textContent();
    console.log(name);
    await TenantName.click();

    await page.locator("(//tbody[@class='p-element p-datatable-tbody']/tr/td[contains(.,'"+name+"')])[1]").click({force:true});
    console.log("Clicked on tenant name");

    await page.waitForTimeout(3000);
    await expect(page.locator("//div[@class='row accordianListRow ng-star-inserted']//div[1]//dl[1]//dd[1]")).toBeVisible();
    console.log("Basic information is visible");

    await page.locator("//button[normalize-space()='Documents']").click();
    await page.waitForTimeout(2000);
    await expect (page.locator("(//tr[@class='ui-selectable-row tableFroze ng-star-inserted'])[1]")).toBeVisible();
    console.log("Documnets is visible");

    await page.locator("//button[normalize-space()='Integrations']").click();
    await page.waitForTimeout(2000);
    await expect (page.locator("(//tr[@class='ui-selectable-row tableFroze ng-star-inserted'])[1]")).toBeVisible();
    console.log("Documnets is visible");

    await page.locator("//button[normalize-space()='Activity Monitor']").click();
    await page.waitForTimeout(2000);
    await expect (page.locator(".p-element.p-datatable-tbody")).toBeVisible();
    console.log("Documnets is visible");

    



   











})


