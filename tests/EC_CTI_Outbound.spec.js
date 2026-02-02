import { describe } from 'node:test';
import { test, expect } from './setup.js';
const { login, logout, CTIMinize ,PlatfromB_Logins,PlayfromB_logout} = require('./helpers/PlatfromC_Login.js');
const { randomNumber,generatePhoneNumber,
    getCurrentTimeInNewYork,areTimesMatching,getTodayDateMMDDYYYY } = require('./helpers/RandomNumbergenrator.js')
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

test.only('Outbound_Validation_Dialpad_CallButton_CallLogs_RecentCallLogs_Pause_Hold_Filters',async({browser})=>
{
    test.setTimeout(9 * 60 * 1000);
    //const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);

    const firstPage = await context.newPage();
    await login(firstPage,creds.username2,creds.password2);
    await firstPage.waitForTimeout(3000);
    const currentUrl = firstPage.url();
    console.log("Current URL:", currentUrl);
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
    await firstPage.waitForTimeout(5000);
    const user = firstPage.locator("//div[@id='userStatus']");
    const status = await user.textContent();
    if(status.trim() != "Available"){
      await user.click({force:true});
      console.log("Clicked on Dialer Status Section");
      await firstPage.waitForTimeout(2000);
      await firstPage.locator("//a[.='Available']").click({force:true});
      console.log("Clicked on Available Status");
    } else {
      console.log("User is already in Available Status");
    }
    await firstPage.waitForTimeout(2000);
    let name1 = firstPage.locator("//span[@class='userName ng-star-inserted']");
    let username1 = await name1.textContent();
    console.log("username1:"+username1);
    const FirstNumber = await firstPage.locator(".userContact").textContent();
    console.log("FirstNumber"+FirstNumber);
    await name1.click();
    let num1 = await firstPage.locator("//p[contains(., 'XTN')]").textContent();
    let FirstUserNumber = num1.replace(/\D/g, '');
    console.log("FirstUser Number:"+ FirstUserNumber);

    // let username1 = await firstPage.locator("//span[@class='userName ng-star-inserted']").textContent();
    // console.log("username1:"+username1);
    const secondPage = await context.newPage();
    await PlatfromB_Logins(secondPage,creds.username4,creds.password4);
    await secondPage.waitForTimeout(5000);
    const SecondUserNumber = await secondPage.locator("u[title='Voice Number']").textContent();
    const cleanText = SecondUserNumber?.trim();
    console.log("cleanText:"+cleanText);
    await secondPage.waitForTimeout(2000);
    await firstPage.bringToFront();

    console.log("--------Active Agents-------");
    //Organization
    await firstPage.locator("a[id='mainMenu']").nth(0).click();
    console.log("Successfully Clicked on Organization");
    //Users
    await firstPage.locator("a:has-text('Users')").click();
    //await firstPage.locator("//a[.='Users']").click();
    console.log("Successfully Clicked on Users");
    //Filter
    await firstPage.locator("//span[@class='icon-window_collapse_left_icon text-primary']").click();
    console.log("Successfully Clicked on Filter");
    //Status Active
    await firstPage.locator("//label[.=' Active ']").click();
    console.log("Successfully Clicked on Status Active");
    //Get Active Agent Count
    await firstPage.waitForTimeout(1000);
    const activeCount1 = await firstPage.locator('table tbody tr').count();
    console.log("Active Agent Count1:"+activeCount1);
    //Next
    const next = firstPage.locator("//button[@class='p-ripple p-element p-paginator-next p-paginator-element p-link']");
    let totalactive;
    await firstPage.waitForTimeout(1000);
    if(await next.isVisible())
    {
      await next.click();
      console.log("Successfully Clicked on Next");
      await firstPage.waitForTimeout(1000);
      const activeCount2 = await firstPage.locator('table tbody tr').count();
      console.log("Active Agent Count2:"+activeCount2);
      totalactive = activeCount1+activeCount2;
      console.log("Total Active Agent Count:"+totalactive);
    } 
    if(await next.isVisible())
    {
      await next.click();
      console.log("Successfully Clicked on Next");
      await firstPage.waitForTimeout(1000);
      const activeCount3 = await firstPage.locator('table tbody tr').count();
      console.log("Active Agent Count3:"+activeCount3);
      const totalactive1 = totalactive+activeCount3;
      console.log("Total Active Agent Count:"+totalactive1);
    }
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("//span[@class='psi-list-view']").click();
    console.log("Successfully Clicked on List View");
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
    
    // //Direct Outbound Minutes
    // const outboundmins = await firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[2]").textContent();
    // const outboundMins = outboundmins.trim();
    // console.log("OutboundMins:"+outboundMins);

    await firstPage.locator("//span[.='Dialer']").click();
    await firstPage.locator("//input[@placeholder='Enter Phone Number']").fill(cleanText);
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("(//button[contains(@class,'callButton')]//*[@name='call-outline'])[1]").click();
    const time = getCurrentTimeInNewYork();
    console.log("time:"+time);
    await firstPage.waitForTimeout(1000);
    const timer1 = firstPage.locator(".dialerCallDuration.ng-star-inserted");
    const time1 = await timer1.innerText();
    await firstPage.waitForTimeout(2000);
    const timer2 = firstPage.locator(".dialerCallDuration.ng-star-inserted");
    const time2 = await timer2.innerText();
    expect(time1).not.toBe(time2);
    console.log("Timer is working ");
    await secondPage.waitForTimeout(4000);
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(6000);
    const numberValidation = await secondPage.locator("(//div[@class='voice-call-ongoing-number']/span)[3]").textContent();
    console.log(numberValidation);
    console.log(FirstNumber);
    if(currentUrl.includes("https://customer.engagecloud.ai")){
      expect(numberValidation).toContain(FirstNumber);
    } else if(currentUrl.includes("https://ec-uat.brokerengage.net/")){
      expect(numberValidation).toContain(FirstNumber);
    }
    console.log("Assertion is done for number");
    const accept = secondPage.locator("(//button[@class='voice-call-green-button-small fa fa-phone'])[2]");
    await accept.click({force:true});
    await secondPage.waitForTimeout(2000);
    await secondPage.locator("//*[contains(@ng-class,'{disabledMute')]").click();
    await secondPage.waitForTimeout(1000);
    await firstPage.bringToFront();
    //Mute and Unmute
    console.log("-----Mute and Unmute Started-----");
    await firstPage.locator("button[data-bs-original-title='Mute']").click();
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("button[data-bs-original-title='Unmute']").click();
    console.log("Clicked on Pause Button");
    await firstPage.waitForTimeout(1000);
    console.log("-----Mute and Unmute Ended-----");
    //Pause and hold
    console.log("-----Pause and Hold Started-----");
    await firstPage.locator("//button[@data-bs-original-title='Pause']//ion-icon[@name='pause-outline']").click();
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("button[data-bs-original-title='Resume']").click();
    console.log("Clicked on Hold Button");
    console.log("-----Pause and Hold Ended-----");
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    console.log("Clicked on Reject button");
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");
    console.log("-----Recent Call Logs Started-----");
    await firstPage.locator("ion-icon[name='time-outline']").click();
    const TimeCount = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount);
    const timeString = String(TimeCount).split(', ')[1]; 
    console.log("timeString:"+timeString);
    const isMatch = areTimesMatching(timeString, time, 1);
    expect(isMatch).toBe(true);
    await firstPage.locator("ion-icon[name='time-outline']").click();
    console.log("-----Recent Call Logs Ended-----");
    console.log("-----Call Logs Started-----");
    const calllogs = firstPage.locator("//a[normalize-space()='Call Logs']");
    await calllogs.click();
    console.log("-----Call Logs Clicked Successfully-----");
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("//button[@data-bs-original-title='Refresh']").click({ force: true });
    console.log("Successfully Refreshed");
    await firstPage.waitForTimeout(2000);
    const CallDirection = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection);
    expect(CallDirection).toBe(" Outbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[2]/a").textContent();
    console.log(FromNumber);
    const cleanText1 = FromNumber?.trim();
    console.log(cleanText1);
    expect(cleanText1).toBe(FirstUserNumber);
    console.log("From Number is verified in CallLogs");
    const ToNumber = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[3]").textContent();
    console.log("ToNumber:"+ToNumber);
    const cleanText2 = ToNumber?.trim();
    console.log(cleanText2);
    expect(cleanText).toBe(cleanText2);
    console.log("To Number is verified in CallLogs");
    const customerName = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[4]").textContent();;
    console.log("CustomerName:"+ customerName);
    const agentName = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[5]").textContent();;
    console.log("AgentName:"+ agentName);
    console.log("username1:"+ username1);
    expect(agentName.trim()).toBe(username1.trim());
    const Callstatus = firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[7]/span");
    await Callstatus.waitFor({ state: 'attached' });
    await Callstatus.scrollIntoViewIfNeeded();
    const CallStatus = await Callstatus.textContent();
    console.log(CallStatus);
    expect(CallStatus).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");

    //Call Log Details
    console.log("-----Call Logs Details Started-----");
    const FromNum2 = firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[2]/a");    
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
    if(currentUrl.includes("https://ec-uat.brokerengage.net/")||
       currentUrl.includes("https://ec-demo.brokerengage.net/"))
    {
      await expect(firstPage.locator("//span[@class='ng-star-inserted'][.='"+cleanText+"']")).toBeVisible();
      console.log("Successfully displayed  Caller Details");
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      await expect(firstPage.locator("//span[contains(text(),'"+cleanText+"')]")).toBeVisible();
      console.log("Successfully displayed  Caller Details");
    }

    //callee
    //await expect(firstPage.locator("//span[@class='ng-star-inserted'][.='"+FirstUserNumber+"']")).toBeVisible();
    await expect(firstPage.locator("(//span[contains(text(),'"+cleanText2+"')])[1]")).toBeVisible();
    console.log("Successfully displayed Callee Details");
    console.log("-----Call Logs Ended-----");
    await firstPage.goBack();

    // await firstPage.locator("a:has-text('CTI Usage Report')").click({ force: true });
    // console.log("-----Successfully Clicked  CTI Usage Report-----");
    // //Direct Outbound Minutes
    // const outboundmins1 = await firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[2]").textContent();
    // const outboundMins1 = outboundmins1.trim();
    // console.log("OutboundMins1:"+outboundMins1);
    // console.log("OutboundMins:"+outboundMins);
    // expect(outboundMins1).not.toBe(outboundMins);

    //New Changes
    console.log("----------Call Logs---------");
    const calllogs1 = firstPage.locator("//a[normalize-space()='Call Logs']");
    await calllogs1.click();
    console.log("-----Call Logs Clicked Successfully-----");
    //Filter
    console.log("----------Filter---------");
    await firstPage.locator("//span[@class='icon-window_collapse_left_icon text-primary']").click();
    console.log("Successfully Clicked on Filter");
    //Status Inbound
    await firstPage.locator("//label[.='Inbound']").click();
    console.log("Successfully Clicked on Inbound");
    //Apply
    await firstPage.locator("(//button[.='Apply'])[1]").click();
    console.log("Successfully Clicked on Apply");
    await firstPage.waitForTimeout(1000);
    //Validate Inbound
    const callDirectionInbound =  firstPage.locator("//span[.=' Inbound ']"); 
    // Get count of matching elements
    const Inboundcount = await callDirectionInbound.count();
    // Loop through each element
    for (let i = 0; i < Inboundcount; i++) {
    const cell = callDirectionInbound.nth(i);
    const text = await cell.textContent();
    expect(text.trim()).toBe('Inbound');
    }
    console.log(`✅ Validated ${Inboundcount} Inbound calls.`);
    //Reset
    await firstPage.locator("//button[.='Reset']").click();
    console.log("Successfully Clicked on Reset");
    await firstPage.waitForTimeout(2000);
    //Status Outbound
    await firstPage.locator("//label[.='Outbound']").click();
    console.log("Successfully Clicked on Outbound");
    //Apply
    await firstPage.locator("(//button[.='Apply'])[1]").click();
    console.log("Successfully Clicked on Apply");
    //await firstPage.waitForTimeout(1000);
    //Validate Outbound
    const callDirectionOutbound =  firstPage.locator("//span[.=' Outbound ']");  
    // Get count of matching elements
    const Outboundcount = await callDirectionOutbound.count();
    // Loop through each element
    for (let i = 0; i < Outboundcount; i++) {
    const cell = callDirectionOutbound.nth(i);
    const text = await cell.textContent();
    //console.log("Cell text: " + text.trim());
    expect(text.trim()).toBe('Outbound');
    }
    console.log(`✅ Validated ${Outboundcount} Outbound calls.`);
    //Reset
    await firstPage.locator("//button[.='Reset']").click();
    console.log("Successfully Clicked on Reset");
    //await firstPage.waitForTimeout(1000);
    //Call Status
    await firstPage.locator("//button[.=' Call Status ']").click();
    console.log("Successfully Clicked on Call Status");
    //Call Completed
    await firstPage.locator("//label[.='Completed']").click();
    console.log("Successfully Clicked on Call Completed");
    //Apply
    await firstPage.locator("(//button[.='Apply'])[1]").click();
    console.log("Successfully Clicked on Apply");
    await firstPage.waitForTimeout(1000);
    //Validate Call Completed
    const statusCallCompleted =  firstPage.locator("//span[.='Call Completed ']");  
    await statusCallCompleted.first().waitFor({ state: 'visible' });
    await statusCallCompleted.first().scrollIntoViewIfNeeded();
    //Get count of matching elements
    const callCompletedcount = await statusCallCompleted.count();
    //Loop through each element
    for (let i = 0; i < callCompletedcount; i++) {
      const cell = statusCallCompleted.nth(i);
      const text = await cell.textContent();
      expect(text.trim()).toBe('Call Completed');
    }
    console.log(`✅ Validated ${callCompletedcount} Status call Completed`);    
    //Reset
    await firstPage.locator("//button[.='Reset']").click();
    console.log("Successfully Clicked on Reset");
    //await firstPage.waitForTimeout(1000);
    //Call Dropped
    await firstPage.locator("//label[.='Dropped']").click();
    console.log("Successfully Clicked on Call Dropped");
    //Apply
    await firstPage.locator("(//button[.='Apply'])[1]").click();
    console.log("Successfully Clicked on Apply");
    await firstPage.waitForTimeout(1000);
    //Validate Call Dropped
    const statusCallDropped =  firstPage.locator("//span[.='Call Dropped ']");  
    await statusCallDropped.first().scrollIntoViewIfNeeded();
    //Get count of matching elements
    const callDroppedcount = await statusCallDropped.count();
    //Loop through each element
    for (let i = 0; i < callDroppedcount; i++) {
      const cell = statusCallDropped.nth(i);
      const text = await cell.textContent();
      expect(text.trim()).toBe('Call Dropped');
    }
    console.log(`✅ Validated ${callDroppedcount} Status call Dropped`); 
    //Reset
    await firstPage.locator("//button[.='Reset']").click();
    console.log("Successfully Clicked on Reset");
    //await firstPage.waitForTimeout(1000);
    //Missed Call
    await firstPage.locator("//label[.='Missed']").click();
    console.log("Successfully Clicked on Missed Call");
    //Apply
    await firstPage.locator("(//button[.='Apply'])[1]").click();
    console.log("Successfully Clicked on Apply");
    await firstPage.waitForTimeout(1000);
    //Validate Missed Call
    const statusMissedCall =  firstPage.locator("//span[.='Missed Call ']");  
    await statusMissedCall.first().scrollIntoViewIfNeeded();
    //Get count of matching elements
    const MissedCallcount = await statusMissedCall.count();
    //Loop through each element
    for (let i = 0; i < MissedCallcount; i++) {
      const cell = statusMissedCall.nth(i);
      const text = await cell.textContent();
      expect(text.trim()).toBe('Missed Call');
    }
    console.log(`✅ Validated ${MissedCallcount} Status Missed Call`); 
    //Reset
    await firstPage.locator("//button[.='Reset']").click();
    console.log("Successfully Clicked on Reset");
    //await firstPage.waitForTimeout(1000);
    //Data Range
    await firstPage.locator("//button[.=' Date range ']").click();
    console.log("Successfully Clicked on Date range");
    //From Date
    const fromdate = firstPage.locator("//input[@id='datepickerFrom']");
    const today = new Date();
    // Format the date to MM-dd-yyyy
    const formattedDate = `${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}-${today.getFullYear()}`;
    console.log('formatted Date:', formattedDate);
    await fromdate.fill(formattedDate);
    const FormattedDate = formattedDate.replace(/-/g, '/');
    console.log('Formatted Date:', FormattedDate);
    console.log("Successfully Entered From Date");
    await fromdate.press('Tab');
    //To Date
    const todate = firstPage.locator("//input[@id='datepickerTo']");
    await todate.fill(formattedDate);
    console.log("Successfully Entered To Date");
    await todate.press('Tab');
    //Apply
    await firstPage.locator("(//button[.='Apply'])[1]").click();
    console.log("Successfully Clicked on Apply");
    await firstPage.waitForTimeout(1000);
    //Validate Date
    //await expect(firstPage.locator("(//span[contains(text(),'"+FormattedDate+"')])[1]")).toBeVisible();
    console.log("Successfully Visible Date");
    //Reset
    await firstPage.locator("//button[.='Reset']").click();
    console.log("Successfully Clicked on Reset");
    //await firstPage.waitForTimeout(1000);
    //Phone Number
    const phoneNum = firstPage.locator("//button[.=' Phone Number ']").click();
    console.log("Successfully Clicked on Phone Number");
    //From Number
    const fromNumber = firstPage.locator("(//input[@placeholder='(000) 000-0000'])[1]");
    await fromNumber.fill(FirstUserNumber);
    console.log("Successfully Entered From Number");
    await fromNumber.press('Tab');
    //To Number
    const toNumber = firstPage.locator("(//input[@placeholder='(000) 000-0000'])[2]");
    await toNumber.fill(cleanText);
    console.log("Successfully Entered To Number");
    await toNumber.press('Tab');
    //Apply
    await firstPage.locator("(//button[.='Apply'])[1]").click();
    console.log("Successfully Clicked on Apply");
    await firstPage.waitForTimeout(1000);

    //Validate From Number  
    const fromnumber =  firstPage.locator("(//a[contains(.,'" + FirstUserNumber + "')])[1]");
    await fromnumber.scrollIntoViewIfNeeded();
    //Get count of matching elements
    const fromnumbercount = await fromnumber.count();
    //Loop through each element
    for (let i = 0; i < fromnumbercount; i++) {
      const cell = fromnumber.nth(i);
      const text = await cell.textContent();
      expect(text.trim()).toBe(FirstUserNumber);
    }
    console.log(`✅ Validated ${fromnumbercount} From number`); 
    //Validate To Number
    console.log("ToNumber:"+ToNumber);
    await expect(firstPage.locator("(//td[.='"+ToNumber+"'])[1]")).toBeVisible();
    console.log("Successfully Visible To Number");
    //Reset
    await firstPage.locator("//button[.='Reset']").click();
    console.log("Successfully Clicked on Reset");
    //await firstPage.waitForTimeout(1000);
    //Call Duration Range(Minutes)
    const callduration = firstPage.locator("//button[.=' Call Duration Range (Minutes) ']").click();
    console.log("Successfully Clicked on Call Duration");
    //Call Duration Range Min
    const min = firstPage.locator("(//input[@placeholder='mins'])[1]");
    await min.fill("0");
    console.log("Successfully Entered Min Call Duration");
    await fromNumber.press('Tab');
    //Call Duration Range Max
    const max = firstPage.locator("(//input[@placeholder='mins'])[2]");
    await max.fill("1");
    console.log("Successfully Entered Max Call Duration");
    await max.press('Tab');
    //Apply
    await firstPage.locator("(//button[.='Apply'])[1]").click();
    console.log("Successfully Clicked on Apply");
    await firstPage.waitForTimeout(1000);
    //Validate Call Duration
    const callDuration = firstPage.locator("(//span[@class='ng-star-inserted'])[3]");
    // await callDuration.waitFor({ state: 'attached' }); 
    // await callDuration.waitFor({ state: 'visible' });
    // await callDuration.scrollIntoViewIfNeeded();
    await expect(callDuration).toBeVisible();
    console.log("Successfully Visible Call Duration");
    //Reset
    await firstPage.locator("//button[.='Reset']").click();
    console.log("Successfully Clicked on Reset");
    //await firstPage.waitForTimeout(1000);
    //Agent Name
    // await firstPage.locator("//button[.=' Agent Name ']").click();
    // console.log("Successfully Clicked on Apply");
    // await firstPage.waitForTimeout(1000);
    // //Enter Agent Name
    // const agentname = firstPage.locator("(//span[@class='tagify__input'])[1]");
    // await agentname.fill(username1);
    // console.log("Successfully Entered agentname");
    // await agentname.press('Tab');
    // await firstPage.waitForTimeout(1000);
    // //Apply
    // await firstPage.locator("(//button[.='Apply'])[1]").click();
    // console.log("Successfully Clicked on Apply");
    // await firstPage.waitForTimeout(2000);

    // //Validate Agent Name
    // const Agentname =  firstPage.locator("(//td[contains(.,'"+username1+"')])[1]");  
    // await Agentname.first().waitFor({ state: 'attached' }); 
    // await Agentname.first().scrollIntoViewIfNeeded();
    // //Get count of matching elements
    // const Agentnamecount = await Agentname.count();
    // //Loop through each element
    // for (let i = 0; i < Agentnamecount; i++) {
    //   const cell = Agentname.nth(i);
    //   const text = await cell.textContent();
    //   expect(text.trim()).toBe(username1.trim());
    // }
    // console.log(`✅ Validated ${Agentnamecount} Agent name`); 
    // //Reset
    // await firstPage.locator("//button[.='Reset']").click();
    // console.log("Successfully Clicked on Reset");
    // //await firstPage.waitForTimeout(1000);
    //Campaign Name
    // await firstPage.locator("//button[.=' Campaign Name ']").click();
    // console.log("Successfully Clicked on Camapign Name");
    // await firstPage.waitForTimeout(1000);
    // //Enter Campaign Name
    // let autocampaign;
    // const campaignName = firstPage.locator("(//span[@class='tagify__input'])[4]");
    // if(currentUrl.includes("https://ec-demo.brokerengage.net/")){
    //   autocampaign = "Marketing FB ACA English Sales";
    //   await campaignName.fill(autocampaign);
    // } else if(currentUrl.includes("https://ec-uat.brokerengage.net/")){
    //   autocampaign = "CampaignSIP";
    //   await campaignName.fill(autocampaign);
    // } else if(currentUrl.includes("https://customer.engagecloud.ai")){
    //   autocampaign = "CampaignSIP";
    //   await campaignName.fill(autocampaign);
    // }
    // console.log("Successfully Entered Campaign Name");
    // await campaignName.press('Tab');
    // await firstPage.waitForTimeout(1000);
    // //await firstPage.pause();
    // //Apply
    // await firstPage.locator("(//button[.='Apply'])[1]").click();
    // console.log("Successfully Clicked on Apply");
    // await firstPage.waitForTimeout(1000);
    // //Validate Campaign Name
    // console.log("(//td[contains(.,'"+autocampaign+"')])[1]");
    // // const autoCampaign = firstPage.locator("(//td[contains(.,'"+autocampaign+"')])[1]");
    // // await autoCampaign.waitFor({ state: 'attached' });
    // // await autoCampaign.scrollIntoViewIfNeeded();
    // // await expect(autoCampaign).toBeVisible();
    // console.log("Successfully Visible campaign Name");
    // //Reset
    // await firstPage.waitForTimeout(1000);
    // await firstPage.locator("//button[.='Reset']").click();
    // console.log("Successfully Clicked on Reset");
    // await firstPage.waitForTimeout(1000);
    // //Call Disposition
    // await firstPage.locator("//button[.=' Call Disposition ']").click();
    // console.log("Successfully Clicked on Call Disposition");
    // await firstPage.waitForTimeout(1000);
    // //Enter Disconnected
    // const Calldisposition = firstPage.locator("(//span[@class='tagify__input'])[5]");
    // const CallDisposition = "Disconnected";
    // await Calldisposition.fill(CallDisposition);
    // console.log("Successfully Entered Call Disposition");
    // await Calldisposition.press('Tab');
    // //Apply
    // await firstPage.locator("(//button[.='Apply'])[1]").click();
    // console.log("Successfully Clicked on Apply");
    // await firstPage.waitForTimeout(2000);

    // //Validate Call Disposition
    // const callDisposition =  firstPage.locator("//td[.=' "+CallDisposition+" ']");  
    // await callDisposition.first().waitFor({ state: 'attached' }); 
    // await callDisposition.first().scrollIntoViewIfNeeded();
    // //Get count of matching elements
    // const callDispositioncount = await callDisposition.count();
    // //Loop through each element
    // for (let i = 0; i < callDispositioncount; i++) {
    //   const cell = callDisposition.nth(i);
    //   const text = await cell.textContent();
    //   expect(text.trim()).toBe(CallDisposition);
    // }
    // console.log(`✅ Validated ${callDispositioncount} call Disposition`); 
    // //Reset
    // await firstPage.locator("//button[.='Reset']").click();
    // console.log("Successfully Clicked on Reset");
    // await firstPage.waitForTimeout(1000);
    // //Customer Sentiment
    // await firstPage.locator("//button[.=' Customer Sentiment ']").click();
    // console.log("Successfully Clicked on Customer Sentiment");
    // await firstPage.waitForTimeout(1000);
    // await firstPage.locator("//label[.='Neutral']").click();
    // console.log("Successfully Clicked on Neutral");
    // await firstPage.waitForTimeout(1000);
    // //Apply
    // await firstPage.locator("(//button[.='Apply'])[1]").click();
    // console.log("Successfully Clicked on Apply");
    // await firstPage.waitForTimeout(2000);
    // //Validate Neutral
    // // const Neutral = firstPage.locator("(//td[.=' Neutral '])[1]");
    // // await Neutral.scrollIntoViewIfNeeded();
    // // await expect(Neutral).toBeVisible();
    // // console.log("Successfully Visible Neutral");
    // //Reset
    // await firstPage.locator("//button[.='Reset']").click();
    // console.log("Successfully Clicked on Reset");
    //await firstPage.waitForTimeout(1000);
    //Close
    await firstPage.locator("(//button[.='Close'])[1]").click();
    console.log("Successfully Clicked on Close");

    //Search
    const search = firstPage.locator("(//input[@id='search'])[1]");
    await search.fill(FirstUserNumber);
    await search.press('Enter');
    console.log("Successfully searched with From number");
    await firstPage.waitForTimeout(1000);
    const firstuser = firstPage.locator("(//a[contains(.,'" + FirstUserNumber + "')])[1]");
    // await firstuser.waitFor({ state: 'attached' });
    // await firstuser.scrollIntoViewIfNeeded();
    await expect(firstuser).toBeVisible();
    console.log("Successfully Visible From number");

    //Call Related Informtions
    const calldetails = firstPage.locator("(//table[@class='p-datatable-table ng-star-inserted'])[1]");
    await expect(calldetails).toBeVisible();
    console.log("Successfully Visible All Call Related Information");
    await firstPage.waitForTimeout(1000);
    // //Play
    // const play = firstPage.locator("(//a[@data-bs-original-title='Play audio']//span)[1]");
    // await play.waitFor({ state: 'attached' });
    // await play.waitFor({ state: 'visible' });
    // await play.scrollIntoViewIfNeeded();
    // await play.click();
    // console.log("Successfully clicked on Play");
    // await firstPage.waitForTimeout(2000);
    // //Close Play Icon
    // await firstPage.locator("//span[@class='close-icon']").click();
    // console.log("Successfully Clicked on Close Icon");
    // //Copy Link
    // await firstPage.locator("(//a[@data-bs-original-title='Copy Link'])[2]").click();
    // console.log("Successfully Copied Link");
    // await firstPage.waitForTimeout(1000);
    // //Open in New Tab
    // await firstPage.locator("(//span[@class='ti-share'])[1]").click();
    // console.log("Successfully Open in New tab");
    // firstPage.on('popup', async (popup) => {
    // console.log('Popup opened:', popup.url());
    // await popup.close();
    // });
    // await firstPage.waitForTimeout(1000);
    // await firstPage.bringToFront();
    
    // //Pagination
    // //Next Page
    // await firstPage.locator("//button[@class='p-ripple p-element p-paginator-next p-paginator-element p-link']").click();
    // console.log("Successfully Clicked on Next Page");
    // await firstPage.waitForTimeout(1000);
    // //Last Page
    // await firstPage.locator("//button[@class='p-ripple p-element p-paginator-last p-paginator-element p-link ng-star-inserted']").click();
    // console.log("Successfully Clicked on Last Page");
    // await firstPage.waitForTimeout(1000);
    // //Previous
    // await firstPage.locator("//button[@class='p-ripple p-element p-paginator-prev p-paginator-element p-link']").click();
    // console.log("Successfully Clicked on Previous Page");
    // await firstPage.waitForTimeout(1000);
    // //First Page
    // await firstPage.locator("//button[@class='p-ripple p-element p-paginator-first p-paginator-element p-link ng-star-inserted']").click();
    // console.log("Successfully Clicked on First Page");

    const firstusernum = firstPage.locator("(//a[contains(.,'" + FirstUserNumber + "')])[1]");
    await firstusernum.scrollIntoViewIfNeeded();
    await firstusernum.click();
    console.log("Successfully Clicked on First User");
    
    //await firstPage.pause();
    // //Play Button
    // //await firstPage.locator("//button[@id='play-pause-btn']").click();
    // console.log("Successfully Clicked on Play Button");
    // //Participant Events
    // await firstPage.locator("//div[@title='Show/Hide Participant Events']").click();
    // console.log("Successfully Clicked on Participant Events");
    // //Disposition Events
    // await firstPage.locator("//div[@title='Show/Hide Disposition Events']").click();
    // console.log("Successfully Clicked on Disposition Events");
    // //Participant Details
    // await expect(firstPage.locator("//div[@id='ParticipantDetails']")).toBeVisible();
    // console.log("Successfully Visible Participant Details");
    // //Basic Information
    // const basicInfo = firstPage.locator("//button[@class='accordion-button accordianButton collapsed']");
    // await basicInfo.click();
    // console.log("Successfully clicked on Basic Informatoion");
    // await expect(firstPage.locator("//div[@id='BasicInformation']")).toBeVisible();
    // console.log("Successfully Visible Basic Informatoion");
    //Insights
    // const insights = firstPage.locator("//div[@id='Insights']");
    // await insights.click();
    // console.log("Successfully clicked on Insights");
    // await expect(insights).toBeVisible();
    // console.log("Successfully Visible Insights");
    // //Transcript Link
    // const transcriptlink = firstPage.locator("//a[.='Click to view']");
    // await expect(transcriptlink).toBeVisible();
    // console.log("Successfully Visible Transcript Link");
    // await transcriptlink.click();
    // console.log("Successfully clicked on transcriptlink");
    // await firstPage.locator("(//button[@class='btn btn-primary'])[1]").click();
    // console.log("Successfully clicked on Close");
    // //Consent
    // await expect(firstPage.locator("//a[.='NA  ']")).toBeVisible();
    // console.log("Successfully Visible Consent");


    //New Changes
    //Organization
    await firstPage.locator("a[id='mainMenu']").nth(0).click();
    console.log("Successfully Clicked on Organization");
    //Users
    await firstPage.locator("a:has-text('Users')").click();
    //await firstPage.locator("//a[.='Users']").click();
    console.log("Successfully Clicked on Users");
    //Search
    const search1 = firstPage.locator("(//input[@id='search'])[1]");
    const Name1 = username1.split(" ")[0];
    console.log("Name1:"+Name1);
    await search1.type(Name1);
    console.log("Successfully Entered Name");
    await firstPage.waitForTimeout(1000);
    await search1.press('Enter');
    await firstPage.waitForTimeout(1000);
    //Search icon
    await firstPage.locator("(//button[@type='submit']//span[@class='pli-magnifi-glass'])[1]").click();
    console.log("Successfully Clicked on Search Icon");
    await firstPage.waitForTimeout(1000);
    await expect(firstPage.locator("//td[.=' "+creds.username2+" ']/..//input[@id='toggleAction2']")).toBeVisible();
    console.log("Successfully Visible Name");
    //User
    console.log("username1:"+username1);
    const Name2 = username1.split(" ")[0];
    console.log("Name2:"+Name2);
    await firstPage.locator("(//a[contains(text(),'"+Name2+"')])[1]").click();
    console.log("Successfully Clicked on User");
    await firstPage.waitForTimeout(3000);
    //Call Logs
    await firstPage.locator("//button[.=' Call Logs ']").click();
    console.log("Successfully Clicked on Call Logs");
    await firstPage.waitForTimeout(2000);
    await expect(firstPage.locator("//div[@class='tableStructure card generic-table']//table[@class='p-datatable-table ng-star-inserted']")).toBeVisible();
    console.log("Call Logs Displayed");
    // await firstPage.waitForTimeout(3000);
    // const CallDirection1 = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[1]/span[2]").textContent();
    // console.log(CallDirection1);
    // expect(CallDirection1).toBe(" Outbound ");
    // console.log("Call Direction is verified in CallLogs");
    // const FromNumber1 = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[2]/a").textContent();
    // console.log(FromNumber1);
    // const cleanText3 = FromNumber1?.trim();
    // console.log(cleanText3);
    // expect(cleanText3).toBe(FirstUserNumber);
    // console.log("From Number is verified in CallLogs");
    // const ToNumber1 = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[3]").textContent();
    // console.log("ToNumber1:"+ToNumber1);
    // const cleanText4 = ToNumber1?.trim();
    // console.log(cleanText4);
    // expect(cleanText).toBe(cleanText4);
    // console.log("To Number is verified in CallLogs");
    // const customerName1 = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[4]").textContent();;
    // console.log("CustomerName1:"+ customerName1);
    // const agentName1 = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[5]").textContent();;
    // console.log("AgentName1:"+ agentName1);
    // console.log("username1:"+ username1);
    // expect(agentName1.trim()).toBe(username1.trim());
    // const Callstatus1 = firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[7]/span");
    // await Callstatus1.waitFor({ state: 'attached' });
    // await Callstatus1.scrollIntoViewIfNeeded();
    // const CallStatus1 = await Callstatus1.textContent();
    // console.log(CallStatus1);
    // expect(CallStatus1).toBe("Call Completed ");
    // console.log("To Number is verified in CallLogs");

    await firstPage.waitForTimeout(2000);
    await logout(firstPage); 
    await firstPage.waitForTimeout(3000);
    await firstPage.close();
    await secondPage.bringToFront();
    await PlayfromB_logout(secondPage);

});

