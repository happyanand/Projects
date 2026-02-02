import { test, expect } from './setup.js';
const { login, logout, CTIMinize } = require('./helpers/PlatfromC_Login.js');
const { randomNumber,employerName,getNextUSDate} = require('./helpers/RandomNumbergenrator.js')
const { chromium } = require('playwright');
const {writeToSpecificCell ,readFromSpecificCell,writeToSpecificCellBOB} = require('./helpers/ExcelHelpers.js');
const path = require("node:path");
const exp = require('node:constants');

const configg = require('../tests/helpers/config.json');

const env = process.env.ENV || 'uat';   // default = qa
const creds = configg[env]; 



const randomPhone = '9' + Math.floor(100000000 + Math.random() * 900000000).toString();
const randomThreeDigitNumber = Math.floor((Math.random() * 900) + 100).toString();

/*test.beforeEach(async ({}) => {
  console.log("URL:-"+creds.baseUrl);
  console.log("UserName:-"+ creds.username1);
  console.log("Password:-"+creds.password1);

});*/

test.only('Service_Request', async()=>
{

    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    const page = await context.newPage();
     
    await login(page,creds.username1,creds.password1);
    await page.waitForTimeout(3000);
    await CTIMinize(page);
        
    await page.locator(".dialerAvatarSection.available").click();
    const firstusername = await page.locator(".userName.ng-star-inserted").textContent();
    const firstcleanusername = firstusername?.trim();
    console.log(firstcleanusername);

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
            
    //last    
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
    
    await page.waitForTimeout(2800);
    await page.locator("a[aria-label='Megamenu dropdown']").click();
    await page.waitForTimeout(3000);
    page.locator("//a[normalize-space()='Service Request']").click({force:true});
    // console.log("Clicked on Service Button:",page.url())
          

    await page.waitForTimeout(3000);
    await page.locator("(//span[@class='psi-add addIcon'])[1]").click();
    await page.waitForTimeout(2000);

    const CustomerName = await page.locator("(//input[@placeholder='Type for search...'])[1]");
    CustomerName.fill(fullname);
    await page.locator("//button[@data-bs-target='#searchCustomer']").click();
    await page.waitForTimeout(3000);
    await page.locator("//input[@name='accountId']").click();
    await page.waitForTimeout(2000);
    await page.locator("div[id='searchCustomer'] div[class='modal-footer'] button[aria-label='Close']").click();

    await page.selectOption("//select[@name='SrType']",'New Enrollment');
    await page.waitForTimeout(1000);
    const SRValue = await page.locator("//select[@name='SrType']").evaluate(el => el.value);
    console.log("SR type:- "+SRValue);

    await page.waitForTimeout(1000);
    await page.selectOption("select[name='SRActivitySubType']",'New Enrollment');
    await page.waitForTimeout(1000);
    const SubTypeValue = await page.locator("select[name='SRActivitySubType']").evaluate(el => el.value);
    console.log("Subtype type:- "+SubTypeValue);

    const curentUrl = page.url();
    console.log(curentUrl);

    let ProductTypeValue;
    let ToBeActionedValue;


    if (
      curentUrl.includes("https://ec-uat.brokerengage.net/") ||
      curentUrl.includes("https://ec-demo.brokerengage.net/")
      )   
    { 
    
    await page.waitForTimeout(1000);
    await page.selectOption("//select[@name='SRProduct']",'CE');
    await page.waitForTimeout(1000);
    ProductTypeValue = await page.locator("//select[@name='SRProduct']").evaluate(el => el.value);
    console.log("ProductTypeValue:- "+ProductTypeValue);

    //select[@name='SRActionedBy']
    await page.waitForTimeout(1000);
    await page.selectOption("//select[@name='SRActionedBy']",'QA');
    await page.waitForTimeout(1000);
    ToBeActionedValue = await page.locator("//select[@name='SRActionedBy']").evaluate(el => el.value);
    console.log("ToBeActioned type:- "+ToBeActionedValue);

    }
    else{
      console.log("Prod env product type and actioned by not required");
    }

    await page.waitForTimeout(1000);
    await page.locator("//button[@type='submit'][normalize-space()='Save']").click();
    await page.waitForTimeout(1000);
    const SearchField = await page.locator("(//input[@id='search'])[1]");
    SearchField.fill(fullname);
    SearchField.press('Enter');

    await page.waitForTimeout(4000);
    await expect(page.locator("(//td[contains(.,'"+fullname+"')])[1]")).toBeVisible();
    console.log("Customer Name is Visible in Grid");
  

    await expect(page.locator("(//tbody[@class='p-element p-datatable-tbody']//td[contains(.,'"+SRValue+"')])[1]")).toBeVisible();
    console.log("Service Request type is Visible in Grid");

    await expect(page.locator("(//tbody[@class='p-element p-datatable-tbody']//td[contains(.,'"+SubTypeValue+"')])[1]")).toBeVisible();
    console.log("Service Request Sub type is Visible in Grid");
    await page.waitForTimeout(3000);
    
    await page.waitForTimeout(1000);
    const requestNumber = await page.locator("//tbody[@class='p-element p-datatable-tbody']//td[2]/a");
    const number = await requestNumber.textContent();
    console.log(number);
    await page.waitForTimeout(2000);
    await requestNumber.click({force:true});
    console.log("Request Number is Visible in Grid");
    await page.waitForTimeout(5000);

    await expect(page.locator("//dd[contains(.,'"+fullname+"')]")).toBeVisible();
    console.log("Customer FullName is Visible in Grid");

    await expect(page.locator("//dt[contains(.,'Request Type')]//following-sibling::dd[contains(.,'"+SRValue+"')]")).toBeVisible();
    console.log("Request Type is Visible in Grid");

    await expect(page.locator("//dt[contains(.,'Request Type')]//following-sibling::dd[contains(.,'"+SubTypeValue+"')]")).toBeVisible();
    console.log("Request Type is Visible in Grid");

    if(
      curentUrl.includes("https://ec-uat.brokerengage.net/") ||
      curentUrl.includes("https://ec-demo.brokerengage.net/")
      )   
    {     
    await expect(page.locator("//dt[contains(.,'To Be Actioned By')]//following-sibling::dd[contains(.,'"+ToBeActionedValue+"')]")).toBeVisible();
    console.log("To Be Actioned is Visible in Grid");
    }
    else{console.log("Prod env Actioned by not needed")

    }

    await page.waitForTimeout(2000);
    await page.locator("//div[@class='tab-menu horizontal-list']/button").click({force:true});
    await page.waitForTimeout(2000);

    await page.selectOption("#SRActivityType",'Others');
    await page.waitForTimeout(2000);
    await page.locator("//div[@class='modal-footer']//button[@type='submit'][normalize-space()='Save']").click({force:true});
    await page.waitForTimeout(3000);

    await page.locator("//button[normalize-space()='Activities']").click();
    await page.waitForTimeout(3000);
    await expect(page.locator("(//tbody[@class='p-element p-datatable-tbody'])[1]/tr[2]")).toBeVisible();
    console.log("New Activity is showing up in Grid")

     //notes
    const textarea = page.locator("#_dm-textareaInput");
    await textarea.fill("Hello ! These note is created via Automation");
    await page.waitForTimeout(1000);
    await page.locator("//div[@class='row']//button[@class='btn btn-primary'][normalize-space()='Save']").click({force:true});
    await page.waitForTimeout(5000);
    console.log(await page.locator("//div[@class='view_mode ng-star-inserted']//div[@class='mt-1 icn_grp float-end d-flex justify-content-end']").isVisible());
    console.log("Notes is visible")
         
    //email 
  
      /*await page.waitForTimeout(3000);
      await page.locator("button[data-bs-target='#nav-email']").click({force:true});
        
      await page.waitForTimeout(2000);
      await page.selectOption("#fromEmail", 'customerengage@benefitalign.com');
      await page.waitForTimeout(3000);
        
      const emailField =await page.locator("input[placeholder='Add email address']")
      emailField.fill("leoagent@yopmail.com");

      await page.locator("#subject").fill("These is via Automation");

      const save = await page.locator("(//button[@type='submit'][normalize-space()='Save'])[1]");
      await page.waitForTimeout(3000);
      await save.scrollIntoViewIfNeeded();
      await save.click({force:true});
      console.log(await page.locator("div[title='These is via Automation']").isVisible());
      console.log("Email Collabraton is visible")*/

      //attachmnets

      await page.locator("//button[@role='tab']//ion-icon[@name='attach-outline']").click();
      await page.waitForTimeout(3000);
      await page.selectOption('#attachmentType','Other');

      const pth1 = path.join(__dirname, "../VendorDocument.txt");
      console.log(pth1);
      await page.waitForTimeout(3000);
         
      const [fileChooser] = await Promise.all([
      page.waitForEvent('filechooser'),
      page.locator("//button[@class='btn btn-outline-primary hstack btn-sm gap-2 _dm-dropzoneFileButton dz-clickable float-start mb-2 ng-star-inserted']").click({force:true})
      ]);
      await fileChooser.setFiles(pth1);
      await page.locator(3000);
      await page.locator("(//button[@class='btn btn-primary'])[6]").click({force:true});

      //div[@class='d-flex notess_sec border-bottom ng-star-inserted']
      console.log(await page.locator("(//div[@class='d-flex notess_sec border-bottom ng-star-inserted'])[2]").isVisible());
      console.log("Attachments are visible");
        
      //Task
      await page.waitForTimeout(3000);
      await page.locator("button[data-bs-target='#nav-task']").click({force:true});
      await page.waitForTimeout(3000);
      await page.selectOption("#activityType", 'Send Email');
      await page.waitForTimeout(3000);
      const save1 = await page.locator("(//button[@class='btn btn-primary'])[7]");
      await save1.scrollIntoViewIfNeeded();
      await save1.click({force:true});
      await page.waitForTimeout(5000);

      console.log(await page.locator("(//div[@class='flex-grow-1 notess_cont'])[3]").isVisible());
      console.log("Task Collabraton is visible")
            
      await page.waitForTimeout(3000);

    await page.locator("//button[normalize-space()='Activities']").click();
    await page.waitForTimeout(3000);
  
    await page.locator("(//span[@class='pli-pencil'])[1]").click();
    console.log("Clicked on Edit button");
    await page.waitForTimeout(2000);
    await page.selectOption("//select[@id='SRActivityStatus']",'Closed');
    await page.waitForTimeout(2000);
    await page.locator("(//i[@class='pli-calendar-4 fs-5'])[4]").click({force:true});
    await page.waitForTimeout(2000);
    const todayDate = await page.locator("#mddtp-date__selected");
    await todayDate.scrollIntoViewIfNeeded();
    await todayDate.click({force:true})
    await page.waitForTimeout(2000);
    // await page.locator("//button[@id='mddtp-date__ok']").click({force:true});
    await page.waitForTimeout(3000);
    await page.locator("//div[@class='modal-footer']//button[@type='submit'][normalize-space()='Save']").click();

    await page.waitForTimeout(3000);
    await expect(page.locator("//td[contains(.,'Closed')]")).toBeVisible();
    console.log("Activities status is changed to close");

    await page.locator("(//span[@class='pli-pencil'])[2]").click();
    console.log("Clicked on Edit button");
    await page.waitForTimeout(2000);
    await page.selectOption("//select[@id='SRActivityStatus']",'Closed');
    await page.waitForTimeout(2000);
    await page.locator("(//i[@class='pli-calendar-4 fs-5'])[4]").click({force:true});
    await page.waitForTimeout(2000);
    const todayDate1 = await page.locator("#mddtp-date__selected");
    await todayDate1.scrollIntoViewIfNeeded();
    await todayDate1.click({force:true})
     await page.locator("//button[@id='mddtp-date__ok']").click({force:true});
    await page.waitForTimeout(3000);
    await page.waitForTimeout(2000);
    await page.locator("(//button[@class='btn btn-primary'])[13]").click();

    await page.waitForTimeout(3000);
    
    await expect(page.locator("(//td[contains(.,'Closed')])[2]")).toBeVisible();
    console.log("Activities status is changed to close");


    await page.locator("//button[@role='tab'][normalize-space()='Basic Information']").click();
    await page.waitForTimeout(2000);
    await page.locator("//button[normalize-space()='Edit']").click();
    await page.waitForTimeout(2000);

    await page.selectOption("//select[@id='SRStatus']",'Closed');
    await page.waitForTimeout(1000);
if (
      curentUrl.includes("https://ec-uat.brokerengage.net/") ||
      curentUrl.includes("https://ec-demo.brokerengage.net/")
      )   
    {     
    await page.selectOption("//select[@id='SRProduct']",'EE');
    await page.waitForTimeout(2000);
    await page.selectOption("//select[@id='SRActionedBy']",'QA');
    await page.waitForTimeout(1000);
    }
    else{
      console.log("prod env not req");
    }
    await page.locator("(//button[@type='submit'][normalize-space()='Save'])[1]").click({force:true});
    await page.waitForTimeout(4000);

    await expect(page.locator("(//span[contains(.,'Closed')])[2]")).toBeVisible();
    console.log("Closed Status is been Visible in UI");

    await page.goBack();
    await page.waitForTimeout(3000);


    await page.locator("//span[@class='icon-window_collapse_left_icon text-primary']").click();
    await page.waitForTimeout(1000);
    await page.locator("//input[@value='Created Today']").click({force:true});
    await page.waitForTimeout(1000);
    await page.locator("//button[normalize-space()='Status']").click({force:true});
    await page.waitForTimeout(2000);

    await page.locator("//input[@value='Closed']").click({force:true});
    await page.waitForTimeout(3000);

    
    await expect(page.locator("(//td[contains(.,'"+fullname+"')])[1]")).toBeVisible();
    console.log("Service Request is visible after aplying filter")


    await page.waitForTimeout(4000);
    await page.locator("//button[@aria-label='Show Advanced Search']").click({force:true});

    await page.waitForTimeout(1000);
    await page.locator("#CreatedStartDate").click({force:true});
    await page.waitForTimeout(1000);
    await page.locator("(//div[@class='input-group ng-star-inserted'])[1]/button").click({force:true});
    await page.waitForTimeout(1000);
    // await page.locator("//button[@id='mddtp-date__ok']").click();


    await page.selectOption("//select[@id='SRStatus']",'Closed');
    await page.waitForTimeout(2000);
    await page.locator("//button[normalize-space()='Search']").click();

    await expect(page.locator("(//td[contains(.,'"+fullname+"')])[1]")).toBeVisible();
    console.log("Service Request is visible after apllying Advance Search");

    await page.waitForTimeout(2000);
    await page.locator("//a[normalize-space()='Home']").click({force:true});
    await page.waitForTimeout(2000);
    await page.reload();
    await page.waitForTimeout(4000);
    await page.locator("(//a[@id='mainMenu'])[7]").click();
    await page.waitForTimeout(2000);
    await page.locator("//a[normalize-space()='Service Request Report']").click({force:true});

    await page.waitForTimeout(2000);
    await page.locator("#MD_DatePickerFrom").click();
    await page.waitForTimeout(2000);
    await page.locator("(//div[@class='mddtp-picker__tr'])[2]/span[@id='mddtp-date__selected']").click({force:true});
    await page.waitForTimeout(2000);
    const TodayDate = await page.locator("//input[@id='datepickerFrom']").inputValue();
    console.log(TodayDate);
    await page.locator("(//button[normalize-space()='Apply'])[1]").click()
    await page.waitForTimeout(4000);

    await page.waitForTimeout(3000);
    const SRStatus = await page.locator("//td[contains(.,'"+number+"')]/ancestor::tr/td[2]").textContent();
    console.log(SRStatus)
    await expect(SRStatus).toContain("Closed");
    console.log("SR Status has been validated:- " + SRStatus);

    const CustomerNameValid = await page.locator("//td[contains(.,'"+number+"')]/ancestor::tr/td[3]").textContent();
    console.log(CustomerNameValid)
    await expect(CustomerNameValid).toContain(fullname);
    console.log("SR Customer Name has been validated:- " + CustomerNameValid);

    const Number = await page.locator("//td[contains(.,'"+number+"')]/ancestor::tr/td[4]").textContent();
    console.log(Number);
    const digits = Number.replace(/\D/g, "");
    console.log(digits);
    await expect(digits).toContain(phoneNumber);
    console.log("SR Customer Phone Number has been validated:- " + digits);

    const ReqType = await page.locator("//td[contains(.,'"+number+"')]/ancestor::tr/td[5]").textContent();
    console.log(ReqType);
    await expect(ReqType).toContain(SRValue);
    console.log("SR Type Number has been validated");

    const SubReqType = await page.locator("//td[contains(.,'"+number+"')]/ancestor::tr/td[6]").textContent();
    console.log(SubReqType);
    await expect(SubReqType).toContain(SubTypeValue);
    console.log("SR Type Number has been validated:- " + SubReqType);

    const CreatedBy = await page.locator("//td[contains(.,'"+number+"')]/ancestor::tr/td[7]").textContent();
    console.log(CreatedBy);
    await expect(CreatedBy).toContain(firstcleanusername);
    console.log("Created By  has been validated");
  

});


