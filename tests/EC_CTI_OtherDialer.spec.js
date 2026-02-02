const { test, expect ,page} = require('@playwright/test');
const { login, logout, CTIMinize ,PlatfromB_Logins} = require('../tests/helpers/PlatfromC_Login.js');
const { randomNumber,generatePhoneNumber,
    getCurrentTimeInNewYork,areTimesMatching,validateTimeWithTolerance} = require('./helpers/RandomNumbergenrator.js')
const { chromium } = require('playwright');
const configg = require('../tests/helpers/config.json');

const env = process.env.ENV || 'uat';   // default = qa
const creds = configg[env]; 

test.beforeEach(async ({}) => {
  console.log("URL:-"+creds.baseUrl);
  console.log("UserName:-"+ creds.username);
  console.log("Password:-"+creds.password);

});




test.only('Favourites_Recent_MissedCall' , async()=>
{

    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 

    const firstPage = await context.newPage();
    await login(firstPage,creds.username,creds.password);
    await firstPage.waitForTimeout(3000);
    const curentUrl = firstPage.url();
    console.log(curentUrl);
     if (curentUrl.includes("https://ec-uat.brokerengage.net/"))   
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
    console.log(FirstUserNumber);

    const secondPage = await context.newPage();
    await PlatfromB_Logins(secondPage,'CTICustomer','P@ssword123!');

    await secondPage.waitForTimeout(5000);
    
    const SecondUserNumber = await secondPage.locator("u[title='Voice Number']").textContent();
    const cleanText = SecondUserNumber?.trim();
    console.log(cleanText);

    await secondPage.waitForTimeout(3000);
    const Placeholder = await secondPage.locator("input[placeholder='Enter Phone Number']");
    Placeholder.fill(FirstUserNumber);

    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const time = getCurrentTimeInNewYork();
    console.log(time);

    await secondPage.waitForTimeout(3000);

    await firstPage.bringToFront();

    await firstPage.waitForTimeout(10000); 

    await firstPage.locator(".callButton.callAcceptButton.ng-star-inserted").click();
    await firstPage.waitForTimeout(5000); 

    await firstPage.locator("//button[@data-bs-original-title='End Call']").click();

    await firstPage.locator("//button[normalize-space()='Disconnected']").click();

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(3000);

    await secondPage.reload();

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);

    await firstPage.waitForTimeout(3000);
    await firstPage.locator("(//a[@class='dialerLink'])[2]").click();

    const TimeCount = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount);
    const timeString = String(TimeCount).split(', ')[1]; 
    console.log(timeString);

    const isMatch = areTimesMatching(timeString, time, 1);
    expect(isMatch).toBe(true);
    console.log("Call logs is been verified");

    await firstPage.waitForTimeout(3000);
    const fav = await firstPage.locator("(//ion-icon[@name='star-outline'])[2]");
    expect(fav).toBeVisible();
    await fav.click();

    await firstPage.waitForTimeout(1000);
    await firstPage.locator("(//a[@class='dialerLink'])[3]").click();
    await firstPage.waitForTimeout(3000);

    const number = firstPage.locator("//div[@id='Favorites']//p[contains(.,'" + cleanText + "')]");
    await expect(number).toBeVisible();

    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//p[contains(.,'"+cleanText+"')]/../../span[@class='contactListAvatar cursor-pointer']").click({force:true});

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(5000);

    await expect(secondPage.locator("#AcceptIncomingTrigger")).toBeVisible();
    console.log("Call from favourite is been connected");

    await secondPage.waitForTimeout(5000);
    await secondPage.locator("button[class='voice-call-green-button-small fa fa-phone voice-decline']").click();

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(3000);

    await firstPage.locator("//button[@data-bs-toggle='tooltip']//ion-icon[@name='call-outline']").click();
    await firstPage.locator("//button[normalize-space()='Disconnected']").click();

    await firstPage.locator("(//a[@class='dialerLink'])[4]").click();

    //removing favourite number

    await firstPage.locator("//div[@id='Favorites']//p[contains(.,'"+cleanText+"')]/../../a/ion-icon").click();
    console.log("Favourite Number is been removed from the list")
    await firstPage.waitForTimeout(1000);

    await firstPage.locator(".closeDialerSectionBtn.closeDialerPanel").click();

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(3000);

    await secondPage.waitForTimeout(3000);
    const Placeholder1 = await secondPage.locator("input[placeholder='Enter Phone Number']");
    Placeholder1.fill(FirstUserNumber);

    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const time1 = getCurrentTimeInNewYork();
    console.log(time1);

    await secondPage.waitForTimeout(3000);

    await firstPage.bringToFront();

    await firstPage.waitForTimeout(10000); 

    await firstPage.locator("//button[@class='callButton callRejectButton ng-star-inserted']").click();

    await firstPage.locator("(//a[@class='dialerLink'])[3]").click();
    await firstPage.waitForTimeout(1000); 

    
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("(//a[@class='dialerLink'])[2]").click();

    const TimeCount1 = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount1);
    const timeString1 = String(TimeCount1).split(', ')[1]; 
    console.log(timeString1);

    const isMatch1 = areTimesMatching(timeString1, time1, 1);
    expect(isMatch1).toBe(true);
    console.log("Missed Call logs is been verified");

    //missed call fav

    await firstPage.locator("(//ion-icon[@name='star-outline'])[3]").click();

    await firstPage.waitForTimeout(3000);

    await firstPage.locator("(//a[@class='dialerLink'])[3]").click();
    const missednumber = firstPage.locator("//div[@id='Favorites']//p[contains(.,'" + cleanText + "')]");
    await expect(missednumber).toBeVisible();
    console.log("Missed call number is visible in favourites");
    
    await firstPage.locator("//div[@id='Favorites']//p[contains(.,'"+cleanText+"')]/../../a/ion-icon").click();
    console.log("Favourite Number is been removed from the list")
    await firstPage.waitForTimeout(1000);

    await firstPage.locator(".closeDialerSectionBtn.closeDialerPanel").click();

    await firstPage.waitForTimeout(1000);
    await logout(firstPage);

    await browser.close();

});