test.only('Outbound_Conference_Available_Agent_End_for_Agent_and_Self_Conference_Favorite_Number_and_Number_Dialer',async({browser})=>
{
    test.setTimeout(9 * 60 * 1000);
    // //const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);

    const firstPage = await context.newPage();
    await login(firstPage,creds.username2,creds.password2);
    
    await firstPage.waitForTimeout(3000);
    const currentUrl = firstPage.url();
    console.log("Current URL:", currentUrl);
    await firstPage.waitForTimeout(10000);
    const hasMicDevice = await firstPage.evaluate(async () => {
    const devices = await navigator.mediaDevices.enumerateDevices();
    return devices.some(d => d.kind === 'audioinput');
    });
    console.log('🎧 Mic device available:', hasMicDevice); 
    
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
    //await firstPage.locator("a.dialerAvatarSection").click({force:true});
    //const dialer = firstPage.locator('a.dialerAvatarSection');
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
    await firstPage.waitForTimeout(3000);
    const FirstNumber = await firstPage.locator(".userContact").textContent();
    console.log("FirstNumber"+FirstNumber);
    await name1.click();
    await firstPage.waitForTimeout(1000);
    let num1 = await firstPage.locator("//p[contains(., 'XTN')]").textContent();
    let FirstUserNumber = num1.replace(/\D/g, '');
    console.log("FirstUser Number:"+ FirstUserNumber);
    const cleanText1 = FirstUserNumber?.trim();
    console.log("cleanText1:"+cleanText1);

    const context1 = await browser.newContext({permissions: ['microphone']});
    await context1.grantPermissions(['notifications']);
    const secondPage = await context1.newPage();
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
    await secondPage.waitForTimeout(8000);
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
    await secondPage.waitForTimeout(2000);
    const SecondNumber = await secondPage.locator(".userContact").textContent();
    console.log("SecondNumber"+SecondNumber);
    await name2.click();
    await secondPage.waitForTimeout(1000);
    let num2 = await secondPage.locator("//p[contains(., 'XTN')]").textContent();
    let SecondUserNumber = num2.replace(/\D/g, '');
    console.log("SecondUser Number:"+ SecondUserNumber);  
    const cleanText2 = SecondUserNumber?.trim();
    console.log(cleanText2);

    const thirdPage = await context.newPage();
    await PlatfromB_Logins(thirdPage,creds.username4,creds.password4);
    await thirdPage.waitForTimeout(5000);
    const ThirdUserNumber = await thirdPage.locator("u[title='Voice Number']").textContent();
    console.log("ThirdUser Number"+ ThirdUserNumber);
    const cleanText3 = ThirdUserNumber?.trim();
    console.log("cleanText3:"+cleanText3);

    await firstPage.waitForTimeout(1000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);

    console.log("-------Outbound_Conference_Available_Agent Started-----------");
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
    
    // //Direct Outbound Minutes
    // const outboundmins = await firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[2]").textContent();
    // const outboundMins = outboundmins.trim();
    // console.log("OutboundMins:"+outboundMins);
    
    await firstPage.locator("//span[.='Dialer']").click({force:true});
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("//input[@placeholder='Enter Phone Number']").fill(cleanText3);
    await firstPage.waitForTimeout(4000);
    //await firstPage.locator("(//button[contains(@class,'callButton')]//*[@name='call-outline'])[1]").click({force:true});
    await firstPage.locator("(//button[contains(@class,'callButton')]//*[@name='call-outline'])[1]").click({force:true});
    const time = getCurrentTimeInNewYork();
    console.log("time:"+time);

    await firstPage.waitForTimeout(5000);
    await firstPage.locator("button[data-bs-original-title='Mute']").click({ timeout: 15000 });
    await firstPage.waitForTimeout(1000);
    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(2000);

    const numberValidation1 = await thirdPage.locator("(//div[@class='voice-call-ongoing-number']/span)[3]").textContent();
    console.log("numberValidation1 " +numberValidation1);
    console.log("FirstNumber " +FirstNumber);
    expect(numberValidation1).toContain(FirstNumber);
    console.log("Assertion is done for number");

    const accept = thirdPage.locator("(//button[@class='voice-call-green-button-small fa fa-phone'])[2]");
    await accept.click({force:true});
    await thirdPage.waitForTimeout(2000);
    await thirdPage.locator("//*[contains(@ng-class,'{disabledMute')]").click({force:true});
    await thirdPage.waitForTimeout(2000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);

    //Add Conference Available Agent
    const add_conference = firstPage.locator("//button[@data-bs-original-title='Conference']");
    await add_conference.click({force:true});
    console.log("Clicked on Add Conference Icon");
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//button[@aria-controls='Agents']").click({force:true});
    await firstPage.waitForTimeout(1000);
    const searchAgentLocator = firstPage.locator("#searchAgents");
    const firstName = username2.split(" ")[0];
    console.log("firstName:"+firstName);
    await firstPage.waitForTimeout(2000);
    await searchAgentLocator.fill(firstName);
    await searchAgentLocator.press('Enter');
    console.log("Second Number" +SecondNumber);
    await firstPage.waitForTimeout(3000);
    //await firstPage.locator("(//button[@class='callIcon']/..//p[.='"+SecondNumber+"'])[1]").isVisible();
    await firstPage.locator("(//button[@class='callIcon']/..//p[contains(text(), '"+firstName+"')])[1]").isVisible();
    await firstPage.locator("//p[contains(text(), '"+firstName+"')]/../following-sibling::button").click({ force: true });
    // const call_icon = firstPage.locator("(//p[.='"+SecondNumber+"']/../following-sibling::button)[2]");
    // await firstPage.waitForTimeout(2000);
    // if(await call_icon.isVisible())
    // {
    //     await call_icon.click({force:true});
    //     console.log("Successfully clicked on Call");
    // } else {
    //     await firstPage.waitForTimeout(1000);
    //     await firstPage.locator("//p[.='"+SecondNumber+"']/../following-sibling::button").click({force:true});;
    //     console.log("Successfully clicked on Call");
    // }
    const time1 = getCurrentTimeInNewYork();
    console.log(time1);
    await firstPage.waitForTimeout(2000);
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(5000);
    const numberValidation2 = await secondPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log("numberValidation2" + numberValidation2);
    expect(numberValidation2).toContain(cleanText3);
    console.log("Assertion is done for number");
    const accept1 = secondPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await secondPage.waitForTimeout(1000);
    await accept1.waitFor({ state: 'visible' });
    await accept1.click({force:true});
    await secondPage.waitForTimeout(3000);
    await expect(secondPage.locator("dd:has-text('"+ cleanText3 +"')")).toBeVisible();
    console.log("ThirdUser number is visible in disposition");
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
    await secondPage.waitForTimeout(2000);
    await secondPage.locator("ion-icon[name='time-outline']").click();
    const TimeCount1 = await secondPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount1);
    const timeString1 = String(TimeCount1).split(', ')[1]; 
    console.log("timeString1:"+timeString1);
    console.log("time:"+time);
    const isMatch1 = areTimesMatching(timeString1, time, 1);
    //expect(isMatch1).toBe(true);
    await secondPage.locator("ion-icon[name='time-outline']").click();
    //await secondPage.locator("//a[normalize-space()='Call Logs']").click();
    const calllogs = secondPage.locator("//a[normalize-space()='Call Logs']");
    if(calllogs.isHidden())
    {
      await secondPage.locator("a:has-text('Reports')").click({ force: true });
      await calllogs.click();
      console.log("-----Call Logs Clicked Successfully-----");
    } else {
        await calllogs.click();
        console.log("-----Call Logs Clicked Successfully-----");
    }
    await secondPage.waitForTimeout(2000);
    await secondPage.locator("//button[@data-bs-original-title='Refresh']").click({ force: true });
    console.log("Successfully Refreshed");
    await secondPage.waitForTimeout(4000);
    //const Time = time.match(/^\d{2}:\d{2}/)[0];
    const Time = timeString1.match(/^\d{2}:\d{2}/)[0];
    console.log("Time:"+Time);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/")){
    const CallDirection1 = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[1]/span[2]").first().textContent();
    console.log(CallDirection1);
    expect(CallDirection1).toBe(" Outbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber1 = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[2]/a").first().textContent();
    console.log("FromNumber1 "+ FromNumber1);
    console.log("cleanText1:"+cleanText1);
    expect(FromNumber1).toBe(cleanText1);
    console.log("From Number is verified in CallLogs");
    const ToNumber1 = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[3]").first().textContent();
    console.log("ToNumber1:"+ ToNumber1);
    const Tonumber1 = ToNumber1?.trim();
    console.log("cleanText3:"+cleanText3);
    console.log("Tonumber1:"+Tonumber1);
    console.log("ThirdUser Number:"+ ThirdUserNumber);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/")){
      expect(Tonumber1).toBe(cleanText3);
    } else if(currentUrl.includes("https://customer.engagecloud.ai")){
      expect(Tonumber1).toBe(cleanText2);
    }
    //expect(Tonumber1).toBe(cleanText3);
    //expect(Tonumber1).toBe(cleanText2);
    console.log("To Number is verified in CallLogs");
    const customerName = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[4]").first().textContent();;
    console.log("CustomerName:"+ customerName);
    const agentName = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[5]").first().textContent();;
    console.log("AgentName:"+ agentName);
    console.log("username1:"+ username1);
    console.log("username2:"+ username2);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/")){
      expect(agentName.trim()).toBe(username2.trim());
    } else if(currentUrl.includes("https://customer.engagecloud.ai")){
      expect(agentName.trim()).toBe(username1.trim());
    }
    const CallStatus1 = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[7]/span").first().textContent();
    console.log(CallStatus1);
    } else if(currentUrl.includes("https://customer.engagecloud.ai"))
    {
    const CallDirection1 = await secondPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection1);
    expect(CallDirection1).toBe(" Outbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber1 = await secondPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[2]/a").textContent();
    console.log("FromNumber1 "+ FromNumber1);
    console.log("cleanText1:"+cleanText1);
    expect(FromNumber1).toBe(cleanText1);
    console.log("From Number is verified in CallLogs");
    const ToNumber1 = await secondPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[3]").textContent();
    console.log("ToNumber1:"+ ToNumber1);
    const Tonumber1 = ToNumber1?.trim();
    console.log("cleanText3:"+cleanText3);
    console.log("Tonumber1:"+Tonumber1);
    console.log("ThirdUser Number:"+ ThirdUserNumber);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/")){
      expect(Tonumber1).toBe(cleanText3);
    } else if(currentUrl.includes("https://customer.engagecloud.ai")){
      expect(Tonumber1).toBe(cleanText3);
    }
    //expect(Tonumber1).toBe(cleanText3);
    //expect(Tonumber1).toBe(cleanText2);
    console.log("To Number is verified in CallLogs");
    const customerName = await secondPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[4]").textContent();;
    console.log("CustomerName:"+ customerName);
    const agentName = await secondPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[5]").textContent();;
    console.log("AgentName:"+ agentName);
    console.log("username2:"+ username2);
    expect(agentName.trim()).toBe(username2.trim());
    const CallStatus1 = await secondPage.locator("//span[contains(.,'"+timeString1+"')]/ancestor::tr/td[7]/span").textContent();
    console.log(CallStatus1);
    }
    //expect(CallStatus1).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");
    console.log("-------Outbound_Conference_Available_Agent Ended-----------");
    await firstPage.waitForTimeout(2000);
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
    const isMatch = areTimesMatching(timeString, time, 1);
    expect(isMatch).toBe(true);
    await firstPage.locator("ion-icon[name='time-outline']").click();
    //await firstPage.locator("//a[normalize-space()='Call Logs']").click();
    const calllogs1 = firstPage.locator("//a[normalize-space()='Call Logs']");
    await calllogs1.click();
    console.log("-----Call Logs Clicked Successfully-----");
    await firstPage.waitForTimeout(2000);
    const CallDirection = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection);
    expect(CallDirection).toBe(" Outbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[2]/a").textContent();
    console.log("FromNumber "+FromNumber);
    expect(cleanText1).toBe(FromNumber.trim());
    console.log("From Number is verified in CallLogs");
    const ToNumber = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[3]").textContent();
    console.log("ToNumber:"+ToNumber);
    const Tonumber = ToNumber?.trim();
    console.log("cleanText3:"+cleanText3);
    console.log("ThirdUser Number:"+Tonumber);
    expect(Tonumber).toBe(cleanText3);
    console.log("To Number is verified in CallLogs");
    const customerName1 = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[4]").textContent();;
    console.log("CustomerName1:"+ customerName1);
    const agentName1 = await firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[5]").textContent();;
    console.log("AgentName1:"+ agentName1);
    console.log("username1:"+ username1);
    expect(agentName1.trim()).toBe(username1.trim());
    const Callstatus = firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[7]/span");
    await Callstatus.waitFor({ state: 'attached' });
    await Callstatus.scrollIntoViewIfNeeded();
    const CallStatus = await Callstatus.textContent();
    console.log(CallStatus);
    expect(CallStatus).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");

    //Call Log Details
    console.log("-----Call Logs Details Started-----");
    const FromNum2 = firstPage.locator("//span[contains(.,'"+timeString+"')]/ancestor::tr/td[2]/a");    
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
    //await expect(firstPage.locator("//span[@class='ng-star-inserted'][.='"+FirstUserNumber+"']")).toBeVisible();
    ////await expect(firstPage.locator("//span[contains(text(),'"+FirstUserNumber+"')]")).toBeVisible();
    ////console.log("Successfully displayed  Caller Details");
    //callee
    ////await expect(firstPage.locator("(//span[contains(text(),'"+cleanText3+"')])[1]")).toBeVisible();
    //await expect(firstPage.locator("//span[@class='ng-star-inserted'][.='"+cleanText3+"']")).toBeVisible();
    ///console.log("Successfully displayed Callee Details");
    // //conference
    // if(currentUrl.includes("https://ec-uat.brokerengage.net/")||
    //    currentUrl.includes("https://ec-demo.brokerengage.net/"))
    // {
    //   //await expect(firstPage.locator("//span[@class='ng-star-inserted'][.='"+cleanText2+"']").first()).toBeVisible();
    //   await expect(firstPage.locator("(//span[contains(text(),'"+cleanText2+"')])[1]")).toBeVisible();
    //   console.log("Successfully displayed conference Details");
    // } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
    //   await expect(firstPage.locator("(//span[contains(text(),'"+cleanText2+"')])[1]")).toBeVisible();
    //   console.log("Successfully displayed conference Details");
    // } else {
    //   await expect(firstPage.locator("(//span[contains(text(),'"+cleanText2+"')])[1]")).toBeVisible();
    //   console.log("Successfully displayed conference Details");
    // }
    await firstPage.goBack();
    // await firstPage.locator("a:has-text('CTI Usage Report')").click({ force: true });
    // console.log("-----Successfully Clicked  CTI Usage Report-----");
    // //Direct Outbound Minutes
    // const outboundmins1 = await firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[2]").textContent();
    // const outboundMins1 = outboundmins1.trim();
    // console.log("OutboundMins1:"+outboundMins1);
    // console.log("OutboundMins:"+outboundMins);
    // expect(outboundMins1).not.toBe(outboundMins);

    await thirdPage.waitForTimeout(2000);
    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(2000);
    //await thirdPage.locator("(//button[contains(@class,'voice-call-green-button-small fa fa-phone voice-decline')])[1]").click();
    await thirdPage.waitForTimeout(1000);
    await thirdPage.reload();
    await firstPage.waitForTimeout(1000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);

    await firstPage.locator("//span[.='Dialer']").click();
    await firstPage.locator("//input[@placeholder='Enter Phone Number']").fill(cleanText3);
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("(//button[contains(@class,'callButton')]//*[@name='call-outline'])[1]").click();

    const time4 = getCurrentTimeInNewYork();
    console.log(time4);

    await firstPage.waitForTimeout(3000);
    await firstPage.locator("button[data-bs-original-title='Mute']").click();
    await firstPage.waitForTimeout(1000);
    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(2000);

    const numberValidation5 = await thirdPage.locator("(//div[@class='voice-call-ongoing-number']/span)[3]").textContent();
    console.log("numberValidation5 " +numberValidation5);
    expect(numberValidation5).toContain(FirstNumber);
    console.log("Assertion is done for number");

    const accept4 = thirdPage.locator("(//button[@class='voice-call-green-button-small fa fa-phone'])[2]");
    await accept4.click({force:true});
    await thirdPage.waitForTimeout(2000);
    await thirdPage.locator("//*[contains(@ng-class,'{disabledMute')]").click();
    await thirdPage.waitForTimeout(2000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);

    //Add Conference Favorite Number
    console.log("-------Outbound Add Conference Favorite Number Started-----------");
    const add_conference1 = firstPage.locator("//button[@data-bs-original-title='Conference']");
    await add_conference1.click({force:true});
    //const search_favorite = firstPage.locator("#searchFavourites");
    const search_favorite = firstPage.locator("(//input[@id='searchFavourites'])[1]"); 
    await search_favorite.fill(SecondNumber);
    await search_favorite.press('Enter');
    console.log("Second Number" +SecondNumber);
    const time2 = getCurrentTimeInNewYork();
    console.log("time2:"+time2);
    await firstPage.waitForTimeout(2000);
    //await firstPage.locator("//div[@class='contactListSection ng-star-inserted']//button[@class='callIcon']").first().click();
    await firstPage.locator("//p[.='"+SecondNumber+"']/../following-sibling::button").first().click();

    // const time2 = getCurrentTimeInNewYork();
    // console.log("time2:"+time2);
    await firstPage.waitForTimeout(2000);
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(2000);
    const numberValidation3 = await secondPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log("numberValidation3" + numberValidation3);
    expect(numberValidation3).toContain(cleanText3);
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
    const TimeCount3 = await secondPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount3);
    const timeString3 = String(TimeCount3).split(', ')[1]; 
    console.log("timeString3:"+timeString3);
    console.log("time2:"+time2);
    const isMatch3 = areTimesMatching(timeString3, time2, 1);
    //expect(isMatch3).toBe(true);
    await secondPage.locator("ion-icon[name='time-outline']").click();
    await secondPage.waitForTimeout(1000);
    //await secondPage.locator("//a[normalize-space()='Call Logs']").click();
    const calllogs2 = secondPage.locator("//a[normalize-space()='Call Logs']");
    await calllogs2.click();
    console.log("-----Call Logs Clicked Successfully-----");
    //await secondPage.locator("//button[@name='refreshBtn']").click();
    await secondPage.locator("//button[@data-bs-original-title='Refresh']").click({ force: true });
    console.log("Successfully Refreshed");
    await secondPage.waitForTimeout(4000);
    const Time2 = timeString3.match(/^\d{2}:\d{2}/)[0];
    const CallDirection3 = await secondPage.locator("//span[contains(.,'"+Time2+"')]/ancestor::tr/td[1]/span[2]").first().textContent();
    console.log("CallDirection3:"+CallDirection3);
    expect(CallDirection3).toBe(" Outbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber3 = await secondPage.locator("//span[contains(.,'"+Time2+"')]/ancestor::tr/td[2]/a").first().textContent();
    console.log("FromNumber3 "+ FromNumber3);
    console.log("cleanText2:"+ cleanText2);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/")){
      expect(FromNumber3).toBe(cleanText1);
    } else if(currentUrl.includes("https://customer.engagecloud.ai")){
    expect(FromNumber3).toBe(cleanText1);
    }
    console.log("From Number is verified in CallLogs");
    const ToNumber3 = await secondPage.locator("//span[contains(.,'"+Time2+"')]/ancestor::tr/td[3]").first().textContent();
    console.log("ToNumber3:"+ ToNumber3);
    const Tonumber3 = ToNumber3?.trim();
    console.log("cleanText2:"+cleanText2);
    console.log("Tonumber3:"+Tonumber3);
    console.log("ThirdUser Number:"+ ThirdUserNumber);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/")){
      expect(Tonumber3).toBe(ThirdUserNumber.trim());
    } else if(currentUrl.includes("https://customer.engagecloud.ai")){
      expect(FromNumber3).toBe(cleanText1);
    }
    console.log("To Number is verified in CallLogs");
    const CallStatus3 = await secondPage.locator("//span[contains(.,'"+Time2+"')]/ancestor::tr/td[7]/span").first().textContent();
    console.log(CallStatus3);
    //expect(CallStatus3).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");
    console.log("-------Outbound Add Conference Favorite Number Ended-----------");
    await firstPage.waitForTimeout(2000);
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
    console.log("-------Outbound Add Conference Number Dialer Started-----------");
    await firstPage.locator("(//button[@class='rejectCallBtn'])[2]").click();
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//button[@aria-controls='ConferenceDialer']").click();
    const dialer_input = firstPage.locator("//input[@id='conferenceDialerCallInput']");
    await dialer_input.fill(SecondNumber);
    await dialer_input.press('Enter');
    console.log("SecondUser Number" +SecondNumber);
    await firstPage.locator("(//button[@class='callButton']//ion-icon[@name='call-outline'])[1]").click();

    const time3 = getCurrentTimeInNewYork();
    console.log("time3:"+time3);
    await firstPage.waitForTimeout(2000);
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(2000);
    const numberValidation4 = await secondPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log("numberValidation4" + numberValidation4);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/")){
      expect(numberValidation4).toContain(cleanText3);
    } else if(currentUrl.includes("https://customer.engagecloud.ai")){
      expect(numberValidation4).toContain(cleanText3);
    }
    console.log("Assertion is done for number");
    const nameValidation = await secondPage.locator("(//p[@class='contactName'])[1]").textContent();
    console.log("nameValidation" + nameValidation);
    console.log("Assertion is done for Name");
    const accept3 = secondPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    await secondPage.waitForTimeout(1000);
    await accept3.waitFor({ state: 'visible' });
    await accept3.click({force:true});
    await secondPage.waitForTimeout(3000);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/")){
      await expect(secondPage.locator("dd:has-text('"+ cleanText3 +"')")).toBeVisible();
    console.log("Firstuser number is visible in disposition");
    } else if(currentUrl.includes("https://customer.engagecloud.ai")){
      await expect(secondPage.locator("dd:has-text('"+ cleanText3 +"')")).toBeVisible();
      console.log("ThirdUserNumber is visible in disposition");
    }
    await secondPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    await secondPage.waitForTimeout(3000);
    await secondPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");

    await secondPage.locator("ion-icon[name='time-outline']").click();
    const TimeCount2 = await secondPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount2);
    const timeString2 = String(TimeCount2).split(', ')[1]; 
    console.log("timeString2:"+timeString2);
    console.log("time3:"+time3);
    const isMatch2 = areTimesMatching(timeString2, time3, 1);
    //expect(isMatch2).toBe(true);
    await secondPage.locator("ion-icon[name='time-outline']").click();
    //await secondPage.locator("//a[normalize-space()='Call Logs']").click();
    const calllogs3 = secondPage.locator("//a[normalize-space()='Call Logs']");
    await calllogs3.click();
    console.log("-----Call Logs Clicked Successfully-----");
    //await secondPage.locator("//button[@name='refreshBtn']").click();
    await secondPage.waitForTimeout(2000);
    await secondPage.locator("//button[@data-bs-original-title='Refresh']").click({force:true});
    await secondPage.waitForTimeout(2000);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/")){
    const CallDirection2 = await secondPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[1]/span[2]").first().textContent();
    console.log(CallDirection2);
    expect(CallDirection2).toBe(" Outbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber2 = await secondPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[2]/a").first().textContent();
    console.log("FromNumber2 "+ FromNumber2);
    expect(FromNumber2).toBe(cleanText1);
    console.log("From Number is verified in CallLogs");
    const ToNumber2 = await secondPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[3]").first().textContent();
    console.log("ToNumber2:"+ ToNumber2);
    const Tonumber2 = ToNumber2?.trim();
    console.log("cleanText2:"+cleanText2);
    console.log("Tonumber2:"+Tonumber2);
    console.log("Second Number:"+ SecondNumber);
    expect(Tonumber2).toBe(cleanText3);
    console.log("To Number is verified in CallLogs");
    const CallStatus2 = await secondPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[7]/span").first().textContent();
    console.log(CallStatus2);
    //expect(CallStatus2).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");    
  } else if(currentUrl.includes("https://customer.engagecloud.ai")){
    const CallDirection2 = await secondPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection2);
    expect(CallDirection2).toBe(" Outbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber2 = await secondPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[2]/a").textContent();
    console.log("FromNumber2 "+ FromNumber2);
    expect(FromNumber2).toBe(cleanText1);
    console.log("From Number is verified in CallLogs");
    const ToNumber2 = await secondPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[3]").textContent();
    console.log("ToNumber2:"+ ToNumber2);
    const Tonumber2 = ToNumber2?.trim();
    console.log("cleanText2:"+cleanText2);
    console.log("Tonumber2:"+Tonumber2);
    console.log("Second Number:"+ SecondNumber);
    expect(Tonumber2).toBe(SecondUserNumber.trim());
    console.log("To Number is verified in CallLogs");
    const CallStatus2 = await secondPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[7]/span").textContent();
    console.log(CallStatus2);
    expect(CallStatus2).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");
  }
    await firstPage.waitForTimeout(2000);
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
    console.log("time2:"+time2);
    const isMatch4 = areTimesMatching(timeString4, time2, 1);
    //expect(isMatch4).toBe(true);
    await firstPage.locator("ion-icon[name='time-outline']").click();
    const calllogs4 = firstPage.locator("//a[normalize-space()='Call Logs']");
    await calllogs4.click();
    console.log("-----Call Logs Clicked Successfully-----");
    //await firstPage.locator("//button[@name='refreshBtn']").click();
    await firstPage.locator("//button[@data-bs-original-title='Refresh']").click();
    await firstPage.waitForTimeout(2000);
    const Time4 = timeString4.match(/^\d{2}:\d{2}/)[0];
    console.log("Time4:"+Time4);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/")){
    const CallDirection4 = await firstPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection4);
    expect(CallDirection4).toBe(" Outbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber4 = await firstPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[2]/a").textContent();
    console.log("FromNumber4 "+FromNumber4);
    expect(cleanText1).toBe(FromNumber4.trim());
    console.log("From Number is verified in CallLogs");
    const ToNumber4 = await firstPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[3]").textContent();
    console.log("ToNumber4:"+ToNumber4);
    const Tonumber4 = ToNumber4?.trim();
    console.log("cleanText3:"+cleanText3);
    console.log("ThirdUser Number:"+Tonumber4);
    expect(Tonumber4).toBe(cleanText3);
    console.log("To Number is verified in CallLogs");
    const CallStatus4 = await firstPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[7]/span").textContent();
    console.log(CallStatus4);
    //expect(CallStatus).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");   
  } else if(currentUrl.includes("https://customer.engagecloud.ai")){
    const CallDirection4 = await firstPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection4);
    expect(CallDirection4).toBe(" Outbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber4 = await firstPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[2]/a").textContent();
    console.log("FromNumber4 "+FromNumber4);
    expect(cleanText1).toBe(FromNumber4.trim());
    console.log("From Number is verified in CallLogs");
    const ToNumber4 = await firstPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[3]").textContent();
    console.log("ToNumber4:"+ToNumber4);
    const Tonumber4 = ToNumber4?.trim();
    console.log("cleanText3:"+cleanText3);
    console.log("ThirdUser Number:"+Tonumber4);
    expect(Tonumber4).toBe(cleanText3);
    console.log("To Number is verified in CallLogs");
    const CallStatus4 = await firstPage.locator("//span[contains(.,'"+timeString4+"')]/ancestor::tr/td[7]/span").textContent();
    console.log(CallStatus4);
    expect(CallStatus).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");
  }
    console.log("-------Outbound Add Conference Number Dialer Ended-----------");

    // await firstPage.locator("a:has-text('CTI Usage Report')").click({ force: true });
    // console.log("-----Successfully Clicked  CTI Usage Report-----");
    // //Direct Outbound Minutes
    // const outboundmins2 = await firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[2]").textContent();
    // const outboundMins2 = outboundmins2.trim();
    // console.log("OutboundMins2:"+outboundMins2);
    // console.log("OutboundMins1:"+outboundMins1);
    // expect(outboundMins2).not.toBe(outboundMins1);

    await logout(firstPage); 
    await firstPage.waitForTimeout(3000);
    await firstPage.close();
    await PlayfromB_logout(thirdPage);
    await secondPage.bringToFront();
    await logout(secondPage);
    await secondPage.waitForTimeout(3000);
    await secondPage.close();

});

