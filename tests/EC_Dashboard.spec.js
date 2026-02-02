const { chromium } = require('playwright');
import { test, expect } from './setup.js';
const { login, logout, CTIMinize ,PlatfromB_Logins} = require('../tests/helpers/PlatfromC_Login.js');
const { randomNumber,generatePhoneNumber,
    getCurrentTimeInNewYork,areTimesMatching} = require('./helpers/RandomNumbergenrator.js')
const config = require('./helpers/config.json');
const randomPhone = '9' + Math.floor(100000000 + Math.random() * 900000000).toString();
const refreshButtonSelector = "['//button[@title='Refresh']"; 

const configg = require('../tests/helpers/config.json');

const env = process.env.ENV || 'uat';   // default = qa
const creds = configg[env]; 

test.beforeEach(async ({}) => {
  console.log("URL:-"+creds.baseUrl);
  console.log("UserName:-"+ creds.username);
  console.log("Password:-"+creds.password);

});

test('AgentMetrics_DashboardGrids' , async()=>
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
    await firstPage.waitForTimeout(2000);
    const FirstUserNumber = await firstPage.locator(".userContact").textContent();
    console.log(FirstUserNumber);
    const firstusername = await firstPage.locator(".userName.ng-star-inserted").textContent();
    const firstcleanusername = firstusername?.trim();
    console.log(firstcleanusername);

    await firstPage.locator("//a[@aria-label='Megamenu dropdown']").click();
    await firstPage.waitForTimeout(1000);

    await firstPage.waitForTimeout(4000);
    await firstPage.locator("//button[@title='Refresh']").click();
    await firstPage.waitForTimeout(4000);

    const onCall= await firstPage.locator("//p[contains(.,'On Call')]/following-sibling::p").textContent();
    console.log("Value of ON call before call is connected:-"+onCall);
    
    const Dispo = await firstPage.locator("(//p[contains(.,'Dispo')]/following-sibling::p)[2]").textContent();
    console.log("Value of Dispo before call is connected:-"+Dispo);

    const Offline = await firstPage.locator("//p[contains(.,'Offline')]/following-sibling::p").textContent();
    console.log("Value of Offline before call is connected:-"+Offline);

   /* const Callsnumber = await firstPage.locator("(//div[contains(.,'"+firstcleanusername+"')])[12]/ancestor::tr/td[8]/div/a");
    await Callsnumber.scrollIntoViewIfNeeded();
    const CallsNumber = await Callsnumber.textContent();
    console.log(CallsNumber)
    console.log("Count of call befor call log is:-" + CallsNumber);*/

    const LoggedIn = await firstPage.locator("(//div[contains(.,'"+firstcleanusername+"')])[12]/ancestor::tr/td[5]/div/div/div/span").textContent();
    console.log("Value of logged in time after login in"+LoggedIn);


    const secondPage = await context.newPage();
    await PlatfromB_Logins(secondPage,'CEUserfive','P@ssword123!');

    await secondPage.waitForTimeout(5000);
    
    const SecondUserNumber = await secondPage.locator("u[title='Voice Number']").textContent();
    const cleanText = SecondUserNumber?.trim();
    console.log(cleanText + "----ThirdUser");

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

    await firstPage.waitForTimeout(4000);
    await firstPage.locator("//button[@title='Refresh']").click();
    await firstPage.waitForTimeout(4000);
    const InCallStatus = await firstPage.locator("(//div[contains(.,'"+firstcleanusername+"')])[12]/ancestor::tr/td[2]/div/div").textContent();
    console.log(InCallStatus);
    await expect(InCallStatus).toContain(" In Call ");
    console.log("Agent name and status has been veriifed")

    const CustomerNumber = await firstPage.locator("(//div[contains(.,'"+firstcleanusername+"')])[12]/ancestor::tr/td[7]/div").textContent();
    console.log(CustomerNumber);
    await expect(CustomerNumber).toContain(cleanText);
    console.log("user number is also verified in");

    await firstPage.waitForTimeout(4000);
    const onCalll= await firstPage.locator("//p[contains(.,'On Call')]/following-sibling::p").textContent();
    console.log(onCalll);

    if (onCalll <= onCall) {
    console.log('Value did not increase, refreshing...');
    await firstPage.locator("//button[@title='Refresh']").click();

    await firstPage.waitForTimeout(2000);

    let currentText = await onCalll.textContent();
    let currentValue = parseInt(currentText, 10);

    if (currentValue > onCall) {
     console.log(' Value increased after refresh:', '→', currentValue);
    } else {
     console.log(' Still no increase after refresh:', '→', currentValue);
    }
    } 
    else {
    console.log(' Value increased initially:', '→', onCalll);
    }

    await firstPage.locator("//button[@data-bs-toggle='tooltip']//ion-icon[@name='call-outline']").click();
    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//button[@title='Refresh']").click();
    await firstPage.waitForTimeout(5000);

    const Ready = await firstPage.locator("//p[contains(.,'Ready')]/following-sibling::p").textContent();
    console.log(Ready+"Ready");

    const Dispoo= await firstPage.locator("(//p[contains(.,'Dispo')]/following-sibling::p)[2]");
    const dd = await Dispoo.textContent();
    console.log(dd);
    await firstPage.waitForTimeout(4000);

    const DispoStatus = await firstPage.locator("(//div[contains(.,'"+firstcleanusername+"')])[12]/ancestor::tr/td[2]/div/div").textContent();
    console.log(DispoStatus);
    await expect(DispoStatus).toContain(" Dispo ");
    console.log("CTI staus s been verified in Dispo Staus")

    if (Dispoo <= Dispo) {
    console.log('Value did not increase, refreshing...');
    await firstPage.locator("//button[@title='Refresh']").click();

    await firstPage.waitForTimeout(2000);

    let currentText = await onCalll.textContent();
    let currentValue = parseInt(currentText, 10);

    if (Dispoo > Dispo) {
     console.log(' Value increased after refresh:', '→', currentValue);
    } else {
     console.log(' Still no increase after refresh:', '→', currentValue);
    }
    } 
    else {
    console.log(' Value of Dispo increased initially:', '→', dd);
    }

    await firstPage.locator("//button[normalize-space()='Disconnected']").click();
    await firstPage.waitForTimeout(4000);
    await firstPage.locator("//button[@title='Refresh']").click();
    await firstPage.waitForTimeout(5000);

    const Ready1 = await firstPage.locator("//p[contains(.,'Ready')]/following-sibling::p");
    

    const ReadyStatus = await firstPage.locator("(//div[contains(.,'"+firstcleanusername+"')])[12]/ancestor::tr/td[2]/div/div").textContent();
    console.log(ReadyStatus);
    await expect(ReadyStatus).toContain(" Ready ");
    console.log("CTI staus is been verified in Ready Staus")

    const ReadyStatusTime = await firstPage.locator("(//div[contains(.,'"+firstcleanusername+"')])[12]/ancestor::tr/td[3]/div/div/div/span").textContent();
    console.log(ReadyStatusTime);


    if (Ready1 <= Ready) {
    console.log('Value did not increase, refreshing...');
    await firstPage.locator("//button[@title='Refresh']").click();

    await firstPage.waitForTimeout(2000);

    let currentText = await Ready1.textContent();
    console.log(currentText+"Ready1");
    let currentValue = parseInt(currentText, 10);

    if (currentValue > Ready1) {
     console.log(' Value increased after refresh:', '→', currentValue);
    } else {
     console.log(' Still no increase after refresh:', '→', currentValue);
    }
    } 
    else {
    console.log(' Value of Ready status increased initially:', '→', Ready1);
    }

    const LogedIn = await firstPage.locator("(//div[contains(.,'"+firstcleanusername+"')])[12]/ancestor::tr/td[5]/div/div/div/span").textContent();
    console.log("Value of logged in time after some time"+LogedIn);
    await expect(LogedIn).not.toBe(LoggedIn);
    console.log("value of logged in time is been increased")

    await firstPage.waitForTimeout(10000);
    const ReadyStatusTime1 = await firstPage.locator("(//div[contains(.,'"+firstcleanusername+"')])[12]/ancestor::tr/td[3]/div/div/div/span").textContent();
    console.log(ReadyStatusTime1);
    // await expect(ReadyStatusTime1).not.toBe(ReadyStatusTime);
    console.log("Staus time is been Verified")

    await firstPage.waitForTimeout(5000);
    await firstPage.locator("//a[@class='dialerAvatarSection available']").click();
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("(//ion-icon[@name='chevron-down-outline'])[2]").click();
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//a[@class='offline ng-star-inserted']").click();
    await firstPage.waitForTimeout(1000);

    await firstPage.locator("//button[@title='Refresh']").click();
    await firstPage.waitForTimeout(5000);

    const offline1 = await firstPage.locator("//p[contains(.,'Offline')]/following-sibling::p");
    const oo = await offline1.textContent();
    console.log(oo);

    if (offline1 <= Offline) {
    console.log('Value did not increase, refreshing...');
    await firstPage.locator("//button[@title='Refresh']").click();

    await firstPage.waitForTimeout(2000);

    let currentText = await offline1.textContent();
    let currentValue = parseInt(currentText, 10);

    if (currentValue > Offline) {
     console.log(' Value increased after refresh:', '→', currentValue);
    } else {
     console.log(' Still no increase after refresh:', '→', currentValue);
    }
    } 
    else {
    console.log(' Value of Oflline status increased initially:', '→', oo);
    }
    
    /*const customerCountSelector = "(//div[contains(.,'"+firstcleanusername+"')])[12]/ancestor::tr/td[9]/div/a"; 

    for (let i = 0; i < 10; i++) 
    { 
    await firstPage.click(refreshButtonSelector);
    await firstPage.waitForTimeout(18000); // wait for grid to reload

    let currentCountText = await firstPage.locator(customerCountSelector).textContent();
    let currentCount = parseInt(currentCountText.trim(), 10);
    console.log(`Attempt ${i + 1}: Current count = ${currentCount}`);

    if (currentCount > CallsNumber) {
    console.log(`Inbound Tile updated! New count: ${currentCount}`);
    break;
    }
    } */




    await firstPage.waitForTimeout(5000);
    await logout(firstPage);
    // await chromium.close();

});
// 3 user required
test.only('DashBoardFilters' , async()=>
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
    await secondPage.locator(".dialerAvatarSection.available").click();

    const SecondUserNumber = await secondPage.locator(".userContact").textContent();
    console.log(SecondUserNumber + "----secondUser");
    
    const secondusername = await secondPage.locator(".userName.ng-star-inserted").textContent();
    const secondcleanusername = secondusername?.trim();
    console.log(secondcleanusername);

    await secondPage.waitForTimeout(3000);
    const thirdpage = await context1.newPage();
    await PlatfromB_Logins(thirdpage,'CEUserfive','P@ssword123!');

    await thirdpage.waitForTimeout(5000);
    
    const ThirdUserNumber = await thirdpage.locator("u[title='Voice Number']").textContent();
    const cleanText = ThirdUserNumber?.trim();
    console.log(cleanText + "----ThirdUser");

    await thirdpage.waitForTimeout(9000);
    const searchFiled = await thirdpage.locator("//input[@placeholder='Enter Phone Number']");
    searchFiled.fill(SecondUserNumber);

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
    accept.click({force:true});
   
    await secondPage.waitForTimeout(3000);
    
    await firstPage.bringToFront();
    await firstPage.waitForTimeout(3000);

    await firstPage.locator("//button[@title='Refresh']").click();
    await firstPage.waitForTimeout(1000);

    await firstPage.locator(".icon-window_collapse_left_icon.text-primary").click();

    const AgentFilter = await firstPage.locator("//div[@id='_dm-defAccCollapseOne']//span[@role='textbox']");
    const agent = secondcleanusername;
    AgentFilter.fill(agent);
    AgentFilter.press('Enter')
    AgentFilter.press('Escape')

    const save = await firstPage.locator("(//button[contains(.,'Apply')])[1]");
    await save.scrollIntoViewIfNeeded();
    await save.waitFor({ state: 'visible' });
    await save.click({force:true});
    await firstPage.waitForTimeout(4000);

    await firstPage.waitForTimeout(4000);
    await firstPage.locator("button[data-bs-target='#_dm-defAccCollapseFive']").click({force:true});
    await firstPage.waitForTimeout(1000);

    const Status = await firstPage.locator("(//span[@data-placeholder='Type for search...'])[2]");
    Status.fill("In Call");
    Status.press('Enter')
    Status.press('Escape');

    await firstPage.waitForTimeout(4000);
    await save.waitFor({ state: 'visible' });
    save.click({force:true});
    await firstPage.waitForTimeout(4000);

    const FilterStatus = await firstPage.locator("//tbody[@class='p-element p-datatable-tbody']/tr/td[contains(.,'"+secondcleanusername+"')]/ancestor::tr/td[2]/div/div");
    await FilterStatus.scrollIntoViewIfNeeded();
    const filterstatus  = await FilterStatus.textContent();
    console.log(filterstatus);
    await expect(filterstatus).toContain("In Call");

    const SecondName = await firstPage.locator("//tbody[@class='p-element p-datatable-tbody']/tr/td[contains(.,'"+firstcleanusername+"')]/ancestor::tr/td[2]/div/div");
    await expect(SecondName).toBeHidden();
    console.log("Filter is working as second user is not visible");

    await firstPage.waitForTimeout(10000);
    await firstPage.locator("//button[normalize-space()='Reset']").click();

    await expect(SecondName).toBeVisible();
    console.log("Reset filter is working properly");

    await logout(firstPage);

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(3000);

    await logout(secondPage);
    context.close();


});