//changes
test.only('SMS/Texting' , async()=>
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 

    const firstPage = await context.newPage();
    await login(firstPage,'sunpreet.bhatiya@speridian.com','P@ssword123!');
    await firstPage.waitForTimeout(3000);
    const curentUrl = firstPage.url();
    console.log(curentUrl);
     if (curentUrl.includes("https://ec-uat.brokerengage.net/"))   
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
    console.log(FirstUserNumber);
    /*await firstPage.locator("(//a[@id='mainMenu'])[7]").click();
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("(//a[normalize-space()='CTI Usage Report'])[1]").click({force:true});
    console.log("Clicked on CTI Usage report");

    const BeforeInboundMessage = await firstPage.locator("//tr[@class='ui-selectable-row tableFroze ng-star-inserted']/td[8]");
    await BeforeInboundMessage.scrollIntoViewIfNeeded();
    console.log("Scrolled on the element");
    const text = await BeforeInboundMessage.textContent();
    console.log(text +":-Normal message count before");

    const BeforeINboundMMS = await firstPage.locator("//tr[@class='ui-selectable-row tableFroze ng-star-inserted']/td[10]");
    await BeforeINboundMMS.scrollIntoViewIfNeeded();
    console.log("Scrolled on the element");
    const InBoundMMStext = await BeforeINboundMMS.textContent();
    console.log(InBoundMMStext+":-Inbound Mms count before");

    const BeforeOutboundMMS = await firstPage.locator("//tr[@class='ui-selectable-row tableFroze ng-star-inserted']/td[11]");
    await BeforeOutboundMMS.scrollIntoViewIfNeeded();
    console.log("Scrolled on the element");
    const OutbooundMMStext = await BeforeOutboundMMS.textContent();
    console.log(OutbooundMMStext + ":-Outbound mms count before");*/


    const secondPage = await context.newPage();
    await PlatfromB_Logins(secondPage,'CTICustomer','P@ssword123!');

    await secondPage.waitForTimeout(5000);
    
    const SecondUserNumber = await secondPage.locator("u[title='Voice Number']").textContent();
    const cleanText = SecondUserNumber?.trim();
    console.log(cleanText);

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(3000);

    await firstPage.locator("(//a[@class='dialerLink'])[5]").click();
    await firstPage.locator("div[id='SMSList'] button[class='btn btn-primary floatingButton']").click();

    await firstPage.waitForTimeout(3000);

    await firstPage.selectOption('#From', { index: 1 });
    await firstPage.waitForTimeout(3000);

    const ToNumber = await firstPage.locator("#tonumber");
    await ToNumber.fill(cleanText);
    console.log("Entered user number to send message");


    const TextArea = await firstPage.locator("#message");
    const Message1 = "Hello ! These is Automated text form ypur Agent Attaching your Requiremnets"
    await TextArea.fill(Message1);

    const path = require('path');
    const filePath = path.join(process.cwd(), 'correspondencePrint.pdf');
    console.log(filePath);

    await firstPage.setInputFiles("#file",filePath);
    await firstPage.waitForTimeout(1000);
    console.log("File is been uploaded");

    await firstPage.locator("//div[@class='row justify-content-end']//button[@class='SMSbuttonIcon']").click();

    const time1 = getCurrentTimeInNewYork();
    console.log(time1);
    await expect(firstPage.locator("//span[@id='toastText']")).toBeVisible();

    const [time, period] = time1.split(' ');
    let [hours, minutes] = time.split(':');
    hours = hours.replace(/^0/, '');
    const timeFormatted = `${hours}:${minutes} ${period}`;
    console.log(timeFormatted + "-------------timeformatted"); 


    await secondPage.bringToFront();
    await secondPage.waitForTimeout(4000);

    await secondPage.locator("a[title='Message']").click();
    //time tolerance
    const recTime = await secondPage.locator("(//div[@class='timer-section ng-binding'])[1]").textContent();
    console.log(recTime);
    const slicetime = recTime.split(' ');
    const timeOnly = slicetime[1] + ' ' + slicetime[2];
    console.log(timeOnly);

    const isMatch = await validateTimeWithTolerance(timeFormatted,timeOnly);
     await expect(isMatch).toBeTruthy();
    console.log("Message is been received from customer end");

    await secondPage.locator("(//li[@class='ng-scope unread'])[1]").click({force:true});
    await secondPage.waitForTimeout(3000);

    const elements = await secondPage.locator("li.ng-scope.outbound").last();
    console.log(elements);

    await expect(elements).toBeVisible();
    console.log("SMS and MMS is visible in UI")

    await secondPage.waitForTimeout(1000);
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
    console.log(senderTime+ "---------sender time");

     const [timee1, periodd1] = senderTime.split(' ');
    let [hourss1, minutess1] = timee1.split(':');
    hours = hours.replace(/^0/, '');
    const timeFormattedd1 = `${hourss1}:${minutess1} ${periodd1}`;
    console.log(timeFormattedd1 + "-------------timeformattedd1"); 

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);

    await firstPage.locator("button[data-bs-target='#Group']").click();
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("button[data-bs-target='#Personal']").click();

    //tolerance
    const agentrec =await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(agentrec);
    const slicetime1 = agentrec.split(' ');
    const timeOnly1 = slicetime1[1] + ' ' + slicetime[2];
    console.log(timeOnly1);

    const isMatch1 = await validateTimeWithTolerance(timeFormattedd1,timeOnly1);
    await expect(isMatch1).toBeTruthy();
    console.log("Message is been received from customer end");
    console.log("User is able to receive SMS and MMS");

    await firstPage.locator("//body/app-root/div[@id='toggerHamburgerId']/section[@id='content']/app-telephony/div[@class='dialerSectionContainer custm_height showDialer draggable']/div[@class='dialerSectionWrapper']/div[@id='SMS']/app-telephony-sms/div[@class='SMSWrapperSection']/div[@class='tabSection']/div[@class='tab-content float-start w-100']/div[@id='Personal']/div[@id='SMSList']/div[@class='SMSListSection']/div[@class='contactsListWrapper']/div[1]").click({force:true});

    //sms in existing chats
    const ExistingArea = await firstPage.locator("//div[@id='SMSView']//textarea[@id='replymessage']");
    const message = "Hello ! These is to check chats in Existing Conversation";
    await ExistingArea.fill(message);

    await firstPage.setInputFiles("//div[@id='SMSView']//input[@id='file_detail']",filePath);
    await firstPage.waitForTimeout(1000);
    console.log("File is been uploaded");

    await firstPage.locator("//div[@id='SMSView']//button[@class='SMSbuttonIcon']").click();

    const time2 = getCurrentTimeInNewYork();
    console.log(time2);
    await expect(firstPage.locator("//span[@id='toastText']")).toBeVisible();

    const [timee, periodd] = time2.split(' ');
    let [hourss, minutess] = timee.split(':');
    hourss = hourss.replace(/^0/, '');
    const timeFormatted1 = `${hourss}:${minutess} ${periodd}`;
    console.log(timeFormatted1  + "---------------timeformatred1"); 

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(3000);

    await secondPage.locator("a[title='Message']").click();
    const recTimeexistingMessage = await secondPage.locator("(//div[@class='timer-section ng-binding'])[1]").textContent();
    console.log(recTimeexistingMessage);
    const slicetimee1 = recTimeexistingMessage.split(' ');
    const timeOnlyy1 = slicetimee1[1] + ' ' + slicetimee1[2];
    console.log(timeOnlyy1);

    const isMatch2 = await validateTimeWithTolerance(timeFormatted1,timeOnlyy1);
    await expect(isMatch2).toBeTruthy();
    console.log("Existing chat message is been received from customer end");

    await secondPage.waitForTimeout(3000);
    await secondPage.locator("(//div[@class='timer-section ng-binding'])[1]").click();

    const elementss = await secondPage.locator("li.ng-scope.outbound").last();
    console.log(elementss);

    await expect(elementss).toBeVisible();
    console.log("SMS and MMS is visible in UI for existing chat");

    //till here done
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(3000);
    //here just sending one time so no need of double locator

    //forward chat delete chat   
    await firstPage.locator("//button[@class='btn btn-icon btn-sm']").last().click({force:true}) ;
    await firstPage.waitForTimeout(3000);
    console.log("Clicked on three dots");

    //clicked on forward
    await firstPage.locator("//ul[@class='dropdown-menu dropdown-menu-end show']//a[@class='dropdown-item'][normalize-space()='Forward']").click();
    await firstPage.waitForTimeout(2000);
    await firstPage.selectOption('#From', { index: 1 });

    await ToNumber.fill(cleanText);
    console.log("Entered user number to send message");



    const Forward = await firstPage.locator("#message")
    await Forward.clear();
    const forward = "These!1message is to check forward Functionality";
    Forward.fill(forward);

    await firstPage.locator("//div[@class='row justify-content-end']//button[@class='SMSbuttonIcon']").click();

    const time3 = getCurrentTimeInNewYork();
    console.log(time3);
    await expect(firstPage.locator("//span[@id='toastText']")).toBeVisible();

    const [time11, period1] = time3.split(' ');
    let [hours1, minutes1] = time11.split(':');
    hours1 = hours1.replace(/^0/, '');
    const timeFormatted2 = `${hours1}:${minutes1} ${period1}`;
    console.log(timeFormatted2); 

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(3000);

    await secondPage.locator("a[title='Message']").click();
    await secondPage.waitForTimeout(4000);
    await secondPage.locator("(//div[@class='timer-section ng-binding'])[1]").click();

    await secondPage.waitForTimeout(3000);
    const fwmsg = await secondPage.locator("//li[@class='ng-scope inbound']").last();
    await expect(fwmsg).toBeVisible();
    console.log("Forwarded message is received at customer end");

    
    /*const receivedMessage2 = await secondPage.locator("//span[contains(.,'"+timeFormatted2+"')]/ancestor::li/div/span[contains(.,'"+forward+"')]").textContent();
    console.log(receivedMessage2)
    console.log(receivedMessage2);
    expect(receivedMessage2).toContain(forward);

    const mmsPDF2 = await secondPage.locator("//span[contains(.,'"+timeFormatted2+"')]/ancestor::li/div/span[contains(.,'"+forward+"')]/../following-sibling::div[1]/div/a");
    console.log(mmsPDF2);
    await expect(mmsPDF2).toBeVisible();
    console.log("MMS is visible after sending to the customer from existing convesratio view");
    console.log("Forward message is working");*/

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(1000);

    //await firstPage.locator("//span[contains(.,'"+timeFormatted2+"')]/ancestor::div/p").click();

    //await firstPage.locator("//small[contains(.,'"+timeFormatted2+"')]/../p[contains(.,'"+forward+"')]/../div/button").click() ;
    //await firstPage.waitForTimeout(3000);

    await firstPage.locator("//body/app-root/div[@id='toggerHamburgerId']/section[@id='content']/app-telephony/div[@class='dialerSectionContainer custm_height showDialer draggable']/div[@class='dialerSectionWrapper']/div[@id='SMS']/app-telephony-sms/div[@class='SMSWrapperSection']/div[@class='tabSection']/div[@class='tab-content float-start w-100']/div[@id='Personal']/div[@id='SMSList']/div[@class='SMSListSection']/div[@class='contactsListWrapper']/div[1]").click({force:true});
    await firstPage.locator("//button[@class='btn btn-icon btn-sm']").last().click({force:true});
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//ul[@class='dropdown-menu dropdown-menu-end show']//a[@class='dropdown-item'][normalize-space()='Delete']").click();
    await firstPage.waitForTimeout(3000);

    await firstPage.locator("//button[normalize-space()='Yes']").click();
    await expect (firstPage.locator("//div[@id='toastMessage']")).toBeVisible();
    console.log("Message is been deleted Succesfully and popup is visible");

    //quickcall from message
    await firstPage.locator("button[class='callIcon'] ion-icon[name='call-outline']").click();
    await firstPage.waitForTimeout(3000);

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(5000);

    await expect(secondPage.locator("#AcceptIncomingTrigger")).toBeVisible();
    console.log("Quick dial from recent call is connected");

    await secondPage.waitForTimeout(3000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(5000);

    await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    await firstPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");

    /*await firstPage.waitForTimeout(2000);
    await firstPage.locator("//button[@data-bs-original-title='Refresh']").click();
    await firstPage.waitForTimeout(2000);

    await firstPage.waitForTimeout(3000);

    const AfterInboundMessage = await firstPage.locator("//tr[@class='ui-selectable-row tableFroze ng-star-inserted']/td[8]");
    await AfterInboundMessage.scrollIntoViewIfNeeded();
    console.log("Scrolled on the element");
    const Aftertext = await AfterInboundMessage.textContent();
    console.log(Aftertext +":-Normal message count After");

    const AfterINboundMMS = await firstPage.locator("//tr[@class='ui-selectable-row tableFroze ng-star-inserted']/td[10]");
    await AfterINboundMMS.scrollIntoViewIfNeeded();
    console.log("Scrolled on the element");
    const AfterInBoundMMStext = await AfterINboundMMS.textContent();
    console.log(AfterInBoundMMStext+":-Inbound Mms count After");

    const AfterOutboundMMS = await firstPage.locator("//tr[@class='ui-selectable-row tableFroze ng-star-inserted']/td[11]");
    await AfterOutboundMMS.scrollIntoViewIfNeeded();
    console.log("Scrolled on the element");
    const AfterOutbooundMMStext = await AfterOutboundMMS.textContent();
    console.log(AfterOutbooundMMStext + ":-Outbound mms count After");

    await firstPage.waitForTimeout(2000);

    if (Aftertext > text) {
    console.log("Current value is greater. and Increased from:- "+text +" to:-"+Aftertext );
    console.log("Value of Direct SMS segment is Increased");
    } 
    else {
    console.log("Current value is NOT greater.");
    }
   

    await firstPage.waitForTimeout(2000);
     
    if (AfterInBoundMMStext > InBoundMMStext) {
    console.log("Current value is greater. and Increased from:- "+InBoundMMStext +" to:-"+AfterInBoundMMStext );
    console.log("Value of Inbound MMS is Increased");
    } 
    else {
    console.log("Current value is NOT greater.");
    }

    await firstPage.waitForTimeout(2000);
     
    if (AfterOutbooundMMStext > OutbooundMMStext) {
    console.log("Current value is greater. and Increased from:- "+OutbooundMMStext +" to:-"+AfterOutbooundMMStext );
    console.log("Value of Inbound MMS is Increased");
    } 
    else {
    console.log("Current value is NOT greater.");
    }*/
    
    await logout(firstPage);
    
    browser.close();

});