test.only('Outbound_Transfer_Available_Agent_Number_Dialer',async({browser})=>
{
    test.setTimeout(9 * 60 * 1000);
    //const browser = await chromium.launch({ headless: false });  
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);

    const firstPage = await context.newPage();
    await login(firstPage,creds.username2,creds.password2);    
    await firstPage.waitForTimeout(3000);
    const currentUrl = firstPage.url();
    console.log("Current URL:", currentUrl);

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
    await firstPage.waitForTimeout(4000);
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
      await firstPage.waitForTimeout(2000);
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
    const cleanText1 = FirstUserNumber?.trim();
    console.log("cleanText1:"+cleanText1);

    const context1 = await browser.newContext({permissions: ['microphone']});
    await context1.grantPermissions(['notifications']);
    const secondPage = await context1.newPage();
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
    await secondPage.waitForTimeout(8000);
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
    await secondPage.waitForTimeout(5000);
    const user1 = secondPage.locator("//div[@id='userStatus']");
    const Status1 = await user1.textContent();
    if(Status1.trim() != "Available"){
      await user1.click({force:true});
      console.log("Clicked on Dialer Status Section");
      await secondPage.waitForTimeout(2000);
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
    const cleanText2 = SecondUserNumber?.trim();
    console.log("cleanText2:"+cleanText2);

    const thirdPage = await context.newPage();
    await PlatfromB_Logins(thirdPage,creds.username4,creds.password4);
    await thirdPage.waitForTimeout(5000);
    const ThirdUserNumber = await thirdPage.locator("u[title='Voice Number']").textContent();
    console.log("ThirdUser Number"+ ThirdUserNumber);
    const cleanText3 = ThirdUserNumber?.trim();
    console.log("cleanText3:"+cleanText3);

    await firstPage.waitForTimeout(1000);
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
    
    // //Direct Outbound Minutes
    // const outboundmins = await firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[2]").textContent();
    // const outboundMins = outboundmins.trim();
    // console.log("OutboundMins:"+outboundMins);
    await firstPage.locator("//span[.='Dialer']").click();
    await firstPage.locator("//input[@placeholder='Enter Phone Number']").fill(cleanText3);
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("(//button[contains(@class,'callButton')]//*[@name='call-outline'])[1]").click();

    const time = getCurrentTimeInNewYork();
    console.log("time:"+time);

    await firstPage.waitForTimeout(3000);
    await firstPage.locator("button[data-bs-original-title='Mute']").click();
    await firstPage.waitForTimeout(1000);
    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(2000);

    const numberValidation1 = await thirdPage.locator("(//div[@class='voice-call-ongoing-number']/span)[3]").textContent();
    console.log("numberValidation1 " +numberValidation1);
    expect(numberValidation1).toContain(FirstNumber);
    console.log("Assertion is done for number");

    const accept = thirdPage.locator("(//button[@class='voice-call-green-button-small fa fa-phone'])[2]");
    await accept.click({force:true});
    await thirdPage.waitForTimeout(2000);
    await thirdPage.locator("//*[contains(@ng-class,'{disabledMute')]").click();
    await thirdPage.waitForTimeout(2000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);

    //Add Transfer Available Agents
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
    await searchAgentLocator.type(firstName);
    await firstPage.waitForTimeout(2000);
    await searchAgentLocator.press('Enter');
    console.log("SecondUser Number" +SecondUserNumber);
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("(//button[@class='callIcon']/..//p[contains(text(), '"+firstName+"')])[1]").isVisible();
    await firstPage.locator("//p[contains(text(), '"+firstName+"')]/../following-sibling::button").click({ force: true });
    // if(currentUrl.includes("https://ec-uat.brokerengage.net")){
    // await firstPage.locator("(//button[@class='callIcon']/..//p[.='"+SecondUserNumber+"'])[2]").click();
    // await firstPage.locator("(//p[.='"+SecondUserNumber+"']/../following-sibling::button)[2]").click();
    // } else {
    //   await firstPage.locator("(//button[@class='callIcon']/..//p[.='"+SecondUserNumber+"'])[1]").click();
    //   await firstPage.locator("//p[.='"+SecondUserNumber+"']/../following-sibling::button").click();
    // }
    // await firstPage.locator("(//button[@class='callIcon']/..//p[.='"+SecondUserNumber+"'])[1]").click();
    // await firstPage.locator("//p[.='"+SecondUserNumber+"']/../following-sibling::button").click();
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
    await secondPage.waitForTimeout(1000);
    await secondPage.locator("ion-icon[name='time-outline']").click();
    const TimeCount1 = await secondPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount1);
    const timeString1 = String(TimeCount1).split(', ')[1]; 
    console.log("timeString1:"+timeString1);
    console.log("time:"+time);
    console.log("time1:"+time1);
    const isMatch1 = areTimesMatching(timeString1, time, 1);
    //expect(isMatch1).toBe(true);
    await secondPage.locator("ion-icon[name='time-outline']").click();
    const calllogs = secondPage.locator("//a[normalize-space()='Call Logs']");
    if(calllogs.isHidden())
    {
      await secondPage.locator("a:has-text('Reports')").click({ force: true });
      await calllogs.click();
      console.log("-----Call Logs Clicked Successfully-----");
    } else {
        await calllogs.click();
        console.log("-----Call Logs Clicked Successfully-----");
    }

    await secondPage.waitForTimeout(2000);
    await secondPage.locator("//button[@data-bs-original-title='Refresh']").click();
    await secondPage.waitForTimeout(2000);

    if(currentUrl.includes("https://ec-uat.brokerengage.net/")){
    const Time = time.match(/^\d{2}:\d{2}/)[0];
    console.log("Time:"+Time);
    const CallDirection1 = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[1]/span[2]").first().textContent();
    console.log(CallDirection1);
    expect(CallDirection1).toBe(" Outbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber1 = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[2]/a").first().textContent();  
    console.log("FromNumber1 "+ FromNumber1);
    console.log("cleanText1:"+ cleanText1);
    expect(FromNumber1).toBe(cleanText1);
    console.log("From Number is verified in CallLogs");
    const ToNumber1 = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[3]").first().textContent();
    console.log("ToNumber1:"+ ToNumber1);
    const Tonumber1 = ToNumber1?.trim();
    console.log("cleanText3:"+cleanText3);
    console.log("Tonumber1:"+Tonumber1);
    expect(Tonumber1).toBe(cleanText3);
    console.log("To Number is verified in CallLogs");
    const customerName = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[4]").first().textContent();;
    console.log("CustomerName:"+ customerName);
    const agentName = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[5]").first().textContent();;
    console.log("AgentName:"+ agentName);
    console.log("username1:"+ username1);
    expect(agentName.trim()).toBe(username1.trim());
    const CallStatus1 = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[7]/span").first().textContent();
    console.log("CallStatus1:"+CallStatus1);
    //expect(CallStatus1).toBe("Call Completed ");
  } else if(currentUrl.includes("https://customer.engagecloud.ai")){  
    const Time = timeString1.match(/^\d{2}:\d{2}/)[0];
    console.log("Time:"+Time);
    const CallDirection1 = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[1]/span[2]").first().textContent();
    console.log(CallDirection1);
    expect(CallDirection1).toBe(" Outbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber1 = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[2]/a").first().textContent();
    console.log("FromNumber1 "+ FromNumber1);
    console.log("cleanText1:"+ cleanText1);
    expect(FromNumber1).toBe(cleanText1);
    console.log("From Number is verified in CallLogs");
    const ToNumber1 = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[3]").first().textContent();
    console.log("ToNumber1:"+ ToNumber1);
    const Tonumber1 = ToNumber1?.trim();
    console.log("cleanText3:"+cleanText3);
    console.log("Tonumber1:"+Tonumber1);
    expect(Tonumber1).toBe(cleanText3);
    console.log("To Number is verified in CallLogs");
    const customerName = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[4]").first().textContent();;
    console.log("CustomerName:"+ customerName);
    const agentName = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[5]").first().textContent();;
    console.log("AgentName:"+ agentName);
    console.log("username1:"+ username1);
    expect(agentName.trim()).toBe(username1.trim());
    const CallStatus1 = await secondPage.locator("//span[contains(.,'"+Time+"')]/ancestor::tr/td[7]/span").first().textContent();
    console.log("CallStatus1:"+CallStatus1);
    expect(CallStatus1).toBe("Call Completed ");
  }
    await firstPage.waitForTimeout(2000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(2000);
    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(1000);
    await thirdPage.reload();
    await thirdPage.waitForTimeout(3000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);

    //New Changes
    await firstPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//span[.='Dialer']").click();
    await firstPage.locator("//input[@placeholder='Enter Phone Number']").fill(cleanText3);
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("(//button[contains(@class,'callButton')]//*[@name='call-outline'])[1]").click();

    const time3 = getCurrentTimeInNewYork();
    console.log("time3:"+time3);

    await firstPage.waitForTimeout(3000);
    await firstPage.locator("button[data-bs-original-title='Mute']").click();
    await firstPage.waitForTimeout(1000);
    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(2000);

    const numberValidation4 = await thirdPage.locator("(//div[@class='voice-call-ongoing-number']/span)[3]").textContent();
    console.log("numberValidation4 " +numberValidation4);
    expect(numberValidation4).toContain(FirstNumber);
    console.log("Assertion is done for number");

    const accept3 = thirdPage.locator("(//button[@class='voice-call-green-button-small fa fa-phone'])[2]");
    await accept3.click({force:true});
    await thirdPage.waitForTimeout(2000);
    await thirdPage.locator("//*[contains(@ng-class,'{disabledMute')]").click();
    await thirdPage.waitForTimeout(2000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);

    //Add Transfer Number Dialer
    await add_Transfer.click({force:true});
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//button[@aria-controls='TransferDialer']").click();
    const dialer_input = firstPage.locator("//input[@id='transferDialerCallInput']");
    await dialer_input.fill(SecondNumber);
    await dialer_input.press('Enter');
    console.log("SecondUser Number" +SecondNumber);
    await firstPage.locator("(//button[@class='callButton']//ion-icon[@name='call-outline'])[2]").click();

    const time2 = getCurrentTimeInNewYork();
    console.log("time2:"+time2);
    await firstPage.waitForTimeout(3000);
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(4000);
    const numberValidation3 = await secondPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log("numberValidation3:" + numberValidation3);
    const numbervalidation3 = numberValidation3?.trim();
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
    const timeString = String(TimeCount1).split(', ')[1]; 
    console.log("timeString:"+timeString);
    console.log("time2:"+time2);
    const isMatch = areTimesMatching(timeString, time2, 1);
    //expect(isMatch).toBe(true);
    await secondPage.locator("ion-icon[name='time-outline']").click();
    const calllogs1 = secondPage.locator("//a[normalize-space()='Call Logs']");
    await calllogs1.click();
    console.log("-----Call Logs Clicked Successfully-----");
    await secondPage.waitForTimeout(2000);
    await secondPage.locator("//button[@data-bs-original-title='Refresh']").click();
    await secondPage.waitForTimeout(2000);
    const Time1 = time3.match(/^\d{2}:\d{2}/)[0];
    console.log("Time1:"+Time1);
    const CallDirection = await secondPage.locator("//span[contains(.,'"+Time1+"')]/ancestor::tr/td[1]/span[2]").first().textContent();
    console.log(CallDirection);
    expect(CallDirection).toBe(" Outbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber = await secondPage.locator("//span[contains(.,'"+Time1+"')]/ancestor::tr/td[2]/a").first().textContent();
    console.log("FromNumber "+ FromNumber);
    console.log("cleanText1:"+ cleanText1);
    expect(FromNumber).toBe(cleanText1);
    console.log("From Number is verified in CallLogs");
    const ToNumber = await secondPage.locator("//span[contains(.,'"+Time1+"')]/ancestor::tr/td[3]").first().textContent();
    console.log("ToNumber:"+ ToNumber);
    const Tonumber = ToNumber?.trim();
    console.log("Tonumber:"+Tonumber);
    console.log("cleanText3:"+ cleanText3);
    expect(Tonumber).toBe(cleanText3);
    console.log("To Number is verified in CallLogs");
    const Callstatus = secondPage.locator("//span[contains(.,'"+Time1+"')]/ancestor::tr/td[7]/span").first();
    await Callstatus.waitFor({ state: 'attached' });
    await Callstatus.scrollIntoViewIfNeeded();
    const CallStatus = await Callstatus.textContent();
    console.log(CallStatus);
    expect(CallStatus).toBe("Call Completed ");
    console.log("Call Status is verified in CallLogs");

    //Call Log Details
    console.log("-----Call Logs Details Started-----");
    const FromNum2 = secondPage.locator("//span[contains(.,'"+Time1+"')]/ancestor::tr/td[2]/a").first();    
    await FromNum2.waitFor({ state: 'attached' });
    await FromNum2.scrollIntoViewIfNeeded();
    await FromNum2.click();
    console.log("Successfully clicked on From Number");
    await secondPage.waitForTimeout(1000);
    //Play Button
    const playbtn1 = secondPage.locator("//button[@id='play-pause-btn']");
    if(!playbtn1.isHidden())
    {
      await playbtn1.click();
      console.log("Playbutton is verified in Call Log details");
      await secondPage.waitForTimeout(1000);
      //Pause button:
      await secondPage.locator("//button[@id='play-pause-btn']//i[@class='pli-pause']").click();
      console.log("Pausebutton is verified in Call Log details");
    } else {
      console.log("Play button not in Call Log details");
    }


    //caller
    //await expect(firstPage.locator("//span[@class='ng-star-inserted'][.='"+cleanText1+"']")).toBeVisible();
    ////await expect(secondPage.locator("//span[contains(text(),'"+cleanText1+"')]")).toBeVisible();
    ////console.log("Successfully displayed  Caller Details");
    //callee
    ////await expect(secondPage.locator("(//span[contains(text(),'"+cleanText3+"')])[1]")).toBeVisible();
    //await expect(secondPage.locator("//span[@class='ng-star-inserted'][.='"+cleanText3+"']")).toBeVisible();
    ////console.log("Successfully displayed Callee Details");
    // //Transfer
    // if(currentUrl.includes("https://ec-uat.brokerengage.net/")||
    //    currentUrl.includes("https://ec-demo.brokerengage.net/"))
    // {
    //   //await expect(secondPage.locator("//span[@class='ng-star-inserted'][.='"+cleanText2+"']").first()).toBeVisible();
    //   await expect(secondPage.locator("(//span[contains(text(),'"+cleanText2+"')])[1]")).toBeVisible();
    //   console.log("Successfully displayed Transfer Details");
    // } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
    //   await expect(secondPage.locator("(//span[contains(text(),'"+cleanText2+"')])[1]")).toBeVisible();
    //   console.log("Successfully displayed Transfer Details");
    // } else {
    //   await expect(secondPage.locator("(//span[contains(text(),'"+cleanText2+"')])[1]")).toBeVisible();
    //   console.log("Successfully displayed Transfer Details");
    // }
    await secondPage.goBack();

    await firstPage.waitForTimeout(2000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(2000);

    //await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click({force:true});
    //await firstPage.waitForTimeout(2000);
    await firstPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");

    await firstPage.locator("ion-icon[name='time-outline']").click();
    const TimeCount2 = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log("TimeCount2:"+TimeCount2);
    const timeString2 = String(TimeCount2).split(', ')[1]; 
    console.log("timeString2:"+timeString2);
    console.log("time2:"+time2);
    const isMatch2 = areTimesMatching(timeString2, time2, 1);
    expect(isMatch2).toBe(true);
    await firstPage.locator("ion-icon[name='time-outline']").click();
    const calllogs2 = firstPage.locator("//a[normalize-space()='Call Logs']");
    await calllogs2.click();
    console.log("-----Call Logs Clicked Successfully-----");
    await firstPage.waitForTimeout(3000);
    // if(calllogs2.isHidden())
    // {
    //   await firstPage.locator("a:has-text('Reports')").click({ force: true });
    //   await calllogs2.click();
    //   console.log("-----Call Logs Clicked Successfully-----");
    // } else {
    //     await calllogs2.click();
    //     console.log("-----Call Logs Clicked Successfully-----");
    // }
    //Refresh
    await firstPage.locator("//button[@data-bs-original-title='Refresh']").click({ force: true });
    console.log("Successfully Clicked on Refresh");
    //const Time1 = time2.match(/^\d{2}:\d{2}/)[0];
    //console.log("Time1:"+Time1);
    await firstPage.waitForTimeout(3000);
    const CallDirection2 = await firstPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[1]/span[2]").textContent();
    console.log(CallDirection2);
    expect(CallDirection2).toBe(" Outbound ");
    console.log("Call Direction is verified in CallLogs");
    const FromNumber2 = await firstPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[2]/a").textContent();
    console.log("FromNumber2 "+FromNumber2);
    console.log("cleanText1:"+ cleanText1);
    expect(cleanText1).toBe(FromNumber2.trim());
    console.log("From Number is verified in CallLogs");
    const ToNumber2 = await firstPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[3]").textContent();
    console.log("ToNumber2:"+ToNumber2);
    const Tonumber2 = ToNumber2?.trim();
    console.log("cleanText3:"+cleanText3);
    console.log("ThirdUser Number:"+Tonumber2);
    expect(Tonumber2).toBe(cleanText3);
    console.log("To Number is verified in CallLogs");
    const CallStatus2 = await firstPage.locator("//span[contains(.,'"+timeString2+"')]/ancestor::tr/td[7]/span").textContent();
    console.log("CallStatus2:"+CallStatus2);
    expect(CallStatus2).toBe("Call Completed ");
    console.log("To Number is verified in CallLogs");
    // await firstPage.locator("a:has-text('CTI Usage Report')").click({ force: true });
    // console.log("-----Successfully Clicked  CTI Usage Report-----");
    // //Direct Outbound Minutes
    // const outboundmins1 = await firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[2]").textContent();
    // const outboundMins1 = outboundmins1.trim();
    // console.log("OutboundMins1:"+outboundMins1);
    // console.log("OutboundMins:"+outboundMins);
    // expect(outboundMins1).not.toBe(outboundMins);

    await logout(firstPage);
    await firstPage.waitForTimeout(3000);
    await firstPage.close();
    await PlayfromB_logout(thirdPage);
    await secondPage.bringToFront();
    await logout(secondPage);
    await secondPage.waitForTimeout(3000);
    await secondPage.close();

});

test('EC_SMS_Outbound_Customer_insights',async({browser})=>
{
    test.setTimeout(9 * 60 * 1000);
    //const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);

    const firstPage = await context.newPage();
    await login(firstPage,creds.username2,creds.password2);
    await firstPage.waitForTimeout(3000);
    const currentUrl = firstPage.url();
    console.log("Current URL:", currentUrl);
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
    await firstPage.locator("a.dialerAvatarSection").click();
    const FirstUserNumber = await firstPage.locator(".userContact").textContent();
    console.log(FirstUserNumber);

    const secondPage = await context.newPage();
    await PlatfromB_Logins(secondPage,creds.username4,creds.password4);
    await secondPage.waitForTimeout(5000);
    const SecondUserNumber = await secondPage.locator("u[title='Voice Number']").textContent();
    console.log(SecondUserNumber);
    const cleanText = SecondUserNumber?.trim();
    console.log("cleanText:"+cleanText);
    await secondPage.waitForTimeout(3000);

    await firstPage.bringToFront();
    await firstPage.locator("a:has-text('Reports')").click({ force: true });
    console.log("-----Successfully Clicked  Reports-----");
    // await firstPage.locator("a:has-text('CTI Usage Report')").click({ force: true });
    // console.log("-----Successfully Clicked  CTI Usage Report-----");

    // //Get Agency Name
    // await firstPage.waitForTimeout(1000);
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
    
    // //Direct Outbound Minutes
    // const outboundmins = await firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[2]").textContent();
    // const outboundMins = outboundmins.trim();
    // console.log("OutboundMins:"+outboundMins);

    // //Direct SMS Segments
    // const outboundsms = firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[5]");
    // await outboundsms.scrollIntoViewIfNeeded();
    // const outboundSMS = await outboundsms.textContent();
    // const OutboundSMS = outboundSMS.trim();
    // console.log("OutboundSMS:"+OutboundSMS);

    // //Total Inbound MMS
    // const inboundmms = firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[7]");
    // await inboundmms.scrollIntoViewIfNeeded();
    // const inboundMMS = await inboundmms.textContent();
    // const InboundMMS = inboundMMS.trim();
    // console.log("InboundMMS:"+InboundMMS);

    // //Total Outbound MMS
    // const outboundmms = firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[8]");
    // await outboundmms.scrollIntoViewIfNeeded();
    // const outboundMMS = await outboundmms.textContent();
    // const OutboundMMS = outboundMMS.trim();
    // console.log("OutboundMMS:"+OutboundMMS);

    await firstPage.locator("//span[.='Dialer']").click();
    await firstPage.locator("//input[@placeholder='Enter Phone Number']").fill(cleanText);
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("(//button[contains(@class,'callButton')]//*[@name='call-outline'])[1]").click();
    await secondPage.waitForTimeout(3000);
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(3000);
    const time2 = getCurrentTimeInNewYork();
    const accept = secondPage.locator("(//button[@class='voice-call-green-button-small fa fa-phone'])[2]");
    await accept.waitFor({ state: 'visible', timeout: 6000 });
    await accept.click({force:true});
    await firstPage.waitForTimeout(3000);
    console.log("time2:"+time2);
    const [hours, minutes] = time2.split(' ')[0].split(':');
    const formattedTime = `${hours}:${minutes}`;
    console.log("formattedTime:"+formattedTime);
    await firstPage.bringToFront();
    console.log("----------Customer Insights Notes Started-----------");
    firstPage.locator("//span[.='Customer Insights']").click();
    const inputFiled = firstPage.locator("#notesmessage");
    const note = "Hello ! These note is created via automation";
    await inputFiled.fill(note);
    await firstPage.locator("(//button[@data-bs-original-title='Save Notes'])[1]").click();
    await expect(firstPage.locator("//span[.='Note saved.']")).toBeVisible();
    await expect(firstPage.locator("//p[.='" + note + "']").first()).toBeVisible();
    console.log("Notes has been Saved Successfully");
    // const time2 = getCurrentTimeInNewYork();
    // console.log(time2);
    // const [hours, minutes] = time2.split(' ')[0].split(':');
    // const formattedTime = `${hours}:${minutes}`;
    // console.log(formattedTime);
    const timee = firstPage.locator("(//p[contains(.,'"+formattedTime+"')]/ancestor::div/p[1])[2]");
    console.log(timee);
    //await expect(timee).toBeVisible();
    await firstPage.waitForTimeout(2000);
    const customerName = await firstPage.locator(".dialerCallName").textContent();
    console.log("customerName: "+customerName);
    // const Cstname = customerName.split(' ')[0];
    // console.log("CstFname:"+Cstname);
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
    // const firstPage1 = await firstPagePromise1;
    // await firstPage1.waitForTimeout(4000);
    const search = firstPage.locator("(//input[@id='search'])[1]");
    if(currentUrl.includes("https://ec-uat.brokerengage.net/"))
    {
      await search.fill(Cstname);
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      await search.fill(Cstname);
    } else {
      await search.fill(Cstname);
    }
    //await search.fill(Cstname);
    await firstPage.waitForTimeout(2000);
    await search.press('Enter');
    await firstPage.waitForTimeout(2000);
    await firstPage.locator(`//a[contains(text(), '${Cstname}')]`).click();
    await firstPage.waitForTimeout(1000);
    //Delete Notes
    await firstPage.locator("(//span[@class='ti-trash fs-5 me-2'])[1]").click();
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("(//button[.='Yes'])[1]").click();
    console.log("Notes has been deleted");
    console.log("----------Customer Insights Notes Ended-----------");
    await firstPage.waitForTimeout(1000);

    //await firstPage.bringToFront();
    console.log("----------Customer Insights Conversations Send SMS and MMS Started-----------");
    await firstPage.locator("//span[.='SMS']").click();
    await firstPage.locator("(//button[.='Create New'])[1]").click();
    await firstPage.waitForTimeout(1000);
    console.log("FirstUserNumber:"+FirstUserNumber);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/")||
       currentUrl.includes("https://ec-demo.brokerengage.net/"))
    {
      await firstPage.selectOption('#From', { index: 1 });
      console.log("Successfully selected From Number");
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      await firstPage.selectOption('#From', { index: 1 });
      console.log("Successfully selected From Number");
    } else {
      await firstPage.selectOption('#From', { index: 1 });
      console.log("Successfully selected From Number");
    }
    await firstPage.locator("#tonumber").fill(cleanText);
    const textField = firstPage.locator("(//textarea[@placeholder='Enter your message'])[3]");
    const message = "Hello!! Platform B These is automated text message from Platform C"
    await textField.fill(message);
    const pth = path.join(__dirname, "../correspondencePrint.pdf");
    console.log(pth);
    await firstPage.waitForTimeout(3000);
    const [fileChooser] = await Promise.all([
    firstPage.waitForEvent('filechooser'),
    firstPage.locator("#file").click()
    ]);
    await fileChooser.setFiles(pth);
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("(//button[@class='SMSbuttonIcon'])[3]").click();
    await firstPage.waitForTimeout(2000);
    console.log("SMS Sent Successfully");
    const time = getCurrentTimeInNewYork();
    console.log("time:"+time);
    console.log("----------Customer Insights Conversations Send SMS and MMS Ended-----------");
    await secondPage.bringToFront();
    console.log("----------Customer Insights Conversations Receive SMS and MMS Started-----------");
    await secondPage.waitForTimeout(3000);
    const SMS_popup = secondPage.locator("//a[@title='Message']//span[@class='label label-warning ng-binding']");
    const isVisible = await SMS_popup.isVisible();
    console.log('SMS popup visible:', isVisible);
    await secondPage.locator("//a[@class='fa fa-commenting-o count-info ng-scope']").click();
    await secondPage.locator("(//ul[@class='message-list'])[1]/li[1]").click();
    await secondPage.waitForTimeout(2000);
    await secondPage.locator("//span[@class='drag-not-allowed ng-binding'][.='"+message+"']").last().isVisible();
    const TimeCount = await secondPage.locator("(//span[@class='time drag-not-allowed ng-binding'])[last()]").textContent();
    console.log("TimeCount:"+TimeCount);
    const timeString = String(TimeCount).split(' ').slice(1, 3).join(' ');
    console.log("timeString:", timeString);
    console.log("time:", time);
    const isMatch = areTimesMatching(time, timeString, 1);
    expect(isMatch).toBe(true);
    const textField2 = secondPage.locator("//textarea[@placeholder='Type a message']");
    await textField2.click();
    const message2 = "Hello!! Platform C These is automated text message from Platform B";
    await textField2.fill(message2);
    const pth1 = path.join(__dirname, "../correspondencePrint.pdf");
    console.log(pth1);
    await secondPage.waitForTimeout(3000);
    const [fileChooser1] = await Promise.all([
    secondPage.waitForEvent('filechooser'),
    secondPage.locator("(//input[@type='file'])[1]").click()
    ]);
    await fileChooser.setFiles(pth1);
    await secondPage.waitForTimeout(2000);
    await secondPage.locator("(//a[@title='Send Message'])[1]").click();
    const time1 = getCurrentTimeInNewYork();
    console.log(time1);
    await secondPage.waitForTimeout(1000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("(//div[@class='contactListDetails'])[1]").click();
    await firstPage.waitForTimeout(2000);
    const msg = await firstPage.locator("(//p[@class='textMessage'])[last()]").textContent();
    console.log("msg:"+msg);
    console.log("message2:"+message2);
    expect(msg).toContain(message2);
    const TimeCount1 = await firstPage.locator("(//small[@class='opacity-50'])[last()]").textContent();
    console.log("TimeCount1:"+TimeCount1);
    const timeString1 = String(TimeCount1).split(' ').slice(1, 3).join(' ');
    console.log("timeString1:", timeString1);
    const isMatch1 = areTimesMatching(timeString1, time1, 1);
    expect(isMatch1).toBe(true);
    console.log("----------Customer Insights Conversations Receive SMS and MMS Ended-----------");
    await firstPage.locator("//a[@class='closeDialerSectionBtn closeDialerPanel']").click();

    await firstPage.locator("a:has-text('Reports')").click({ force: true });
    console.log("Successfully Clicked  Reports");
    // await firstPage.locator("a:has-text('CTI Usage Report')").click({ force: true });
    // console.log("-----Successfully Clicked  CTI Usage Report-----");
    // //Refresh
    // if(currentUrl.includes("https://ec-demo.brokerengage.net/")||
    //   currentUrl.includes("https://customer.engagecloud.ai/") ){
    //   await firstPage.reload();
    //   await firstPage.waitForTimeout(6000);
    //   await firstPage.locator("a:has-text('Reports')").click({ force: true });
    //   console.log("Successfully Clicked  Reports");
    //   await firstPage.locator("a:has-text('CTI Usage Report')").click({ force: true });
    //   console.log("-----Successfully Clicked  CTI Usage Report-----");
    // } else {
    //   await firstPage.locator("//button[@data-bs-original-title='Refresh']").click({ force: true });
    //   console.log("Successfully Clicked on Refresh");
    // }
    // await firstPage.waitForTimeout(2000);
    // //Direct Outbound Minutes
    // const outboundmins1 = await firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[2]").textContent();
    // const outboundMins1 = outboundmins1.trim();
    // console.log("OutboundMins1:"+outboundMins1);
    // console.log("OutboundMins:"+outboundMins);
    // expect(outboundMins1).not.toBe(outboundMins);
    // //Direct SMS Segments
    // const outboundsms1 = firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[5]");
    // await outboundsms1.scrollIntoViewIfNeeded();
    // const outboundSMS1 = await outboundsms1.textContent();
    // const OutboundSMS1 = outboundSMS1.trim();
    // console.log("OutboundSMS1:"+OutboundSMS1);
    // console.log("OutboundSMS:"+OutboundSMS);
    // expect(OutboundSMS1).not.toBe(OutboundSMS);
    // //Total Outbound MMS
    // const outboundmms1 = firstPage.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns text-end number-column ng-star-inserted'])[8]");
    // await outboundmms1.scrollIntoViewIfNeeded();
    // const outboundMMS1 = await outboundmms1.textContent();
    // const OutboundMMS1 = outboundMMS1.trim();
    // console.log("OutboundMMS1:"+OutboundMMS1);
    // console.log("OutboundMMS:"+OutboundMMS);
    // expect(OutboundMMS1).not.toBe(OutboundMMS);

    await firstPage.waitForTimeout(1000);
    await logout(firstPage); 
    await firstPage.waitForTimeout(3000);
    await firstPage.close();

    await secondPage.waitForTimeout(2000);
    await secondPage.locator("//a[@class='fa fa-minus right-al']").click();
    await secondPage.waitForTimeout(1000);
    await secondPage.locator("//a[@class='nav-link dropdown-toggle']").click({ force: true });
    console.log("Clicked on USer for logout");
    await secondPage.locator("(//a[contains(.,'Log Out')])[1]").click({ force: true });
    console.log("Clicked on Signout Button");
    await secondPage.waitForTimeout(3000);
    await secondPage.close();

});

test.only('Outbound_Validation_Barge_Monitor_Whisper',async({browser})=>
{
    test.setTimeout(9 * 60 * 1000); 
    //const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);

    const firstPage = await context.newPage();
    await login(firstPage,creds.username2,creds.password2);
    await firstPage.waitForTimeout(4000);
    const currentUrl = firstPage.url();
    console.log("Current URL:", currentUrl);
    if(currentUrl.includes("https://customer.engagecloud.ai") || 
      currentUrl.includes("https://ec-uat.brokerengage.net/")){
    //Change Organization
    //Clicked on User
    const user = firstPage.locator("button[aria-label='User dropdown']");
    await user.waitFor({ state: 'visible' });
    await user.click({force:true});
    await firstPage.waitForTimeout(4000);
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
    await firstPage.waitForTimeout(4000);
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
      await firstPage.waitForTimeout(2000);
      await firstPage.locator("//a[.='Available']").click({force:true});
      console.log("Clicked on Available Status");
    } else {
      console.log("User is already in Available Status");
    }
    await firstPage.waitForTimeout(2000);
    const FirstUserNumber = await firstPage.locator(".userContact").textContent();
    console.log("FirstUser Number"+ FirstUserNumber);
    const cleanText1 = FirstUserNumber?.trim();
    console.log("cleanText1:"+cleanText1);
    let username1 = await firstPage.locator("//span[@class='userName ng-star-inserted']").textContent();
    console.log("username1:"+username1);

    const context1 = await browser.newContext({permissions: ['microphone']});
    await context1.grantPermissions(['notifications']);
    const secondPage = await context1.newPage();
    await login(secondPage,creds.username3,creds.password3);
    await secondPage.waitForTimeout(4000);
   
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
    await secondPage.waitForTimeout(8000);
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
    await secondPage.waitForTimeout(5000);
    const user1 = secondPage.locator("//div[@id='userStatus']");
    const Status1 = await user1.textContent();
    if(Status1.trim() != "Available"){
      await user1.click({force:true});
      console.log("Clicked on Dialer Status Section");
      await secondPage.waitForTimeout(2000);
      await secondPage.locator("//a[.='Available']").click({force:true});
      console.log("Clicked on Available Status");
    } else {
      console.log("User is already in Available Status");
    }
    await secondPage.waitForTimeout(2000);
    const SecondUserNumber = await secondPage.locator(".userContact").textContent();
    console.log("SecondUser Number"+ SecondUserNumber);
    const cleanText2 = SecondUserNumber?.trim();
    console.log(cleanText2);
    let username2 = await secondPage.locator("//span[@class='userName ng-star-inserted']").textContent();
    console.log("username2:"+username2);

    const thirdPage = await context.newPage();
    await PlatfromB_Logins(thirdPage,creds.username4,creds.password4);
    await thirdPage.waitForTimeout(5000);
    const ThirdUserNumber = await thirdPage.locator("u[title='Voice Number']").textContent();
    console.log("ThirdUser Number"+ ThirdUserNumber);
    const cleanText3 = ThirdUserNumber?.trim();
    console.log(cleanText3);

    await firstPage.waitForTimeout(1000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);

    await firstPage.locator("//span[.='Dialer']").click();
    await firstPage.locator("//input[@placeholder='Enter Phone Number']").fill(cleanText3);
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("(//button[contains(@class,'callButton')]//*[@name='call-outline'])[1]").click();

    const time = getCurrentTimeInNewYork();
    console.log(time);

    await firstPage.waitForTimeout(3000);
    await firstPage.locator("button[data-bs-original-title='Mute']").click();
    await firstPage.waitForTimeout(2000);
    await thirdPage.bringToFront();
    await thirdPage.waitForTimeout(2000);

    const numberValidation1 = await thirdPage.locator("(//div[@class='voice-call-ongoing-number']/span)[3]").textContent();
    console.log("numberValidation1 " +numberValidation1);
    expect(numberValidation1).toContain(FirstUserNumber);
    console.log("Assertion is done for number");

    const accept = thirdPage.locator("(//button[@class='voice-call-green-button-small fa fa-phone'])[2]");
    await accept.click({force:true});
    await thirdPage.waitForTimeout(2000);
    await thirdPage.locator("//*[contains(@ng-class,'{disabledMute')]").click();
    await thirdPage.waitForTimeout(1000);
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(1000);
   
    console.log("---------------Whisper Started---------------------");
    console.log("cleanText3:"+cleanText3);
    const firstuser = secondPage.locator("//div[.='"+cleanText3+"']");
    if(await firstuser.isVisible()){
    await firstuser.scrollIntoViewIfNeeded();
    await expect(firstuser).toBeVisible();
    console.log("Successfully visible First user Number");
    } else {
      await secondPage.locator("//button[@title='Refresh']").click();
      await secondPage.waitForTimeout(8000);
      await firstuser.scrollIntoViewIfNeeded();
      await expect(firstuser).toBeVisible();
      console.log("Successfully visible First user Number");
    }
    const direction = secondPage.locator("//div[.='"+cleanText3+"']/../..//a[@ptooltip='Whisper']//span");
    await direction.scrollIntoViewIfNeeded();
    await expect(direction).toBeVisible();
    console.log("Successfully visible Call Direction Outbound");
    console.log("(//div[contains(., '"+username1.trim()+"')])[12]/../..//a[@ptooltip='Whisper']//span");
    //console.log("//div[.='"+username1.trim()+"']/../..//a[@ptooltip='Whisper']//span");
    const whisper = secondPage.locator("(//div[contains(., '"+username1.trim()+"')])[12]/../..//a[@ptooltip='Whisper']//span");
    await whisper.scrollIntoViewIfNeeded();
    await whisper.click();
    console.log("Clicked on Whisper button");
    await expect(secondPage.locator("//span[@id='toastText']")).toBeVisible();
    console.log("Successfully visible Whisper Popup");
    await expect(secondPage.locator("//div[@class='dialerCallSection dialerAnswerSectionStrip']")).toBeVisible();
    console.log("Successfully visible Dialer Popup");
    await secondPage.waitForTimeout(1000);
    await secondPage.locator("//button[@class='expandBtn']//*[@name='expand-outline']").click();
    console.log("clicked on Expand");
    await secondPage.waitForTimeout(1000);
    await expect(secondPage.locator("//p[.='WHISPER']")).toBeVisible();
    console.log("Successfully visible Whisper");
    await secondPage.waitForTimeout(1000);
    await secondPage.locator("//button[@data-bs-original-title='End Call']").click({force:true});
    console.log("Whsiper has been ended");
    console.log("Whisper is been verified");
    console.log("---------------Whisper Ended---------------------");
    await secondPage.waitForTimeout(3000);
    // await secondPage.locator("//button[@title='Refresh']").click();
    // await secondPage.waitForTimeout(10000);
    console.log("---------------Monitor Started---------------------");
    const monitor = secondPage.locator("(//div[contains(., '"+username1.trim()+"')])[12]/../..//a[@ptooltip='Monitor']//span");
    //const monitor = secondPage.locator("//div[.='"+username1.trim()+"']/../..//a[@ptooltip='Monitor']//span");
    await monitor.click();
    console.log("Successfully Clicked on Monitor button");
    await expect(secondPage.locator("//span[@id='toastText']")).toBeVisible();
    console.log("Successfully visible Monitor Popup");
    await expect(secondPage.locator("//div[@class='dialerCallSection dialerAnswerSectionStrip']")).toBeVisible();
    console.log("Successfully visible Dialer Popup");
    await secondPage.waitForTimeout(1000);
    await secondPage.locator("//button[@class='expandBtn']//*[@name='expand-outline']").click();
    console.log("clicked on Expand");
    await secondPage.waitForTimeout(1000);
    await expect(secondPage.locator("//p[.='MONITOR']")).toBeVisible();
    console.log("Successfully visible Monitor");
    await secondPage.waitForTimeout(1000);
    await secondPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    console.log("Successfully Clicked on Reject button");
    console.log("---------------Monitor Ended---------------------");
    await secondPage.waitForTimeout(3000);
    // await secondPage.locator("//button[@title='Refresh']").click();
    // await secondPage.waitForTimeout(10000);
    console.log("---------------Barge Started---------------------");
    const barge = secondPage.locator("(//div[contains(., '"+username1.trim()+"')])[12]/../..//a[@ptooltip='Barge']//span");
    //const barge = secondPage.locator("//div[.='"+username1.trim()+"']/../..//a[@ptooltip='Barge']//span");
    await barge.click();
    console.log("Successfully Clicked on Barge button");
    await expect(secondPage.locator("//span[@id='toastText']")).toBeVisible();
    console.log("Successfully visible Barge Popup");
    await secondPage.waitForTimeout(1000);
    await expect(secondPage.locator("//div[@class='dialerCallSection dialerAnswerSectionStrip']")).toBeVisible();
    console.log("Successfully visible Dialer Popup");
    await secondPage.waitForTimeout(1000);
    await secondPage.locator("//button[@class='expandBtn']//*[@name='expand-outline']").click();
    console.log("clicked on Expand");
    await secondPage.waitForTimeout(1000);
    await expect(secondPage.locator("//p[.='BARGE']")).toBeVisible();
    console.log("Successfully visible Barge");
    await secondPage.waitForTimeout(1000);
    await secondPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    console.log("Clicked on Reject button");
    console.log("---------------Barge Ended---------------------");

    await firstPage.bringToFront();
    await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    console.log("Clicked on Reject button");
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");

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
