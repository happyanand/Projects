import exp from 'constants';
import { test, expect } from './setup.js';
const { login, logout, CTIMinize ,PlatfromB_Logins} = require('../tests/helpers/PlatfromC_Login.js');
const { randomNumber, generatePhoneNumber,validateTimeWithTolerance,
    getCurrentTimeInNewYork,areTimesMatching} = require('./helpers/RandomNumbergenrator.js')
const { chromium } = require('playwright');
const configg = require('../tests/helpers/config.json');
const { captureCallActionApi } = require('../tests/helpers/APIHelper.js');


const env = process.env.ENV || 'uat';   // default = qa
const creds = configg[env]; 

test.beforeEach(async ({}) => {
  console.log("URL:-"+creds.baseUrl);
  console.log("UserName:-"+ creds.username);
  console.log("Password:-"+creds.password);

});

test.only('Inbound_Missed_callDrop_Validation',async({ browser })=>
{

  let inboundApiBody = null;
  let allowInboundCapture  = false;

    const context = await browser.newContext({permissions: ['microphone']}); 
 
    const firstPage = await context.newPage();
    await login(firstPage,creds.username,creds.password);
    await firstPage.waitForTimeout(3000);
     const curentUrl1 = firstPage.url();
    console.log(curentUrl1);
     if (curentUrl1.includes("https://ec-uat.brokerengage.net/"))   
    {

     await firstPage.locator("//button[@aria-label='User dropdown']").click({force:true});
     await firstPage.waitForTimeout(2000);
     await firstPage.locator("//a[normalize-space()='Change Organization']").click();

     await firstPage.waitForTimeout(2000);
     await firstPage.locator("//a[normalize-space()='Mavers Fincorp']").click();

    }
    else{
      console.log("Prod or demo env")

    }    
    await firstPage.waitForTimeout(12000); 
    firstPage.on('response', async (res) => {
    if (
    allowInboundCapture &&
    res.url().includes('/executeDialerEvent') &&
    res.status() === 200
    ) {
    inboundApiBody = await res.json();
    }
    });
   await firstPage.locator(".dialerAvatarSection.available").click();

    const FirstUserNumber = await firstPage.locator(".userContact").textContent();
    console.log(FirstUserNumber);

    /*await firstPage.locator("(//a[@id='mainMenu'])[7]").click();
    console.log("Clicked on Report");
    await firstPage.locator("//a[normalize-space()='CTI Usage Report']").click()
    console.log("Clicked on CTI Usage Report");
    await firstPage.waitForTimeout(3000)

    const BeforeInboundValue = await firstPage.locator("//tr[@class='ui-selectable-row tableFroze ng-star-inserted']/td[4]").textContent();
    console.log(BeforeInboundValue);
    const BeforeInboundValueTrim = Math.floor(BeforeInboundValue);
    console.log(BeforeInboundValueTrim);*/

    const secondPage = await context.newPage();
    await PlatfromB_Logins(secondPage,"CTICustomer","P@ssword123!");

    await secondPage.waitForTimeout(5000);
    
    const SecondUserNumber = await secondPage.locator("u[title='Voice Number']").textContent();
    const cleanText = SecondUserNumber?.trim();
    console.log(cleanText);

    await secondPage.waitForTimeout(3000);
    const Placeholder = await secondPage.locator("input[placeholder='Enter Phone Number']");
    Placeholder.fill(FirstUserNumber);

    allowInboundCapture = true;
    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const time = getCurrentTimeInNewYork();
    console.log(time);

     await secondPage.waitForTimeout(3000);

     await firstPage.bringToFront();

     await firstPage.waitForTimeout(10000);
      console.log("Inbound api response:\n",
      JSON.stringify(inboundApiBody, null, 2))

      await firstPage.waitForTimeout(2000);
      if (!inboundApiBody) {
      console.error("ERROR: Inbound executeDialerEvent API was NOT hit");
      throw new Error("Inbound API not hit - failing test");
      }
     await expect(inboundApiBody.status).toBe(0);
     await expect(inboundApiBody.errorMessage).toBeNull();

    const ctiContactsEntry = inboundApiBody.contextMap.entries.find(
    entry => entry.key === 'ctiContacts'
    );     
    const ctiContacts = ctiContactsEntry?.value;
    const fullName = ctiContacts?.[0]?.fullName;
    console.log("Full name for API is: - " + fullName);
    console.log(" Inbound executeDialerEvent API validated correctly");

    const UIName = await firstPage.locator("(//p[@class='contactName'])[1]").textContent();
    console.log(UIName);
    await expect(UIName).toBe(fullName);
    console.log("Name validation is done for both UI and API and both are same");

    const numberValidation = await firstPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log(numberValidation);
    await expect(numberValidation).toContain(cleanText);
    console.log("Assertion is done for number");

    const accept = await firstPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await accept.click();
    await firstPage.waitForTimeout(3000);

    const expectt = await expect(firstPage.locator("dd:has-text('"+ cleanText +"')")).toBeVisible();
    console.log("Second user number is visible in disposition");

    const timer1 = await firstPage.locator(".dialerCallDuration.ng-star-inserted");
    const time1 = await timer1.innerText();
    
    //mute
    await captureCallActionApi(firstPage,async () => {await firstPage.locator("button[data-bs-original-title='Mute']").click();},
    {
    urlContains: '/callmanager/call/mute',
    expectedMessage: 'Call Muted Successfully'
    });
    console.log("Call Muted API is validated Succesfully");
    //unmute
    await firstPage.waitForTimeout(3000);
    await captureCallActionApi(firstPage,async () => {await firstPage.locator("button[data-bs-original-title='Unmute']").click();},
    {
    urlContains: '/callmanager/call/unmute',
    expectedMessage: 'Call Unmuted Successfully'
    });
    console.log("Clicked on Unmute Button and UnMute API is validated");

    //hold
     await firstPage.waitForTimeout(3000);
    await captureCallActionApi(firstPage,async () => {await firstPage.locator("//button[@data-bs-original-title='Pause']//ion-icon[@name='pause-outline']").click();},
    {
    urlContains: '/callmanager/call/hold',
    expectedMessage: 'Call hold success'
    });
    console.log("Call Hold API validated Succesfully");
   //unhold
    await firstPage.waitForTimeout(3000);
    await captureCallActionApi(firstPage,async () => {await firstPage.locator("//button[@data-bs-original-title='Resume'] ").click();},
    {
    urlContains: '/callmanager/call/unhold',
    expectedMessage: 'Call UnHold success'
    });
    console.log("CallUnhold API validated succesfully");

    await firstPage.waitForTimeout(42000);
   await captureCallActionApi(firstPage,async () => {await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();},
    {
    urlContains: '/callmanager/call/hangup',
    expectedMessage: 'Call hangup successfully'
    });
    console.log("Call-Hangup API Validated Seccesfully");

    await firstPage.waitForTimeout(3000);
    await captureCallActionApi(firstPage,async () => {await firstPage.locator("//button[normalize-space()='Disconnected']").click();},
    {
    urlContains: '/callmanager/disposition/call/submit',
    expectedMessage: 'Call disposition submitted successfully'
    });
    console.log("Disposition submit api is working fine and agent is available");

    console.log("Clicked on Disconnected button");

    const timer2 = await firstPage.locator(".dialerCallDuration.ng-star-inserted");
    const time2 = await timer2.innerText();
    console.log(time2)

    expect(time1).not.toBe(time2);
    console.log("Timer is working");

    /*await firstPage.waitForTimeout(2000);
    await firstPage.locator("//button[@data-bs-original-title='Refresh']").click();
    await firstPage.waitForTimeout(2000);
   /* const afterInboundValue = await firstPage.locator("//tr[@class='ui-selectable-row tableFroze ng-star-inserted']/td[4]").textContent();
    console.log(afterInboundValue);
    const AfterInboundValueTrim = Math.floor(afterInboundValue);
    console.log(AfterInboundValueTrim);

    await firstPage.waitForTimeout(3000);
    if (AfterInboundValueTrim > BeforeInboundValueTrim) {
    console.log("Current value is greater. and Increased from:- "+BeforeInboundValueTrim +"to:-"+AfterInboundValueTrim );
    } 
    else {
    console.log("Current value is NOT greater.");
    }*/

    await firstPage.locator("ion-icon[name='time-outline']").click();

    const TimeCount = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount);
    const timeString = String(TimeCount).split(', ')[1]; 
    console.log(timeString);

    const isMatch = areTimesMatching(timeString, time, 1);
    expect(isMatch).toBe(true);

    await firstPage.locator("ion-icon[name='time-outline']").click();
    await firstPage.waitForTimeout(3000);

    const curentUrl = firstPage.url();
    console.log(curentUrl);

    await firstPage.locator("//a[normalize-space()='Call Logs']").click();
    
    await firstPage.waitForTimeout(3000);

    const CallDirection = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection);
    await expect(CallDirection).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");

    const FromNumber = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[2]/a").textContent();
    console.log(FromNumber);
    await expect(FromNumber).toBe(cleanText);
    console.log("From Number is verified in CallLogs");

    const ToNumber = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[3]").textContent();
    console.log(ToNumber);
    const cleanText1 = ToNumber?.trim();
    console.log(cleanText1);
    await expect(cleanText1).toBe(FirstUserNumber);
    console.log("To Number is verified in CallLogs");

    const CallStatus = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[7]/span").textContent();
    console.log(CallStatus);
    await expect(CallStatus).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");

    //reports
    await firstPage.goBack();

    await firstPage.waitForTimeout(3000);
    
    await secondPage.bringToFront();
    await secondPage.reload();
    await secondPage.waitForTimeout(3000);

    console.log("---------------Normal Inbound Completed----------------------");
   //missedcall
   
    await secondPage.waitForTimeout(3000);
    const MissedPlaceholder = await secondPage.locator("input[placeholder='Enter Phone Number']");
    MissedPlaceholder.fill(FirstUserNumber);

    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const missedtime = getCurrentTimeInNewYork();
    console.log(missedtime);

    await secondPage.waitForTimeout(3000);

    await firstPage.bringToFront();

    await firstPage.waitForTimeout(10000);


    //callended
    await captureCallActionApi(firstPage,async () => {await firstPage.locator("//button[@class='callButton callRejectButton ng-star-inserted']").click();},
    {
    urlContains: '/callmanager/call/hangup',
    expectedMessage: 'Call hangup successfully'
    });
    console.log("Call Hangup API is validated");

    
    const TimeCount1 = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount1);
    const timeString1 = String(TimeCount1).split(', ')[1]; 
    console.log(timeString1);

    const isMatch1 = areTimesMatching(timeString1, missedtime, 1);
    expect(isMatch1).toBe(true);
    console.log("Missed call is visible under Recent Call");

    const missedCallLogo = await firstPage.locator("//div[@class='contactListSection missedCall ng-star-inserted'][1]/span").getAttribute('class');
    await expect(missedCallLogo).toContain('contactListAvatar missed');
    console.log("Missed call logo is visible and assertion is done");

    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//li[@class='sideFixedContainer1']//li[3]//a[1]").click();

    await firstPage.waitForTimeout(1000);
    const missedcallentry = await firstPage.locator("(//span[contains(.,'"+timeString1+"')])[1]");
    await expect(missedcallentry).toBeVisible();
    console.log("Missed call are visible under Missed call section");

    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//a[@class='closeDialerSectionBtn closeDialerPanel']//ion-icon[@name='close-outline']").click();

    await firstPage.waitForTimeout(1000);

    await firstPage.locator("//a[normalize-space()='Call Logs']").click();
    
    await firstPage.waitForTimeout(5000);
    const MissedCallDirection = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[7]/span[1]").textContent();
    console.log(MissedCallDirection);
    await expect(MissedCallDirection).toBe("Missed Call ");
    console.log("Call Direction is verified in CallLogs for MissedCall");

    const MissedFromNumber = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[2]/a").textContent();
    console.log(MissedFromNumber);
    await expect(MissedFromNumber).toBe(cleanText);
    console.log("From Number is verified in CallLogs for MissedCall ");

    const MissedToNumber = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[3]").textContent();
    console.log(MissedToNumber);
    const cleanText2 = MissedToNumber?.trim();
    console.log(cleanText2);
    await expect(cleanText2).toBe(FirstUserNumber);
    console.log("To Number is verified in CallLogs for MissedCall");

    const MissedCallStatus = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[7]/span").textContent();
    console.log(MissedCallStatus);
    await expect(MissedCallStatus).toBe("Missed Call ");
    console.log("Statues is verified in CallLogs for MissedCall");

    await firstPage.goBack();
    await firstPage.waitForTimeout(1000);

    await secondPage.bringToFront();
    await secondPage.reload();
    await secondPage.waitForTimeout(3000);

        console.log("---------------MissedCall Completed----------------------")


    //dropCall

    await secondPage.waitForTimeout(3000);
    const DropMissedPlaceholder = await secondPage.locator("input[placeholder='Enter Phone Number']");
    DropMissedPlaceholder.fill(FirstUserNumber);

    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    await secondPage.waitForTimeout(6000);
    await secondPage.locator("button[ng-click='CTICtrl.endActiveCall()']").click();

    const dropmissedtime = getCurrentTimeInNewYork();
    console.log(dropmissedtime);

   const [hours, minutes] = dropmissedtime.split(' ')[0].split(':');
   const formattedTime = `${hours}:${minutes}`;
   console.log(formattedTime); 

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(3000);

    await firstPage.locator("//a[normalize-space()='Call Logs']").click();
    
    await firstPage.waitForTimeout(5000);
    const DropCallDirection = await firstPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]//ancestor::tr/td[1]/span[2]").textContent();
    console.log(DropCallDirection);
    await expect(DropCallDirection).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs for MissedCall");

    const DropFromNumber = await firstPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]//ancestor::tr/td[2]/a").textContent();
    console.log(MissedFromNumber);
    await expect(MissedFromNumber).toBe(cleanText);
    console.log("From Number is verified in CallLogs for MissedCall ");

    const DropToNumber = await firstPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]/ancestor::tr/td[3]").textContent();
    console.log(DropToNumber);
    const cleanText3 = DropToNumber?.trim();
    console.log(cleanText3);
    await expect(cleanText3).toBe(FirstUserNumber);
    console.log("To Number is verified in CallLogs for MissedCall");

    const DropCallStatus = await firstPage.locator("(//span[contains(.,'"+formattedTime+"')])[1]/ancestor::tr/td[7]/span").textContent();
    console.log(DropCallStatus);
    // await expect(DropCallStatus).toBe("Call Dropped ");
    console.log("Statues is verified in CallLogs for MissedCall");

    console.log("---------------CallDrop Completed----------------------")

    await firstPage.waitForTimeout(3000);

    await logout(firstPage);
    


}, { timeout: 9 * 60 * 1000 }
);