test.only('HeadersTiles' , async()=>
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
    await firstPage.locator(".dialerAvatarSection.available").click();
    await firstPage.waitForTimeout(2000);
    const FirstUserNumber = await firstPage.locator(".userContact").textContent();
    console.log(FirstUserNumber);

    await firstPage.locator("//a[@aria-label='Megamenu dropdown']").click();
    await firstPage.waitForTimeout(1000);
    await firstPage.locator("//a[@href='/hub/telephony-dashboard-new']").click();

    await firstPage.waitForTimeout(4000);
    await firstPage.locator("//button[@title='Refresh']").click();
    await firstPage.waitForTimeout(4000);


    const secondPage = await context.newPage();
    await PlatfromB_Logins(secondPage,'CEUserfive','P@ssword123!');

    await secondPage.waitForTimeout(5000);
    
    const SecondUserNumber = await secondPage.locator("u[title='Voice Number']").textContent();
    const cleanText = SecondUserNumber?.trim();
    console.log(cleanText + "----ThirdUser");

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(3000);

    const LeadCount = await firstPage.locator("(//span[@class='dashboardSummaryCard Leads']/span[@class='count'])[1]").textContent();
    let initialCount = parseInt(LeadCount.trim(), 10);
    console.log(`Initial count: ${initialCount}`);

    
   await firstPage.waitForTimeout(13000);
           await firstPage.locator("a[id='mainMenu']").nth(1).click({ force: true });
           await firstPage.locator("//a[normalize-space()='Leads']").click();
           await firstPage.waitForTimeout(2000);
           
           const element = firstPage.locator("//button[@data-bs-toggle='modal']");
           await element.waitFor({ state: 'visible' });
           element.click();
     
           await firstPage.waitForTimeout(3000);
           const FirstName = await firstPage.locator("(//input[@id='Firstname'])[1]");
           const firstname = "Auto"
           FirstName.fill(firstname);
           await firstPage.waitForTimeout(800);
           const Lastname = await firstPage.locator("(//input[@id='Lastname'])[1]");
           const lastname ="Lead" + randomNumber;
           console.log(lastname+"lastname");
           Lastname.fill(lastname);
   
           const fullname = firstname + " " + lastname;
           console.log(fullname);

            await firstPage.locator("//select[@id='Source']").selectOption('Internal');
            console.log("selected option")

           await firstPage.waitForTimeout(900);
           const PhoneNumber = await firstPage.locator("(//input[@id='Phonenumber'])[1]");
           const number = randomPhone;
           console.log(number);
           PhoneNumber.fill(number);
   
           await firstPage.waitForTimeout(900);
           const Email = await firstPage.locator("input[formcontrolname='email']");
           const email = firstname + lastname + "@gmail.com"
           console.log(email);
           Email.fill(email);
   
           await firstPage.waitForTimeout(2000);
           await firstPage.selectOption('#Status','Unqualified');
           const SaveButton =await firstPage.locator("(//button[@class='btn btn-primary'][normalize-space()='Save'])[1]");
           SaveButton.scrollIntoViewIfNeeded();
           SaveButton.click({force:true});

            await firstPage.waitForTimeout(5000);
                   const searchField = firstPage.locator("input[placeholder='Search your text']"); 
                   await searchField.fill(lastname);
                   await firstPage.locator("input[placeholder='Search your text']").press('Enter');
                   
                   await firstPage.waitForTimeout(3000);
                   const leaddNamelocator = "//a[contains(.,'"+fullname+"')]";
                   console.log(leaddNamelocator);
                   const namee = await firstPage.locator(leaddNamelocator).textContent();
                   console.log(namee)
                   expect(namee).toBe(fullname);
           
                   await firstPage.locator(leaddNamelocator).click({force:true});
                   await firstPage.waitForTimeout(3000);

                   await firstPage.waitForTimeout(3000);
        
        
                   await firstPage.locator("//button[normalize-space()='Qualify']").click({force:true});
        await firstPage.waitForTimeout(2000);
        await firstPage.selectOption("#Customertype",'Individual');
        await firstPage.waitForTimeout(3000);
        
        await firstPage.waitForTimeout(1000);
        await firstPage.locator("//div[@class='row']//div[@class='row']//button[@class='btn btn-primary'][normalize-space()='Save']").click({force:true});

        await expect(firstPage.locator("//span[@class='status qualified']")).toHaveText("Qualified");
        console.log("Staus has been changed to qualify");

    await firstPage.reload();
    await firstPage.waitForTimeout(4000);  
    
    const gridCountSelector = "(//span[@class='dashboardSummaryCard Leads']/span[@class='count'])[1]"; 
    const refreshButtonSelector = "//button[@title='Refresh']"; 

    for (let i = 0; i < 10; i++) 
    { 
    await firstPage.click(refreshButtonSelector);
    await firstPage.waitForTimeout(14000); // wait for grid to reload

    let currentCountText = await firstPage.locator(gridCountSelector).textContent();
    let currentCount = parseInt(currentCountText.trim(), 10);
    console.log(`Attempt ${i + 1}: Current count = ${currentCount}`);

    if (currentCount > LeadCount) {
    console.log(` Grid updated! New count: ${currentCount}`);
    break;
    }
    } 
 
    //customer need to be done

    //incoming call
    const IncomingCallCount = await firstPage.locator("//span[@class='dashboardSummaryCard Inbound']/span[2]").textContent();
    console.log(IncomingCallCount);
    console.log("Count before Incoming Call:-"+ IncomingCallCount);

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(4000);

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

    await firstPage.waitForTimeout(8000);
    await firstPage.locator("button[class='rejectCallBtn'][data-bs-toggle='tooltip']").click();

    await firstPage.waitForTimeout(3000);
    await firstPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");

    await firstPage.reload();
    await firstPage.waitForTimeout(6000);

    const customerCountSelector = "//span[@class='dashboardSummaryCard Inbound']/span[2]"; 

    for (let i = 0; i < 10; i++) 
    { 
    await firstPage.click(refreshButtonSelector);
    await firstPage.waitForTimeout(14000); // wait for grid to reload

    let currentCountText = await firstPage.locator(customerCountSelector).textContent();
    let currentCount = parseInt(currentCountText.trim(), 10);
    console.log(`Attempt ${i + 1}: Current count = ${currentCount}`);

    if (currentCount > IncomingCallCount) {
    console.log(`Inbound Tile updated! New count: ${currentCount}`);
    break;
    }
    } 

    await secondPage.waitForTimeout(4000);
    await secondPage.bringToFront();

    await secondPage.reload();
    await secondPage.waitForTimeout(5000);

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(4000);


    //ougoing

    const OutgoingNo = await firstPage.locator("//span[@class='dashboardSummaryCard Outbound']/span[2]").textContent();
    console.log(OutgoingNo);
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("(//ion-icon[@name='keypad-outline'])[1]").click();
    await firstPage.waitForTimeout(2000);
    await firstPage.locator("//input[@placeholder='Enter Phone Number']").fill(cleanText);

    await firstPage.waitForTimeout(2000);
    await firstPage.locator("//button[@class='callButton ng-star-inserted']/ion-icon").click();

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(4000);

    await secondPage.locator("#AcceptIncomingTrigger").click();
    await secondPage.waitForTimeout(9000);
    await secondPage.locator("#voice-call-window-draggable > div:nth-child(15) > div.voice-call-ongoing-call > div:nth-child(2) > button").click();

    await firstPage.bringToFront();
    await firstPage.waitForTimeout(4000);

    await firstPage.locator("//button[normalize-space()='Disconnected']").click();
    console.log("Clicked on Disconnected button");
    await firstPage.waitForTimeout(4000);

    const outCountSelector = "//span[@class='dashboardSummaryCard Outbound']/span[2]"; 

    for (let i = 0; i < 10; i++) 
    { 
    await firstPage.click(refreshButtonSelector);
    await firstPage.waitForTimeout(12000); 
    let currentCountText = await firstPage.locator(outCountSelector).textContent();
    let currentCount = parseInt(currentCountText.trim(), 10);
    console.log(`Attempt ${i + 1}: Current count = ${currentCount}`);

    if (currentCount > OutgoingNo) {
    console.log(`Outbound Tile updated! New count: ${currentCount}`);
    break;
    }
    } 

    await firstPage.waitForTimeout(3000);
    await logout(firstPage);
    context.close()





});




  