test('QuickDials' ,  async()=>
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 

    const firstPage = await context.newPage();
   await login(firstPage,creds.username,creds.password);
    await firstPage.waitForTimeout(3000);
    await firstPage.waitForTimeout(3000);
    const curentUrl = firstPage.url();
    console.log(curentUrl);
     if (curentUrl.includes("https://ec-uat.brokerengage.net/"))   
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
    console.log(FirstUserNumber);

    const secondPage = await context.newPage();
    await PlatfromB_Logins(secondPage,'CEUsertwo','P@ssword123!');

    await secondPage.waitForTimeout(5000);
    
    const SecondUserNumber = await secondPage.locator("u[title='Voice Number']").textContent();
    const cleanText = SecondUserNumber?.trim();
    console.log(cleanText);

    await secondPage.waitForTimeout(3000);
    const Placeholder = await secondPage.locator("input[placeholder='Enter Phone Number']");
    Placeholder.fill(FirstUserNumber);

    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const time = getCurrentTimeInNewYork();
    console.log(time);

    await secondPage.waitForTimeout(3000);

    await firstPage.bringToFront();

    await firstPage.waitForTimeout(10000);

    const numberValidation = await firstPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log(numberValidation);
    await expect(numberValidation).toContain(cleanText);
    console.log("Assertion is done for number");

    const accept = await firstPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    accept.click();

    await firstPage.waitForTimeout(3000);

    const expectt = await expect(firstPage.locator("dd:has-text('"+ cleanText +"')")).toBeVisible();
    console.log("Second user number is visible in disposition");

    
    await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();

    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(5000);

    await secondPage.reload();
    await secondPage.waitForTimeout(3000);

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(2000);

    await firstPage.locator("ion-icon[name='time-outline']").click();

    const TimeCount = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount);
    const timeString = String(TimeCount).split(', ')[1]; 
    console.log(timeString);

    const isMatch = areTimesMatching(timeString, time, 1);
    expect(isMatch).toBe(true);

    await firstPage.waitForTimeout(4000);

    await firstPage.locator("(//span[@class='contactListAvatar outgoing'])[1]").click();

    await firstPage.waitForTimeout(3000);
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(5000);

    await expect(secondPage.locator("#AcceptIncomingTrigger")).toBeVisible();
    console.log("Quick dial from message is connected");

    await secondPage.waitForTimeout(3000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(5000);

    await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");

    console.log("Quick dial from Recent Call is connected and it is validated");

    await secondPage.bringToFront();
    await secondPage.reload();

    await secondPage.waitForTimeout(5000);

    //missed call
    await secondPage.waitForTimeout(3000);
    const Placeholder1 = await secondPage.locator("input[placeholder='Enter Phone Number']");
    Placeholder1.fill(FirstUserNumber);

    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const time1 = getCurrentTimeInNewYork();
    console.log(time1);

    await secondPage.waitForTimeout(3000);

    await firstPage.bringToFront();

    await firstPage.waitForTimeout(10000);

    await firstPage.locator("//button[@class='callButton callRejectButton ng-star-inserted']").click();
    await secondPage.bringToFront();
    await secondPage.reload();
    await secondPage.waitForTimeout(4000);

    await firstPage.bringToFront();
    
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//a[@data-tabtext='Missed']").click();

    await firstPage.locator("ion-icon[name='time-outline']").click();

    const TimeCount1 = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount1);
    const timeString1 = String(TimeCount1).split(', ')[1]; 
    console.log(timeString1);

    const isMatch1 = areTimesMatching(timeString1, time1, 1);
    expect(isMatch1).toBe(true);
    console.log("Missed Call is visible under Missed call section");

    await firstPage.waitForTimeout(4000);
    await firstPage.locator("(//span[@class='contactListAvatar missed'])[1]").click();
    await firstPage.waitForTimeout(3000);
    await secondPage.bringToFront();
    await secondPage.waitForTimeout(5000);

    await expect(secondPage.locator("#AcceptIncomingTrigger")).toBeVisible();
    console.log("Quick dial from Missed calls is connected and validated");

    await secondPage.waitForTimeout(3000);
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(3000);

    await logout(firstPage);


});