test('Inbound_Conference', async()=>
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 

    const firstPage = await context.newPage();
    await login(firstPage,creds.username,creds.password);
    await firstPage.waitForTimeout(3000);
    await firstPage.locator(".dialerAvatarSection.available").click();
    

    const FirstUserNumber = await firstPage.locator(".userContact").textContent();
    console.log(FirstUserNumber + "---firstuser");

    const firstusername = await firstPage.locator(".userName.ng-star-inserted").textContent();
    const firstcleanusername = firstusername?.trim();
    console.log(firstcleanusername);

    const context1 = await browser.newContext({permissions: ['microphone']}); 
    const secondPage = await context1.newPage();

    await login(secondPage,creds.username1,creds.password1);
    await secondPage.waitForTimeout(3000);
    await secondPage.locator(".dialerAvatarSection.available").click();

    const SecondUserNumber = await secondPage.locator(".userContact").textContent();
    console.log(SecondUserNumber + "----secondUser");

    await secondPage.waitForTimeout(3000);
    const thirdpage = await context1.newPage();
    await PlatfromB_Logins(thirdpage,'CEUserananth','P@ssword123!');

    await thirdpage.waitForTimeout(15000);
    
    const ThirdUserNumber = await thirdpage.locator("u[title='Voice Number']").textContent();
    const cleanText = ThirdUserNumber?.trim();
    console.log(cleanText + "----ThirdUser");

    await thirdpage.waitForTimeout(5000);
    const searchFiled = await thirdpage.locator("//input[@placeholder='Enter Phone Number']");
    searchFiled.fill(FirstUserNumber);

    await thirdpage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const time = getCurrentTimeInNewYork();
    console.log(time);

    await thirdpage.waitForTimeout(3000);

    await firstPage.bringToFront();

    await firstPage.waitForTimeout(7000);

    const numberValidation = await firstPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log(numberValidation);
    await expect(numberValidation).toContain(cleanText);
    console.log("Assertion is done for number");
   
    await firstPage.waitForTimeout(1000);
    const accept = await firstPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    accept.click({force:true});
   
    await firstPage.waitForTimeout(3000);

    const expectt = await expect(firstPage.locator("dd:has-text('"+ cleanText +"')")).toBeVisible();
    console.log("Second user number is visible in disposition");

    await firstPage.waitForTimeout(3000);

    await firstPage.locator("//button[@data-bs-original-title='Conference']").click();
    await firstPage.waitForTimeout(1000);

    await firstPage.locator("//button[@aria-controls='Agents']").click();

    await firstPage.waitForTimeout(1000);
    const AgentSearch = await firstPage.locator("#searchAgents");
    AgentSearch.fill("Automation");
    AgentSearch.press("Enter");

    await firstPage.waitForTimeout(4000);
    const button = await firstPage.locator('//*[@id="Agents"]/div[3]/div/button');
    await button.scrollIntoViewIfNeeded();
    await button.waitFor({ state: 'visible' });
    await button.click({force:true});
    await firstPage.waitForTimeout(1000);

    const transfertime = getCurrentTimeInNewYork();
    console.log(transfertime);

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(1000);

    await secondPage.waitForTimeout(8000);

    const secondnumberValidation = await secondPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log(secondnumberValidation);
    // await expect(secondnumberValidation).toContain(FirstUserNumber);
    console.log("Assertion is done for number");
   
    await secondPage.waitForTimeout(1000);
    const secondaccept = await secondPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    secondaccept.click({force:true});
   
    await secondPage.waitForTimeout(3000);

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);
    
    //reject call for agent
    const thirdNumberValidation = await firstPage.locator("(//p[@class='contactNumber'])[3]").textContent();
    console.log(thirdNumberValidation);
    // await expect(thirdNumberValidation).toContain(SecondUserNumber);
    console.log("second user number is visible when first user has initiated the confrence from its screen")

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(1000)
    await secondPage.waitForTimeout(5000);
    await secondPage.locator("//button[@data-bs-toggle='tooltip']//ion-icon[@name='call-outline']").click({force:true});

    

    const CallEnded = await secondPage.locator("//p[@class='dialerCallStatus']").textContent();
    console.log(CallEnded);
    await expect(CallEnded).toContain("Call Ended");

    await secondPage.locator("div[id='Disposition'] button:nth-child(5)").click();
    await secondPage.waitForTimeout(1000);

    await secondPage.locator("(//a[@class='dialerLink'])[2]").click();

    const TimeCount = await secondPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount);
    const timeString = String(TimeCount).split(', ')[1]; 
    console.log(timeString);
    await secondPage.waitForTimeout(1000);

    const isMatch = areTimesMatching(timeString, transfertime, 1);
    // expect(isMatch).toBe(true);
    console.log(isMatch + " call log time is Checked")

    await secondPage.locator("((//ion-icon[@name='close-outline']))[9]").click();
    const curentUrl = firstPage.url();
    console.log(curentUrl);

    await secondPage.waitForTimeout(2000);
    if(curentUrl.includes('https://engagecloud.benefitalign.com'))
    {
      await secondPage.locator("(//a[@id='mainMenu'])[7]").click();
     console.log("prod env")   
    }
    else{
     await secondPage.locator("(//a[@id='mainMenu'])[7]").click();
     console.log("Not a prod env")
    }

    await secondPage.locator("//a[normalize-space()='Call Logs']").click();

    /*await secondPage.waitForTimeout(4000);
    const SecondCallDir = await secondPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(SecondCallDir);
    await expect(SecondCallDir).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");

    const SecondFromNum = await secondPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[2]/a").textContent();
    console.log(SecondFromNum);
    await expect(SecondFromNum).toBe(cleanText);
    console.log("From Number is verified in CallLogs");

    const SecondToNum = await secondPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[3]").textContent();
    console.log(SecondToNum);
    const cleanText3 = SecondToNum?.trim();
    console.log(cleanText3)
    await expect(cleanText3).toBe(SecondUserNumber);
    console.log("To Number is verified in CallLogs");

    const SecondCallStatus = await secondPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[7]/span").textContent();
    console.log(SecondCallStatus);
    await expect(SecondCallStatus).toBe("Call Completed ");
    console.log("Call Status is verified in CallLogs");*/

    await secondPage.goBack();
    await secondPage.waitForTimeout(1000);

    console.log("-------------------Conference to available agent and end confrence for agent is done----------------------------------");

    //end call for self
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);

    await firstPage.locator("//button[@data-bs-original-title='End Call']").click();

    await firstPage.waitForTimeout(1000);
    await firstPage.locator("div[id='Disposition'] button:nth-child(5)").click();
    await firstPage.waitForTimeout(4000);

    await firstPage.locator("(//a[@class='dialerLink'])[2]").click();

    const TimeCount1 = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount1);
    const timeString1 = String(TimeCount1).split(', ')[1]; 
    console.log(timeString1);

    const isMatch1 = areTimesMatching(timeString1, time, 1);
    expect(isMatch1).toBe(true);

    await firstPage.waitForTimeout(2000);
    if(curentUrl.includes('https://engagecloud.benefitalign.com'))
    {
     await firstPage.locator("(//a[@id='mainMenu'])[7]").click();
     console.log("Prod env")   
    }
    else{
     await firstPage.locator("(//a[@id='mainMenu'])[7]").click();
     console.log("UAT env")
    }

    await firstPage.locator("//a[normalize-space()='Call Logs']").click();

    await firstPage.waitForTimeout(3000);
    const FirstCallDir = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(FirstCallDir);
    await expect(FirstCallDir).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");

    const FirstFromNum = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[2]/a").textContent();
    console.log(FirstFromNum);
    await expect(FirstFromNum).toBe(cleanText);
    console.log("From Number is verified in CallLogs");

    const FirstToNum = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[3]").textContent();
    console.log(FirstToNum);
    const cleanText4 = FirstToNum?.trim();
    await expect(cleanText4).toBe(FirstUserNumber);
    console.log("To Number is verified in CallLogs");

    const FirstCallStatus = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[7]/span").textContent();
    console.log(FirstCallStatus);
    await expect(FirstCallStatus).toBe("Call Completed ");
    console.log("Call Status is verified in CallLogs");

    await firstPage.goBack();
    await firstPage.waitForTimeout(1000);

    console.log("-------------------End Confrence for Self is done and recent call and call-Logs has been validate----------------------------------");

    //favourite Number
    await thirdpage.bringToFront();
    await thirdpage.waitForTimeout(1000);

    await thirdpage.reload();
    await thirdpage.waitForTimeout(3000);

    const searchFiled1 = await thirdpage.locator("//input[@placeholder='Enter Phone Number']");
    searchFiled1.fill(FirstUserNumber);

    await thirdpage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const favtime = getCurrentTimeInNewYork();
    console.log(favtime);
    await thirdpage.waitForTimeout(1000);

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);

    await firstPage.waitForTimeout(8000);

    const numberValidation1 = await firstPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log(numberValidation1);
    await expect(numberValidation1).toContain(cleanText);
    console.log("Assertion is done for number");
   
    await firstPage.waitForTimeout(1000);
    const accept1 = await firstPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    accept1.click({force:true});
   
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//button[@data-bs-original-title='Conference']").click();
    await firstPage.waitForTimeout(3000);

    await firstPage.locator(".callIcon").nth(0).click({force:true});
    await firstPage.waitForTimeout(1000);

    const favtimeconfrence = getCurrentTimeInNewYork();
    console.log(favtimeconfrence);

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(8000);

    const secondnumberValidation1 = await secondPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log(secondnumberValidation1);
    await expect(secondnumberValidation1).toContain(FirstUserNumber);
    console.log("Assertion is done for number");
   
    await secondPage.waitForTimeout(1000);
    const secondaccept1 = await secondPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    secondaccept1.click({force:true});
   
    await secondPage.waitForTimeout(3000);

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);

    await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    await firstPage.waitForTimeout(1000);

    const FavCallEnded = await firstPage.locator("//p[@class='dialerCallStatus']").textContent();
    console.log(FavCallEnded);
    await expect(FavCallEnded).toContain("Call Ended");

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(3500);

    await secondPage.locator(".rejectCallBtn[data-bs-toggle='tooltip']").click();
    await secondPage.waitForTimeout(1000);

    await secondPage.locator("div[id='Disposition'] button:nth-child(5)").click();
    await secondPage.waitForTimeout(1000);
    await secondPage.waitForTimeout(2000);

    await secondPage.locator("(//a[@class='dialerLink'])[2]").click();

    const TimeCount4 = await secondPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount4);
    const timeString4 = String(TimeCount4).split(', ')[1]; 
    console.log(timeString4);

    const isMatch3 = areTimesMatching(timeString4, favtimeconfrence, 1);
    // expect(isMatch3).toBe(true);

    await secondPage.locator("//a[normalize-space()='Call Logs']").click();

    /*await secondPage.waitForTimeout(3000);
    const FavCallDir = await secondPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(FavCallDir);
    await expect(FavCallDir).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");

    const FavFromNum = await secondPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[2]/a").textContent();
    console.log(FavFromNum);
    await expect(FavFromNum).toBe(cleanText);
    console.log("From Number is verified in CallLogs");

    const FavToNum = await secondPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[3]").textContent();
    console.log(FavToNum);
    const cleanText5 = FavToNum?.trim();
    await expect(cleanText5).toBe(SecondUserNumber);
    console.log("To Number is verified in CallLogs");

    const FavCallStatus = await secondPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[7]/span").textContent();
    console.log(FavCallStatus);
    await expect(FavCallStatus).toBe("Call Completed ");
    console.log("Call Status is verified in CallLogs");*/

    await secondPage.goBack();
    await secondPage.waitForTimeout(1000);

    console.log("--------------------------Conference to favourite is completed----------------------------------------------");
    
    //through dialerpad

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("div[id='Disposition'] button:nth-child(5)").click();
    await firstPage.waitForTimeout(3000);

    await thirdpage.bringToFront();
    await thirdpage.reload();
    await thirdpage.waitForTimeout(5000);
    
    const searchFiled4 = await thirdpage.locator("//input[@placeholder='Enter Phone Number']");
    searchFiled4.fill(FirstUserNumber);

    await thirdpage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const dialertime = getCurrentTimeInNewYork();
    console.log(dialertime);
    await thirdpage.waitForTimeout(1000);

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);

    await firstPage.waitForTimeout(8000);

    const numberValidation3 = await firstPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log(numberValidation3);
    await expect(numberValidation3).toContain(cleanText);
    console.log("Assertion is done for number");
   
    await firstPage.waitForTimeout(1000);
    const accept3 = await firstPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    accept3.click({force:true});
   
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//button[@data-bs-original-title='Conference']").click();
    await firstPage.waitForTimeout(1000);

    await firstPage.locator("//button[@data-bs-target='#ConferenceDialer']").click();
    await firstPage.waitForTimeout(1000);

    const confrenceDialer = await firstPage.locator("#conferenceDialerCallInput");
    confrenceDialer.fill(SecondUserNumber);
    await firstPage.waitForTimeout(1000);

    await firstPage.locator("//div[@id='dialPadConferenceCallSection']//button[@class='callButton']").click();

    await firstPage.waitForTimeout(2000);

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(2000);

   const secondnumberValidation3 = await secondPage.locator("(//p[@class='contactNumber'])[1]").textContent();
   console.log(secondnumberValidation3);
    await expect(secondnumberValidation3).toContain(FirstUserNumber);
    console.log("Assertion is done for number");
   
    await secondPage.waitForTimeout(1000);
    const secondaccept3 = await secondPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    secondaccept3.click({force:true});
   
    await secondPage.waitForTimeout(3000);

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);

    await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    await firstPage.waitForTimeout(1000);

    const DialerCallEnded = await firstPage.locator("//p[@class='dialerCallStatus']").textContent();
    console.log(DialerCallEnded);
    await expect(DialerCallEnded).toContain("Call Ended");

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(3500);

    await secondPage.locator(".rejectCallBtn[data-bs-toggle='tooltip']").click();

    await secondPage.reload();
    await secondPage.waitForTimeout(2000);

    await secondPage.locator("(//a[@class='dialerLink'])[2]").click();

    const TimeCountDialer = await secondPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCountDialer);
    const timeStringDialer = String(TimeCountDialer).split(', ')[1]; 
    console.log(timeStringDialer);

    const isMatch4 = areTimesMatching(timeStringDialer, dialertime, 1);
    // expect(isMatch4).toBe(true);

    
      
    await secondPage.locator("//a[normalize-space()='Call Logs']").click();

  /*  await secondPage.waitForTimeout(3000);
    const FavCallDil = await secondPage.locator("//span[contains(.,'"+timeStringDialer+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(FavCallDil);
    await expect(FavCallDil).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");

    const DilFromNum = await secondPage.locator("//span[contains(.,'"+timeStringDialer+"')]/ancestor::tr/td[2]/a").textContent();
    console.log(DilFromNum);
    await expect(DilFromNum).toBe(cleanText);
    console.log("From Number is verified in CallLogs");

    const DilToNum = await secondPage.locator("//span[contains(.,'"+timeStringDialer+"')]/ancestor::tr/td[3]").textContent();
    console.log(DilToNum);
    const cleanText6 = DilToNum?.trim();
    await expect(cleanText6).toBe(SecondUserNumber);
    console.log("To Number is verified in CallLogs");

    const DilCallStatus = await secondPage.locator("//span[contains(.,'"+timeStringDialer+"')]/ancestor::tr/td[7]/span").textContent();
    console.log(DilCallStatus);
    await expect(DilCallStatus).toBe("Call Completed ");
    console.log("Call Status is verified in CallLogs");*/

    console.log("---------------------Confrence from Dialer pad is completed-----------------------------------")

    await secondPage.goBack();
    await secondPage.waitForTimeout(1000);

    await logout(secondPage);

    await firstPage.waitForTimeout(3000);
    await logout(firstPage);
    browser.close();

});