test.only('AgentStatus' , async()=>
{
 const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 

    const firstPage = await context.newPage();
    await login(firstPage,creds.username,creds.password);
    await firstPage.waitForTimeout(3000);
     const curentUrl = firstPage.url();
    console.log(curentUrl);
     if (curentUrl.includes("https://ec-uat.brokerengage.net/"))   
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
    console.log(FirstUserNumber);
     
    const username = await firstPage.locator(".userName.ng-star-inserted").textContent();
    const cleanusername = username?.trim();
    console.log(cleanusername);

    await firstPage.locator("//a[@aria-label='Megamenu dropdown']").click();
    await firstPage.waitForTimeout(1000);
    // await firstPage.locator("//a[@href='/hub/telephony-dashboard-new']").click();

    await firstPage.waitForTimeout(4000);
    
    const status = await firstPage.locator("//tbody[@class='p-element p-datatable-tbody']/tr/td[contains(.,'"+cleanusername+"')]/ancestor::tr/td[2]/div/div");
    await status.scrollIntoViewIfNeeded();
    const text = await status.textContent();
    console.log(text);
    await expect(text).toContain("Ready");


    const secondPage = await context.newPage();
    await PlatfromB_Logins(secondPage,'CTICustomer','P@ssword123!');

    await secondPage.waitForTimeout(5000);
    
    const SecondUserNumber = await secondPage.locator("u[title='Voice Number']").textContent();
    const cleanText = SecondUserNumber?.trim();
    console.log(cleanText);

    await secondPage.waitForTimeout(3000);
    const Placeholder = await secondPage.locator("input[placeholder='Enter Phone Number']");
    Placeholder.fill(FirstUserNumber);

    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const time = getCurrentTimeInNewYork();
    console.log(time);

    await secondPage.waitForTimeout(3000);

    await firstPage.bringToFront();

    await firstPage.waitForTimeout(10000);

    const numberValidation = await firstPage.locator("(//p[@class='contactNumber'])[1]").textContent();
    console.log(numberValidation);
    await expect(numberValidation).toContain(cleanText);
    console.log("Assertion is done for number");

    const accept = await firstPage.locator("//button[@class='callButton callAcceptButton ng-star-inserted']");  
    accept.click();

    await firstPage.waitForTimeout(3000);

    const expectt = await expect(firstPage.locator("dd:has-text('"+ cleanText +"')")).toBeVisible();
    console.log("Second user number is visible in disposition");

    
    await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();

    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(5000);

    await secondPage.reload();
    await secondPage.waitForTimeout(3000);

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(2000);

    await firstPage.locator("ion-icon[name='time-outline']").click();

    const TimeCount = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount);
    const timeString = String(TimeCount).split(', ')[1]; 
    console.log(timeString);

    const isMatch = areTimesMatching(timeString, time, 1);
    expect(isMatch).toBe(true);

    await firstPage.waitForTimeout(4000);
    await firstPage.locator("a[class='closeDialerSectionBtn closeDialerPanel'] ion-icon[name='close-outline']").click();

    await firstPage.locator(".dialerAvatarSection.available").click();
    await firstPage.locator("//div[@id='userStatus']//ion-icon[@name='chevron-down-outline']").click();

    await firstPage.locator(".offline.ng-star-inserted").click();
    await firstPage.waitForTimeout(3000);

    await firstPage.locator("button[title='Refresh']").click();

    //offline
    await firstPage.waitForTimeout(6000);
    const Offline = await firstPage.locator("//tbody[@class='p-element p-datatable-tbody']/tr/td[contains(.,'"+cleanusername+"')]/ancestor::tr/td[2]/div/div");
    await Offline.scrollIntoViewIfNeeded();
    const offline  = await Offline.textContent();
    console.log(offline);
    await expect(offline).toContain("Offline");

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(3000);

    await secondPage.waitForTimeout(3000);
    Placeholder.fill(FirstUserNumber);

    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const offlinetime = getCurrentTimeInNewYork();
    console.log(offlinetime);

    await secondPage.waitForTimeout(3000);

    await firstPage.bringToFront();

    await firstPage.waitForTimeout(8000);

    await firstPage.locator("//a[@data-tabtext='Missed']").click();
    await firstPage.locator("ion-icon[name='time-outline']").click();

    const TimeCount1 = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount1);
    const timeString1 = String(TimeCount1).split(', ')[1]; 
    console.log(timeString1);

    const isMatch1 = areTimesMatching(timeString1, offlinetime, 1);
    expect(isMatch1).toBe(true);
    console.log("Missed Call Entries is visible as User is in offline status")

    await firstPage.locator("//a[@class='closeDialerSectionBtn closeDialerPanel']//ion-icon[@name='close-outline']").click();


    //away

    await firstPage.locator(".dialerAvatarSection.offline").click();
    await firstPage.locator("//div[@id='userStatus']//ion-icon[@name='chevron-down-outline']").click();

    await firstPage.locator("//a[normalize-space()='Away']").click();
    await firstPage.waitForTimeout(3000);

    await firstPage.locator("button[title='Refresh']").click();

    await firstPage.waitForTimeout(3000);
    const away = await firstPage.locator("//tbody[@class='p-element p-datatable-tbody']/tr/td[contains(.,'"+cleanusername+"')]/ancestor::tr/td[2]/div/div");
    await away.scrollIntoViewIfNeeded();
    const awayy  = await away.textContent();
    console.log(awayy);
    await expect(awayy).toContain("Away");

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(3000);
    await secondPage.reload();
    await secondPage.waitForTimeout(3000);
    Placeholder.fill(FirstUserNumber);

    await secondPage.locator("//button[@ng-click='CTICtrl.makeOutboundCall()']").click();
    const awaytime = getCurrentTimeInNewYork();
    console.log(offlinetime);

    await secondPage.waitForTimeout(3000);

    await firstPage.bringToFront();

    await firstPage.waitForTimeout(8000);

    await firstPage.locator("//a[@data-tabtext='Missed']").click();
    await firstPage.locator("ion-icon[name='time-outline']").click();

    const TimeCount2 = await firstPage.locator("(//span[@class='callTime'])[1]").textContent();
    console.log(TimeCount2);
    const timeString2 = String(TimeCount2).split(', ')[1]; 
    console.log(timeString2);

    const isMatch2 = areTimesMatching(timeString2, awaytime, 1);
    expect(isMatch2).toBe(true);
    console.log("Missed Call Entries is visible as User is in Away status")

    await firstPage.locator("//a[@class='closeDialerSectionBtn closeDialerPanel']//ion-icon[@name='close-outline']").click();

    await firstPage.waitForTimeout(3000);
    await logout(firstPage);



});