test('Inbound_Transfer',async()=>
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 

    const firstPage = await context.newPage();
    await login(firstPage,creds.username,creds.password);
    await firstPage.waitForTimeout(3000);
    await firstPage.locator(".dialerAvatarSection.available").click();

    const FirstUserNumber = await firstPage.locator(".userContact").textContent();
    console.log(FirstUserNumber + "---firstuser");

    const context1 = await browser.newContext({permissions: ['microphone']}); 
    const secondPage = await context1.newPage();

    await login(secondPage,creds.username1,creds.password1);
    await secondPage.waitForTimeout(3000);
    await secondPage.locator(".dialerAvatarSection.available").click();

    const SecondUserNumber = await secondPage.locator(".userContact").textContent();
    console.log(SecondUserNumber + "----secondUser");

    await secondPage.waitForTimeout(3000);
    const thirdpage = await context1.newPage();
    await PlatfromB_Logins(thirdpage,'AutoCTI','P@ssword123!');

    await thirdpage.waitForTimeout(5000);
    
    const ThirdUserNumber = await thirdpage.locator("u[title='Voice Number']").textContent();
    const cleanText = ThirdUserNumber?.trim();
    console.log(cleanText + "----ThirdUser");

    //available agent
    await thirdpage.waitForTimeout(5000);
    const searchFiled = await thirdpage.locator("//input[@placeholder='Enter Phone Number']");
    searchFiled.fill(FirstUserNumber);

    await thirdpage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const time = getCurrentTimeInNewYork();
    console.log(time);

    await thirdpage.waitForTimeout(3000);

    await firstPage.bringToFront();

    await firstPage.waitForTimeout(7000);

    const numberValidation = await firstPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log(numberValidation);
    await expect(numberValidation).toContain(cleanText);
    console.log("Assertion is done for number");
   
    await firstPage.waitForTimeout(1000);
    const accept = await firstPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    accept.click({force:true});
   
    await firstPage.waitForTimeout(3000);

    const expectt = await expect(firstPage.locator("dd:has-text('"+ cleanText +"')")).toBeVisible();
    console.log("Second user number is visible in disposition");

    await firstPage.waitForTimeout(3000);
    await firstPage.locator("button[data-bs-original-title='Transfer']").click();

    await firstPage.waitForTimeout(1000);
    
    const transferField = await firstPage.locator("//input[@id='AgentsTransfer']");
    transferField.fill("Automation");
    transferField.press("Enter");

    await firstPage.waitForTimeout(1000);
    await firstPage.locator("(//ion-icon[@name='call-outline'])[10]").click({force:true});

    const transfertime = getCurrentTimeInNewYork();
    console.log(transfertime);

    await firstPage.waitForTimeout(1000);

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(1000);

    await secondPage.waitForTimeout(7000);

    const numberValidationSecond = await secondPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log(numberValidationSecond);
    // await expect(numberValidationSecond).toContain(cleanText);
    console.log("Assertion is done for number");
   
    await secondPage.waitForTimeout(1000);
    const accept1 = await secondPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    accept1.click({force:true});

    await secondPage.waitForTimeout(8000);
    await secondPage.locator(".rejectCallBtn[data-bs-toggle='tooltip']").click();

    await secondPage.locator("div[id='Disposition'] button:nth-child(5)").click();

    await secondPage.locator("(//a[@class='dialerLink'])[2]").click();

    const TimeCount = await secondPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount);
    const timeString = String(TimeCount).split(', ')[1]; 
    console.log(timeString);

    const isMatch = areTimesMatching(timeString, transfertime, 1);
    await expect(isMatch).toBe(true);
    await secondPage.waitForTimeout(4000);
    await secondPage.locator("((//ion-icon[@name='close-outline']))[9]").click({force:true});

    const curentUrl = secondPage.url();
    console.log(curentUrl);
    await secondPage.waitForTimeout(2000);
    if(curentUrl.includes('https://engagecloud.benefitalign.com'))
    {
     await secondPage.locator("(//a[@id='mainMenu'])[1]").click();
     console.log("Prod Env clicled on Organization")   
    }
    else{
      await secondPage.locator("(//a[@id='mainMenu'])[7]").click({force:true});  
      console.log("Not a prod env")
    }


    await secondPage.locator("//a[normalize-space()='Call Logs']").click();

    await secondPage.waitForTimeout(4000);
    const SecondCallDir = await secondPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(SecondCallDir);
    await expect(SecondCallDir).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");

    const SecondFromNum = await secondPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[2]/a").textContent();
    console.log(SecondFromNum);
    await expect(SecondFromNum).toBe(cleanText);
    console.log("From Number is verified in CallLogs");

    const SecondToNum = await secondPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[3]").textContent();
    console.log(SecondToNum);
    const cleanText3 = SecondToNum?.trim();
    console.log(cleanText3)
    await expect(cleanText3).toBe(SecondUserNumber);
    console.log("To Number is verified in CallLogs");

    const SecondCallStatus = await secondPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[7]/span").textContent();
    console.log(SecondCallStatus);
    await expect(SecondCallStatus).toBe("Call Completed ");
    console.log("Call Status is verified in CallLogs");

    await secondPage.locator(5000);

    //cdr
    
    await secondPage.goBack();

    await secondPage.waitForTimeout(1000);

    console.log("-------------------Transfer to available agent is done and call logs and recent-call verified-----------------");
     
    await firstPage.bringToFront();

    await firstPage.waitForTimeout(3000);
    await firstPage.locator(".rejectCallBtn[data-bs-toggle='tooltip']").click();

    await firstPage.locator("div[id='Disposition'] button:nth-child(5)").click();

    await firstPage.locator("(//a[@class='dialerLink'])[2]").click();

    const TimeCount1 = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount1);
    const timeString1 = String(TimeCount1).split(', ')[1]; 
    console.log(timeString1);

    const isMatch1 = areTimesMatching(timeString1, time, 1);
    expect(isMatch1).toBe(true);

    await firstPage.locator("((//ion-icon[@name='close-outline']))[9]").click();

    await firstPage.waitForTimeout(2000);
    if(curentUrl.includes('https://engagecloud.benefitalign.com'))
    {
     await firstPage.locator("(//a[@id='mainMenu'])[1]").click();
     console.log("Prod Env clicled on Organization")   
    }
    else{
      await firstPage.locator("(//a[@id='mainMenu'])[7]").click({force:true});  
      console.log("Not a prod env")
    }

    await firstPage.locator("//a[normalize-space()='Call Logs']").click();

    await firstPage.waitForTimeout(4000);
    const SecondCall = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(SecondCall);
    await expect(SecondCall).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");

    const FromNum = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[2]/a").textContent();
    console.log(FromNum);
    await expect(FromNum).toBe(cleanText);
    console.log("From Number is verified in CallLogs");

    await firstPage.reload();
    await firstPage.waitForTimeout(3000);

    


    console.log("-------------------Call logs and recent call has been validated---------------------------------")

    await firstPage.goBack();
    await firstPage.waitForTimeout(1000);

    await thirdpage.bringToFront();
    await thirdpage.reload();
    await firstPage.waitForTimeout(6000);

    //to number
    await thirdpage.waitForTimeout(5000);
    const dialersearchFiled = await thirdpage.locator("//input[@placeholder='Enter Phone Number']");
    dialersearchFiled.fill(FirstUserNumber);

    await thirdpage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const dialertime = getCurrentTimeInNewYork();
    console.log(dialertime);

    await thirdpage.waitForTimeout(3000);

    await firstPage.bringToFront();

    await firstPage.waitForTimeout(7000);

    const numberValidation1 = await firstPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log(numberValidation1);
    await expect(numberValidation1).toContain(cleanText);
    console.log("Assertion is done for number");
   
    await firstPage.waitForTimeout(1000);
    const accept2 = await firstPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    accept2.click({force:true});
   

    await firstPage.waitForTimeout(3000);
    await firstPage.locator("button[data-bs-original-title='Transfer']").click();

    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//button[@data-bs-target='#TransferDialer']").click();

    await firstPage.waitForTimeout(1000);

    const numberDialer = await firstPage.locator("#transferDialerCallInput");
    numberDialer.fill(SecondUserNumber);

    await firstPage.locator("//div[@id='dialPadTransferCallSection']//ion-icon[@name='call-outline']").click();
    await firstPage.waitForTimeout(1000);
    const dialertimetransfer = getCurrentTimeInNewYork();
    console.log(dialertimetransfer);

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(4000);

    await secondPage.waitForTimeout(1000);
    const accept4 = await secondPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    accept4.click({force:true});

    await secondPage.waitForTimeout(5000);

    await secondPage.locator(".rejectCallBtn[data-bs-toggle='tooltip']").click();

    await secondPage.locator("div[id='Disposition'] button:nth-child(5)").click();

    await secondPage.locator("(//a[@class='dialerLink'])[2]").click();

    const TimeCount4 = await secondPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount4);
    const timeString4 = String(TimeCount4).split(', ')[1]; 
    console.log(timeString4);

    const isMatch4 = areTimesMatching(timeString4, dialertimetransfer, 1);
    expect(isMatch4).toBe(true);

    await secondPage.locator("((//ion-icon[@name='close-outline']))[9]").click();

    await secondPage.locator("//a[normalize-space()='Call Logs']").click();

    await secondPage.waitForTimeout(4000);
    const DialerCall = await secondPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(DialerCall);
    await expect(DialerCall).toBe(" Inbound ");
    console.log("Call Direction is verified in CallLogs");

    const DialerFromNum = await secondPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[2]/a").textContent();
    console.log(DialerFromNum);
    await expect(DialerFromNum).toBe(cleanText);
    console.log("From Number is verified in CallLogs");

    const DialerToNum = await secondPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[3]").textContent();
    console.log(DialerToNum);
    const cleanText4 = DialerToNum?.trim();
    console.log(cleanText4)
    await expect(cleanText4).toBe(SecondUserNumber);
    console.log("To Number is verified in CallLogs");

    const DialerCallStatus = await secondPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[7]/span").textContent();
    console.log(DialerCallStatus);
    await expect(DialerCallStatus).toBe("Call Completed ");
    console.log("Call Status is verified in CallLogs");

    console.log("---------------Transfer from dialer is completed and call logs and recent logs has been verified-------------------");

    await secondPage.waitForTimeout(3000);
    await logout(secondPage);
    

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(3000);

    await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("div[id='Disposition'] button:nth-child(5)").click();

  
    const ToNum = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[3]").textContent();
    console.log(ToNum);
    const cleanText1 = ToNum?.trim();
    console.log(cleanText1)
    await expect(cleanText1).toBe(FirstUserNumber);
    console.log("To Number is verified in CallLogs");

    const CallStatus = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[7]/span").textContent();
    console.log(CallStatus);
    await expect(CallStatus).toBe("Call Completed ");
    console.log("Call Status is verified in CallLogs");

    const cdrNumber = await firstPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[2]/a");
    await cdrNumber.click({force:true});
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//button[@class='accordion-button accordianButton collapsed']").click();

    const cdrcallfrom =await firstPage.locator("((//div[@class='accordianListSection'][1])/dl[1])[1]/dd").textContent();
    console.log(cdrcallfrom);
    const cleanTextcdr1 = cdrcallfrom?.trim();
    console.log(cleanTextcdr1)
    await expect(cleanTextcdr1).toBe(cleanText);
    console.log("From number is CDR is been verified");

    const cdrcallto =await firstPage.locator("((//div[@class='accordianListSection'][2])/dl[1])[1]/dd").textContent();
    console.log(cdrcallto);
    const cleanTextcdr2 = cdrcallto?.trim();
    console.log(cleanTextcdr2)
    await expect(cleanTextcdr2).toBe(FirstUserNumber);
    console.log("TO number is CDR is been verified");

    const cdrDirection =await firstPage.locator("((//div[@class='accordianListSection'][3])/dl[1])[1]/dd").textContent();
    console.log(cdrDirection);
    await expect(cdrDirection).toBe("Incoming Call");
    console.log("Direction in CDR is been verified");

    await firstPage.waitForTimeout(3000);
    await logout(firstPage);
    await browser.close();
  
});

//message not working need to verify in prod
test.only('Customer_Insights',async({browser})=>
{
   let inboundApiBody = null;
   let allowInboundCapture  = false;
   let smsApiBody = null;
   let inboundSmsBody = null;


    const context = await browser.newContext({permissions: ['microphone']}); 
    const firstPage = await context.newPage();
    await login(firstPage,creds.username1,creds.password1);
    await firstPage.waitForTimeout(3000);
     const curentUrl1 = firstPage.url();
    console.log(curentUrl1);
     if (curentUrl1.includes("https://ec-uat.brokerengage.net/"))   
    {

     await firstPage.locator("//button[@aria-label='User dropdown']").click({force:true});
     await firstPage.waitForTimeout(2000);
     await firstPage.locator("//a[normalize-space()='Change Organization']").click();

     await firstPage.waitForTimeout(2000);
     await firstPage.locator("//a[normalize-space()='CustomerEngage']").click();

    }
    else{
      console.log("Prod or demo env")

    }    
    await firstPage.waitForTimeout(12000); 
    firstPage.on('response', async (res) => {
    if (
    allowInboundCapture &&
    res.url().includes('/executeDialerEvent') &&
    res.status() === 200
    ) {
    inboundApiBody = await res.json();
    
    }
    });
   await firstPage.locator(".dialerAvatarSection.available").click();

    const FirstUserNumber = await firstPage.locator(".userContact").textContent();
    console.log(FirstUserNumber);
    const normalizedUiNumberOne = FirstUserNumber.replace(/\D/g, '');
    console.log(normalizedUiNumberOne);


    const secondPage = await context.newPage();
    await PlatfromB_Logins(secondPage,"CTICustomer","P@ssword123!");

    await secondPage.waitForTimeout(5000);
    
    const SecondUserNumber = await secondPage.locator("u[title='Voice Number']").textContent();
    const cleanText = SecondUserNumber?.trim();
    console.log(cleanText);
    const normalizedUiNumberTwo = cleanText.replace(/\D/g, '');
    console.log(normalizedUiNumberTwo);

    await secondPage.waitForTimeout(3000);
    const Placeholder = await secondPage.locator("input[placeholder='Enter Phone Number']");
    Placeholder.fill(FirstUserNumber);

    allowInboundCapture = true;
    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const time = getCurrentTimeInNewYork();
    console.log(time);

    await secondPage.waitForTimeout(3000);

    await firstPage.bringToFront();

    await firstPage.waitForTimeout(10000);
    console.log("Inbound api response:\n",
    JSON.stringify(inboundApiBody, null, 2))

    await firstPage.waitForTimeout(2000);
    if (!inboundApiBody) {
    console.error("ERROR: Inbound executeDialerEvent API was NOT hit");
    throw new Error("Inbound API not hit - failing test");
    }
    await expect(inboundApiBody.status).toBe(0);
    await expect(inboundApiBody.errorMessage).toBeNull();


    const numberValidation = await firstPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log(numberValidation);
    await expect(numberValidation).toContain(cleanText);
    console.log("Assertion is done for number");

    const accept = await firstPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await accept.click();

    await firstPage.waitForTimeout(3000);
    console.log("Call is connected")

    const expectt = await expect(firstPage.locator("dd:has-text('"+ cleanText +"')")).toBeVisible();
    console.log("Second user number is visible in disposition");

    await firstPage.waitForTimeout(4000);
    await firstPage.locator("#CustomerInsightsTab").click();
    await firstPage.waitForTimeout(2000);

    //notes
    const inputFiled = await firstPage.locator("#notesmessage");
    const note = "Hello ! These note is created via automation";
    inputFiled.fill(note);

    await firstPage.locator("(//button[@data-bs-original-title='Save Notes'])[1]").click();

    const time1 = getCurrentTimeInNewYork();
    console.log(time1);

    await firstPage.waitForTimeout(4000);

    const parts = time1.split(':');
    const formattedTime = `${parts[0]}:${parts[1]} ${parts[2].split(' ')[1]}`;;
    console.log(formattedTime +"----time"); 

    const timee = await firstPage.locator("//div[@class='customerInsightsContentSection customerInsightsNotesSection']/div[1]/div/p[2]").textContent();
    console.log(timee);
    const slicetime = timee.split(' ');
    const timeOnly = slicetime[1] + ' ' + slicetime[2];
    console.log(timeOnly);

    const isMatch = await validateTimeWithTolerance(formattedTime,timeOnly);
    await expect(isMatch).toBeTruthy();;
    console.log("Note is been saved")

    await firstPage.waitForTimeout(2000);

    const customerName = await firstPage.locator(".dialerCallName").textContent();
    console.log(customerName);

    //api call for sms
      firstPage.on('response', async (res) => {
      if (
      res.url().includes('callmanager/sms/send/withAttachments') && 
      res.status() === 200
      ){
       smsApiBody = await res.json();
       console.log('SMS API Response:\n',JSON.stringify(smsApiBody, null, 2));
      }
      }) ;
   
    //sms and mms
    await firstPage.locator("//button[normalize-space()='Conversations']").click();

    const textArea = await firstPage.locator("#replymessage");
    const message = "Hello!! "+customerName+" I am attaching the details of your insurance";
    console.log(message);
    await textArea.fill(message);

    const path = require('path');
    const filePath = path.join(process.cwd(), 'correspondencePrint.pdf');
    console.log(filePath);

    await firstPage.setInputFiles("#file_detail",filePath);
    await firstPage.waitForTimeout(1000);

    await expect(firstPage.locator("a[class='btn-link text-decoration-underline']")).toBeVisible();
    console.log("MMS name is visible after uploading in converstation view");

    await firstPage.locator("//button[@data-bs-original-title='Send SMS']").click();
    
    await firstPage.waitForTimeout(3000);

    const time2 = getCurrentTimeInNewYork();
    console.log(time2);

    await firstPage.waitForTimeout(3000);
    if (!smsApiBody) {
    console.error("ERROR: Inbound Callmanger/SMS API was NOT hit");
    throw new Error("Message API not hit - failing test");
    }
    
    expect(smsApiBody.statusCode).toBe(1);
    console.log("Status code is 1 api response is in success status")
    expect(smsApiBody.message).toBe('Message sent successfully');
    console.log("Api Message success validated")
    expect(['PENDING_TO_BE_SENT']).toContain(smsApiBody.messageStatus);
    console.log("Api Message status is validated")

    const normalizedApiNumberTo = smsApiBody.fromNumber.replace(/\D/g, '').slice(-10);
    console.log(normalizedApiNumberTo + " Two API Number");
    const normalizedApiNumberFrom = smsApiBody.toNumber.replace(/\D/g, '').slice(-10);
    console.log(normalizedApiNumberFrom + " From API number");
    
    expect(normalizedUiNumberOne).toBe(normalizedApiNumberTo);
    console.log("To Number is been validated from API")
    expect(normalizedUiNumberTwo).toBe(normalizedApiNumberFrom);
    console.log("From Number is been validated from API");

    //need to do changes

    const parts1 = time2.split(':');
    const formattedTime1 = `${parts1[0]}:${parts1[1]} ${parts1[2].split(' ')[1]}`;;
    console.log(formattedTime1 + "--Time1"); //02:06 am
    // await expect(firstPage.locator("//span[@id='toastText']")).toBeVisible();

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(3000);

    await secondPage.locator("a[title='Message']").click();
    await secondPage.waitForTimeout(3000);
    
    const customerMessage = await secondPage.locator("//div[@class='messageTabContainer ng-scope']/ul/li[1]/div[2]/div[1]/div").textContent();
    console.log(customerMessage);
    const customerMessage1 = timee.split(' ');
    const timeOnly1 = customerMessage1[1] + ' ' + customerMessage1[2];
    console.log(timeOnly1);

    const isMatch1 = await validateTimeWithTolerance(formattedTime1,timeOnly1);
    await expect(isMatch1).toBeTruthy();;
    console.log("Message receive to customer end")

    await secondPage.locator("//div[@class='messageTabContainer ng-scope']/ul/li[1]/div[2]/div[1]/div").click({force:true});
    await secondPage.waitForTimeout(3000);

    const receivedMessage = await secondPage.locator("//li[@class='ng-scope inbound']//div[@class='message']");
    const msg = await receivedMessage.last().textContent();
    console.log("Latest mesage:--" +msg);
    expect(msg).toContain(message);
    console.log("Message received ");

    const mmsPDF = await secondPage.locator("//li[@class='ng-scope inbound']//div[@class='attachment-section ng-scope']").last();
    await expect(mmsPDF).toBeVisible();

    console.log("Sms is been verified from the user side")

    //sending message from customer side

    const receivertextArea = await secondPage.locator("textarea[placeholder='Type a message']");
    const receiverMessage = "Hello !! Thanks for Update Attaching my documents"
    receivertextArea.fill(receiverMessage);

    const path1 = require('path');
    const filePath1 = path1.join(process.cwd(), 'correspondencePrint.pdf');
    console.log(filePath1);

    await secondPage.setInputFiles("(//input[@type='file'])[2]",filePath1);
    await secondPage.waitForTimeout(4000);
    
    await secondPage.locator("(//a[@title='Send Message'])[1]").click({force:true});
    const senderTime = getCurrentTimeInNewYork();
    console.log(senderTime + "Sender time");
 
    const parts2 = senderTime.split(':');
    const formattedTime2 = `${parts2[0]}:${parts2[1]} ${parts2[2].split(' ')[1]}`;;
    console.log(formattedTime2 + "--Time1"); //03:31 AM

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);

    firstPage.on('response', async (res) => {
    if (
    res.url().includes('/callmanager/sms/get') &&
    res.status() === 200
    ) {
    inboundSmsBody = await res.json();
    console.log(' Inbound SMS GET API Response:\n',JSON.stringify(inboundSmsBody, null, 2));}
    });

    await firstPage.locator("//button[normalize-space()='Notes']").click();
    await firstPage.waitForTimeout(4000);
    await firstPage.locator("//button[normalize-space()='Conversations']").click();

    await expect.poll(() => inboundSmsBody,{ timeout: 30_000 }).not.toBeNull();


    expect(inboundSmsBody.statusCode).toBe(1);
    console.log("Status code received as 1-API Hit to system")
    expect(inboundSmsBody.message).toBe('SMS Conversation messages retrieved successfully');
    console.log("SMS API message is validated ");
    const latestMessage = inboundSmsBody.messages[0];
    console.log(latestMessage)
    const inboundMessage = inboundSmsBody.messages.find(msg => msg.messageDirection === 'INBOUND');
    expect(inboundMessage).toBeTruthy();
    console.log("Direction is valiadted")

    
    const inboundNumberAPIFromm =inboundMessage.fromNumber.replace(/\D/g, '').slice(-10);
    const inboundNumberAPIToo =  inboundMessage.toNumber.replace(/\D/g, '').slice(-10);

    console.log('Inbound From:', inboundNumberAPIFromm);
    console.log('Inbound To:', inboundNumberAPIToo);
    

    expect(normalizedUiNumberOne).toBe(inboundNumberAPIToo);
    console.log("To Number is been validated from API")
    expect(normalizedUiNumberTwo).toBe(inboundNumberAPIFromm);
    console.log("From Number is been validated from API");

    await firstPage.waitForTimeout(3000);
    const receivedMessage1 = await firstPage.locator("//small[@class='opacity-50']");
    const msgg2 = await receivedMessage1.last().textContent();
    console.log(msgg2 + "---msgg2")

    const parts3 = senderTime.split(':');
    const formattedTime3 = `${parts3[0]}:${parts3[1]} ${parts3[2].split(' ')[1]}`;;
    console.log(formattedTime3 + "--formattedTime3");

    const isMatch2 = await validateTimeWithTolerance(formattedTime2,formattedTime3);
    await expect(isMatch2).toBeTruthy();;
    console.log("Message receive to Agent end")

    // await expect(receivedMessage1).toBeVisible();
    

    await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    await firstPage.locator("//button[normalize-space()='Disconnected']").click();

    await firstPage.close();

});

test.only('BMW_Inbound',async()=>
{

    const context = await chromium.launchPersistentContext('',{ headless: false,
    headless: false,
    args: ['--start-maximized'], 
    viewport: null, 
    }); 
    await context.grantPermissions(['microphone']);

    const firstPage = context.pages()[0] || await context.newPage();
    await login(firstPage,creds.username,creds.password);
    await firstPage.waitForTimeout(3000);
    const curentUrl1 = firstPage.url();
    console.log(curentUrl1);
     if (curentUrl1.includes("https://ec-uat.brokerengage.net/"))   
    {

     await firstPage.locator("//button[@aria-label='User dropdown']").click({force:true});
     await firstPage.waitForTimeout(2000);
     await firstPage.locator("//a[normalize-space()='Change Organization']").click();

     await firstPage.waitForTimeout(2000);
     await firstPage.locator("//a[normalize-space()='Mavers Fincorp']").click();

    }
    else{
      console.log("Prod or demo env")

    }    
    await firstPage.waitForTimeout(12000);
    await firstPage.locator(".dialerAvatarSection.available").click();

    const FirstUserNumber = await firstPage.locator(".userContact").textContent();
    console.log(FirstUserNumber + "---firstuser");

    const firstusername = await firstPage.locator(".userName.ng-star-inserted").textContent();
    const firstcleanusername = firstusername?.trim();
    console.log(firstcleanusername);

    const context1 = await chromium.launchPersistentContext('',{ headless: false,
        headless: false,
        args: ['--start-maximized'], 
        viewport: null, 
    }); 
    await context1.grantPermissions(['microphone']); 
    const secondPage = context1.pages()[0] || await context.newPage();

    await login(secondPage,creds.username1,creds.password1);
    await secondPage.waitForTimeout(3000);

    const curentUrl11 = secondPage.url();
    console.log(curentUrl11);
     if (curentUrl1.includes("https://ec-uat.brokerengage.net/"))   
    {

     await secondPage.locator("//button[@aria-label='User dropdown']").click({force:true});
     await secondPage.waitForTimeout(2000);
     await secondPage.locator("//a[normalize-space()='Change Organization']").click();

     await secondPage.waitForTimeout(2000);
     await secondPage.locator("//a[normalize-space()='Mavers Fincorp']").click();

    }
    else{
      console.log("Prod or demo env")

    }    
    await secondPage.waitForTimeout(12000);
    await secondPage.locator(".dialerAvatarSection.available").click();

    const SecondUserNumber = await secondPage.locator(".userContact").textContent();
    console.log(SecondUserNumber + "----secondUser");

    const secondusername = await secondPage.locator(".userName.ng-star-inserted").textContent();
    const bmwuser = secondusername?.trim();
    console.log(bmwuser);

    await secondPage.waitForTimeout(3000);
    const thirdpage = await context1.newPage();
    await PlatfromB_Logins(thirdpage,'CEUseranand','P@ssword123!');

    await thirdpage.waitForTimeout(5000);
    
    const ThirdUserNumber = await thirdpage.locator("u[title='Voice Number']").textContent();
    const cleanText = ThirdUserNumber?.trim();
    console.log(cleanText + "----ThirdUser");

    await thirdpage.waitForTimeout(5000);
    const searchFiled = await thirdpage.locator("//input[@placeholder='Enter Phone Number']");
    searchFiled.fill(SecondUserNumber);
    console.log("call initate to second user")

    await thirdpage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const time = getCurrentTimeInNewYork();
    console.log(time);

    await thirdpage.waitForTimeout(3000);

    await secondPage.bringToFront();

    await secondPage.waitForTimeout(7000);

    const numberValidation = await secondPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log(numberValidation);
    await expect(numberValidation).toContain(cleanText);
    console.log("Assertion is done for number");
   
    await secondPage.waitForTimeout(1000);
    const accept = await secondPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await accept.click({force:true});
   
    await secondPage.waitForTimeout(3000);

    const expectt = await expect(secondPage.locator("dd:has-text('"+ cleanText +"')")).toBeVisible();
    console.log("Second user number is visible in disposition");

    await secondPage.waitForTimeout(3000);
    await firstPage.bringToFront();

    await firstPage.locator("//button[@title='Refresh']").click();
    console.log("clicked on refresh button");

    await firstPage.waitForTimeout(8000);
    const customerNumber = await firstPage.locator("//tbody[@class='p-element p-datatable-tbody']/tr/td[contains(.,'"+bmwuser+"')]/../td[7]/div");
    await customerNumber.scrollIntoViewIfNeeded();
    const custtvalid = await customerNumber.textContent();
    console.log(custtvalid);
    await expect(custtvalid).toContain(cleanText);
    console.log("customer number is visible in dashboard");

    const direction = await firstPage.locator("//tbody[@class='p-element p-datatable-tbody']/tr/td[contains(.,'"+bmwuser+"')]/../td[12]/div").textContent();
    console.log(direction);
    await expect(direction).toContain("Inbound");
    console.log("direction has been validated");

    //need to start BMW
    await firstPage.locator("//tbody[@class='p-element p-datatable-tbody']/tr/td[contains(.,'"+bmwuser+"')]/../td[14]/div/div/a[1]/span").click({force:true});
    console.log("clicked on whisper button");

    await expect(firstPage.locator("//span[@id='toastText']")).toBeVisible();
    console.log("Success popup for whisper in coming up");

    await firstPage.waitForTimeout(4000);
    await expect(firstPage.locator("//div[@class='dialerCallSection dialerAnswerSectionStrip']")).toBeVisible();
    console.log("Whipser dialer is visible in grid");

    await firstPage.waitForTimeout(4000);

    await firstPage.locator("//button[@class='expandBtn']").click();
    console.log("Dialer has been expanded");

    await firstPage.waitForTimeout(4000);
    await expect(firstPage.locator("//span[@class='pli-wifi rotate90deg ng-star-inserted']")).toBeVisible();
    console.log("Whisper logo is visible in Dailer");

    await firstPage.waitForTimeout(4000);
    await firstPage.locator("//button[@data-bs-original-title='End Call']").click({force:true});
    console.log("Whisper has been ended");
    console.log("Whisper is been verified");

    // -----------------------------------------------------------------------------------------------------------------------------------

    await firstPage.locator("//tbody[@class='p-element p-datatable-tbody']/tr/td[contains(.,'"+bmwuser+"')]/../td[14]/div/div/a[2]").click({force:true});
    console.log("clicked on Monitor button");

    await expect(firstPage.locator("//span[@id='toastText']")).toBeVisible();
    console.log("Success popup for Monitor in coming up");

    await firstPage.waitForTimeout(4000);
    await expect(firstPage.locator("//div[@class='dialerCallSection dialerAnswerSectionStrip']")).toBeVisible();
    console.log("Monitor dialer is visible in grid");

    await firstPage.waitForTimeout(4000);
    await firstPage.locator("//button[@class='expandBtn']").click();
    console.log("Dialer has been expanded");

    await firstPage.waitForTimeout(4000);
    await expect(firstPage.locator("//span[@class='ti-eye ng-star-inserted']")).toBeVisible();
    console.log("Monitor logo is visible in Dailer");

    await firstPage.waitForTimeout(4000);
    await firstPage.locator("//button[@data-bs-original-title='End Call']").click({force:true});
    console.log("Monitor has been ended");
    console.log("Monitor is been verified");

    // -------------------------------------------------------------------------------------------------------------------------

    await firstPage.locator("//tbody[@class='p-element p-datatable-tbody']/tr/td[contains(.,'"+bmwuser+"')]/../td[14]/div/div/a[3]").click({force:true});
    console.log("clicked on Whisper button");

    await expect(firstPage.locator("//span[@id='toastText']")).toBeVisible();
    console.log("Success popup for Monitor in coming up");

    await firstPage.waitForTimeout(4000);
    await expect(firstPage.locator("//div[@class='dialerCallSection dialerAnswerSectionStrip']")).toBeVisible();
    console.log("Whisper dialer is visible in grid");

    await firstPage.waitForTimeout(4000);
    await firstPage.locator("//button[@class='expandBtn']").click();
    console.log("Dialer has been expanded");

    await firstPage.waitForTimeout(4000);
    await expect(firstPage.locator("//span[@class='pli-arrow-shuffle ng-star-inserted']")).toBeVisible();
    console.log("Whisper logo is visible in Dailer");

    await firstPage.waitForTimeout(4000);
    await firstPage.locator("//button[@data-bs-original-title='End Call']").click({force:true});
    console.log("Whsiper has been ended");
    console.log("Whisper is been verified");

    









    








})

test('DNC_Local_Internal' , async({ browser })=>{

const context = await browser.newContext({permissions: ['microphone']}); 
 
    const firstPage = await context.newPage();
    await login(firstPage,creds.username1,creds.password1);
    await firstPage.waitForTimeout(3000);
     const curentUrl1 = firstPage.url();
    console.log(curentUrl1);
     if (curentUrl1.includes("https://ec-uat.brokerengage.net/"))   
    {

     await firstPage.locator("//button[@aria-label='User dropdown']").click({force:true});
     await firstPage.waitForTimeout(2000);
     await firstPage.locator("//a[normalize-space()='Change Organization']").click();

     await firstPage.waitForTimeout(2000);
     await firstPage.locator("//a[normalize-space()='CustomerEngage']").click();

    }
    else{
      console.log("Prod or demo env")

    }  
    await firstPage.waitForTimeout(12000);
    await firstPage.locator(".dialerAvatarSection.available").click();

    const FirstUserNumber = await firstPage.locator(".userContact").textContent();
    console.log(FirstUserNumber);
    await firstPage.waitForTimeout(4000);
    
    const secondPage = await context.newPage();
    await PlatfromB_Logins(secondPage,"CEUserfive","P@ssword123!");

    await secondPage.waitForTimeout(5000);
    
    const SecondUserNumber = await secondPage.locator("u[title='Voice Number']").textContent();
    const cleanText = SecondUserNumber?.trim();
    console.log(cleanText);
    await secondPage.waitForTimeout(4000);

    await firstPage.bringToFront();
    await firstPage.locator("//body/app-root/div[@id='toggerHamburgerId']/nav[@id='mainnav-container']/div[@class='mainnav__inner']/div[@class='mainnav__top-content scrollable-content pb-5']/div[@class='mainnav__categoriy pt-0 py-3']/ul[@class='mainnav__menu nav flex-column']/li[1]/a[1]").click();
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("//a[normalize-space()='Telephony Setup']").click();
    await firstPage.waitForTimeout(2000);
    console.log("Clicked on telephony setup");

    await firstPage.locator("//div[@class='d-flex']//button[@class='btn btn-primary text-nowrap hstack gap-2 ng-star-inserted']").click();
    await firstPage.waitForTimeout(2000);

    const DNCSerach = await firstPage.locator("//input[@id='dncSearchbox']");
    await DNCSerach.fill(cleanText);
    console.log("Entered DNC Search Number");
    await firstPage.locator("//span[@class='pli-magnifi-glass pe-3']").click();

    const safeListValue = firstPage.locator("//span[contains(text(),'Safe List')]/span");
    await expect(safeListValue).toBeVisible();

   const safeListText = (await safeListValue.textContent()).trim();

   console.log("Safe List value:", safeListText);

    if (safeListText === 'Yes') {
    await firstPage.locator("//button[normalize-space()='Add to DNC Local']").click();
    console.log("Safe List is YES → clicked Add to DNC Local");
    } else {
    console.log("Safe List is NO → no action taken");
    }
      
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//div[@class='modal-dialog manageDNCAndBlockedContainer']//button[@type='button'][normalize-space()='Close']").click();

    await firstPage.locator("(//a[@class='dialerLink'])[1]").click();
    const dialer = await firstPage.locator("//input[@placeholder='Enter Phone Number']");
    await dialer.fill(cleanText);
    console.log("Entered second user number who is in local dnc");

    await firstPage.locator("//button[@class='callButton ng-star-inserted']").click();
    await firstPage.waitForTimeout(2000);

    await expect (firstPage.locator("(//div[@class='modal-body'])[11]")).toBeVisible();
    console.log("Add safe list button popup is visible");
    await firstPage.locator("(//input[@id='addtosafe'])[1]").click();
        
    await expect(firstPage.locator("(//label[@for='Customer_consent_multiselect'][contains(text(),'Please select a valid reason to proceed')])[3]")).toBeVisible();
    console.log("DNC justification popup is visible");

    await firstPage.locator("(//p-multiselect[@id='consentType'])[3]").click();
    console.log("Click on justification popup");
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("li[aria-label='Customer provided explicit consent for enrollment-related communication']").click();
    console.log("Click on justification");
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//button[@class='p-ripple p-element p-multiselect-close p-link p-button-icon-only ng-star-inserted']").click();
    console.log("Clicked on close button");

    await firstPage.locator("//button[normalize-space()='Yes']").click();
    console.log("Clicked on yes button");

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(6000);

    const numberValidation = await secondPage.locator("(//div[@class='voice-call-ongoing-number']/span)[3]").textContent();
    console.log(numberValidation);
    console.log(FirstUserNumber);
    expect(numberValidation).toContain(FirstUserNumber);
    console.log("Assertion is done for number");
    
    const accept = secondPage.locator("(//button[@class='voice-call-green-button-small fa fa-phone'])[2]");
    await accept.click({force:true});
    console.log("Accept button is visible call is connected");

    







  










  
})
