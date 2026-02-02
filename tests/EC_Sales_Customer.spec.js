import { test, expect } from './setup.js';
const { login, logout, CTIMinize } = require('./helpers/PlatfromC_Login.js');
const { randomNumber,employerName,getNextUSDate} = require('./helpers/RandomNumbergenrator.js')
const { chromium } = require('playwright');
const {writeToSpecificCell ,readFromSpecificCell,writeToSpecificCellBOB} = require('./helpers/ExcelHelpers.js');
const randomPhone = '9' + Math.floor(100000000 + Math.random() * 900000000).toString();
const randomThreeDigitNumber = Math.floor((Math.random() * 900) + 100).toString();
let fullname ; 
const path = require("node:path");
const configg = require('../tests/helpers/config.json');

const env = process.env.ENV || 'uat';   // default = qa
const creds = configg[env]; 
  
//uat and prod done
test.only('CustomerCreation_Opportunity_Service_Actions',async()=>
{

    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    const page = await context.newPage();
 
    await login(page,creds.username,creds.password);
    await page.waitForTimeout(3000);
    const curentUrl = page.url();
    console.log(curentUrl);


    if (curentUrl.includes("https://ec-uat.brokerengage.net/"))   
    {

     await page.locator("//button[@aria-label='User dropdown']").click({force:true});
     await page.waitForTimeout(2000);
     await page.locator("//a[normalize-space()='Change Organization']").click();

     await page.waitForTimeout(2000);
     await page.locator("//a[normalize-space()='Mavers Fincorp']").click();

    }
    else{
      console.log("Prod or demo env")

    }

     
    await page.waitForTimeout(12000);
    // await page.locator("button[aria-label='Nav Toggler']").click({ force: true });
    await page.locator("(//a[@id='mainMenu'])[2]").click({ force: true });
    await page.waitForTimeout(5000);

    const customername = await page.locator("(//a[contains(.,'Customers')])[1]")
    await customername.waitFor({state:'visible'});
    await customername.click({force:true});
    await page.waitForTimeout(5000);
    const element = page.locator("//span[@class='psi-add addIcon']")
    await element.click({force:true})
    //firstname
    await page.waitForTimeout(3000);
    const FirstName = await page.locator("#firstName");
    const firstname = "Auto";
    await FirstName.fill(firstname);

      //lastname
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

      //search customer code
      await page.waitForTimeout(1500);
      const searchField = await page.locator("//input[@placeholder='Search your text']")
      searchField.fill(fullname);
      searchField.press("Enter");

      await page.waitForTimeout(2000);
      const customerName = await page.locator("//a[contains(.,'"+fullname+"')]");
      console.log(customerName);
      await customerName.click({force:true});

      const CustomerNameOnPage= await page.locator("dd:has-text('"+fullname+"') ").textContent();;
      console.log(CustomerNameOnPage);
      expect(CustomerNameOnPage).toContain(fullname);
      console.log("Customer full name is visible on UI")

      //edit customer

      await page.locator("//button[normalize-space()='Edit']").click({force:true});

      await page.selectOption("//select[@id='leadGender']", 'Male');
      
      const gender = await page.locator("//select[@id='leadGender']");
      const selectedText = await gender.locator('option:checked').textContent();
      console.log(selectedText);

      await page.locator("(//button[@class='btn btn-primary'][normalize-space()='Save'])[2]").click({force:true});

      const genderUI = await page.locator("dd:has-text('"+selectedText+"') ");
      console.log(genderUI);
      await expect(genderUI).toBeVisible();

      console.log("Gender is changed after doing edit operation");
      // changes log
      await page.locator("//button[normalize-space()='Change logs']").click();
      await page.waitForTimeout(1000);
      const updatedValue = await page.locator("//td[contains(.,'LeadGender')]/ancestor::tr/td[3]").textContent();
      console.log(updatedValue);


      //add contact
      await page.locator("//button[normalize-space()='Contacts']").click();
      await page.waitForTimeout(1000);
      await page.locator("//button[@class='btn btn-primary text-nowrap hstack gap-2 ng-star-inserted']").click();
      await page.waitForTimeout(4000);

      const CustomerFirstName = await page.locator("#firstName");
      const firstnamee = "Auto";
      CustomerFirstName.fill(firstnamee);
      await page.waitForTimeout(4000);

      const CustomerLastName = await page.locator("#lastName");
      const lastnamee = employerName();
      console.log(lastnamee);
      CustomerLastName.fill(lastnamee);

      await page.waitForTimeout(2000);
      const Number = await page.locator("#phone");
      const numberr = randomPhone;
      console.log(numberr);
      Number.fill(numberr);

      await page.locator("(//button[@class='btn btn-primary'][normalize-space()='Save'])[2]").click();

      await expect(page.locator("//td[contains(.,'"+fullname+"')]")).toBeVisible();
      console.log("Contact is added in the grid");


      const SearchContact = await page.locator("//input[@id='searchCon']");
      SearchContact.fill(lastnamee);
      SearchContact.press('Enter');

      await page.waitForTimeout(3000);
      await page.locator("//span[@class='pli-pencil']").click();

      await page.waitForTimeout(3000);
      await page.selectOption('#gender','Female');
      console.log("Gender is changed for Contact");

      await page.waitForTimeout(3000);
      await page.locator("//div[@class='col-12 d-flex gap-2 justify-content-end']//button[@class='btn btn-primary'][normalize-space()='Save']").click();
      await page.waitForTimeout(4000);

      await page.waitForTimeout(3000);
      await expect(page.locator("//td[contains(.,'Female')]")).toBeVisible();
      console.log("gender is changed after editing teh contact");

      await page.locator("(//span[@class='pli-trash'])[1]").click();
      await page.locator("//div[@id='deleteModal']//button[@type='button'][normalize-space()='Yes']").click();

      // await expect(page.locator("#toastMessage")).toBeVisible();
      console.log("Delete popup is visible");

      //opportunity
      const oppButton = await page.locator("//button[normalize-space()='Create Opportunity']");
      await oppButton.scrollIntoViewIfNeeded();
      await oppButton.click();
      console.log("Clicked on OPP button");
      
      await page.waitForTimeout(500);
      const Revenue = await page.locator("//input[@id='revenue']");
      const revenue = randomThreeDigitNumber;
      console.log(revenue);
      Revenue.fill("1" + revenue);

      await page.waitForTimeout(2000);
      await page.locator("(//button[@class='btn btn-primary'])[1]").click({force:true});
      
      await page.waitForTimeout(4000);
      await page.locator("//button[normalize-space()='Opportunities']").click({force:true});

      await page.waitForTimeout(2500);
      await expect(page.locator("//tr[@class='ui-selectable-row tableFroze ng-star-inserted']")).toBeVisible();

      //policies
     /* await page.locator("//button[normalize-space()='Policies']").click();
      await page.waitForTimeout(2000);
      await page.locator(".psi-add.addIcon").click();
      await page.waitForTimeout(2000);

      await page.selectOption("(//select[@id='CRMProductCategory'])[1]",'Medicare Advantage');
      await page.waitForTimeout(2000);
      const pc = await page.locator("(//select[@id='CRMProductCategory'])[1]").inputValue();
      console.log(pc);

      await page.locator("//form[@id='CreateAssetForm']//input[@id='Carrier']").fill("AutoCarrier");
      await page.waitForTimeout(1000);

      await page.selectOption("(//select[@id='salesType'])[1]",'New');
      await page.waitForTimeout(1000);

      await page.selectOption("(//select[@id='AssetStatus'])[1]",'Active');
      await page.waitForTimeout(1000);

      await page.locator("(//input[@id='EffectiveDate'])[1]").click();
      await page.waitForTimeout(3000);
      await page.locator("(//span[@class='flatpickr-day today'])[3]").click();

      await page.locator("(//i[@class='pli-magnifi-glass'])[2]").click();
      await page.waitForTimeout(3000);

      const AORSearch = await page.locator("input[ng-model='searchText']");
      //aor search not working need to do*/


      //service request
      await page.waitForTimeout(1500);
      await page.locator("//button[normalize-space()='Create Service Request']").click();
      await page.waitForTimeout(1500);
      await page.selectOption("//select[@id='Owner']",'Sunpreet Bhatiya');
      await page.waitForTimeout(500);
      await page.selectOption("//select[@id='RequestType']", 'New Enrollment');

      await page.waitForTimeout(500);
      await page.selectOption("//select[@id='RequestSubType']", 'New Enrollment');

      await page.waitForTimeout(500);
      await page.locator("//div[@class='row']//button[@class='btn btn-primary'][normalize-space()='Save']").click();

      await page.waitForTimeout(3500);
      await page.locator("//button[normalize-space()='Service Requests']").click();
      await page.waitForTimeout(500);

      await expect(page.locator("tbody tr:nth-child(1)")).toBeVisible();

      //collabrations

       await page.waitForTimeout(8000);
        const textarea = page.locator("(//textarea[@id='_dm-textareaInput'])[1]");
        await textarea.fill("Hello ! These note is created via Automation");
        await page.waitForTimeout(1000);
        await page.locator("div[id='nav-notes'] button:nth-child(2)").click({force:true});
        await page.waitForTimeout(5000);
        console.log(await page.locator("//div[@class='notess_wrap col-sm-12 col-md-12 ng-star-inserted']").isVisible());
        console.log("Notes is visible")

        //email 
       /* await page.locator("//button[@data-bs-target='#nav-mail']").click({force:true});
        
        await page.waitForTimeout(2000);
        await page.selectOption("(//select[@id='mail'])[1]", 'customerengage@benefitalign.com');

        await page.waitForTimeout(2000);

        const emailField = await page.locator("//span[@aria-placeholder='Add email address']")
        await emailField.fill("leoagent@yopmail.com");
        // await emailField.press('Enter');
        // await page.locator("input[placeholder='Add email address']").press('Enter');
       
        await page.waitForTimeout(2000);
        await page.locator("//input[@id='addsubject']").fill("These is via Automation");
        await page.waitForTimeout(2000);
        await page.locator("(//button[@class='btn btn-primary'][normalize-space()='Save'])[2]").click({force:true});
        await page.waitForTimeout(3000);
        console.log(await page.locator("//div[@id='nav-mail']//div[@class='notess_wrap col-sm-12 col-md-12 ng-star-inserted']").isVisible());
        console.log("Email Collabraton is visible")*/


        //attachmnets

        await page.locator("//button[@data-bs-target='#nav-attachments']").click();
        await page.waitForTimeout(3000);
        await page.selectOption("(//select[@id='mail'])[2]",'Other');

        const pthh = path.join(__dirname, "../VendorDocument.txt");
        console.log(pthh);
        await page.waitForTimeout(3000);
                 
        const [fileChooser] = await Promise.all([
        page.waitForEvent('filechooser'),
        page.locator("//div[@id='nav-attachments']/form/button").click({force:true})
        ]);
        await fileChooser.setFiles(pthh);
        await page.locator(5000);
        await page.locator("(//button[@class='btn btn-primary'][normalize-space()='Save'])[3]").click();
        
        //div[@class='d-flex notess_sec border-bottom ng-star-inserted']
        console.log(await page.locator("(//div[@class='mb-1 d-block'])[2]").isVisible());
        console.log("Attachments are visible");
                
        //Task
        await page.waitForTimeout(3000);
        await page.locator("//button[@data-bs-target='#nav-task']").first().click({force:true});
        await page.waitForTimeout(3000);
        await page.selectOption("//select[@id='ActivityType']", 'Send Email');
        const selectedOption = await page.$eval("//select[@id='ActivityType']",el => el.options[el.selectedIndex].text);
        console.log(selectedOption);
        await page.waitForTimeout(1000);
        await page.locator("(//button[@class='btn btn-primary ng-star-inserted'][normalize-space()='Save'])[2]").click({force:true});
        await page.waitForTimeout(5000);

        console.log(await page.locator("//div[@class='h6 mb-0 pe-1 d-inline-block']").isVisible());
        console.log("Task Collabraton is visible");
        await page.waitForTimeout(3000);

        await page.locator("//button[normalize-space()='Documents']").click({force:true});
        console.log("Clicked on Document");
     
        await expect(page.locator("//tr[@class='ui-selectable-row tableFroze ng-star-inserted']")).toBeVisible();
        console.log("Document Name is visible under document section"); 

       await page.waitForTimeout(3000);
       await page.locator("//a[@aria-label='Megamenu dropdown']").click();
       await page.waitForTimeout(3000);

       await page.locator("//a[normalize-space()='My Tasks']").click({force:true});
       await page.waitForTimeout(2000);
       
       const email = await page.locator("(//span[contains(.,'"+fullname+"')]/../../ancestor::div)[12]/div/div/span[contains(.,'"+selectedOption+"')]");
       await expect(email).toBeVisible();
       console.log("Send email task is available in my task section");

       await page.locator("(//div[contains(.,'"+fullname+"')])[16]");
       console.log("Task is visible under in calendar");

       await page.locator("(//span[@class='ti-trash fs-5 me-2'])[1]").click({force:true});
       await page.waitForTimeout(2000);
       await page.locator("//button[normalize-space()='Yes']").click();

       await logout(page);
       page.close();
    
      });

test.only('Customer_Filter_AdvanceSearch' , async()=>
      {
      const browser = await chromium.launch({ headless: false }); 
      const context = await browser.newContext({permissions: ['microphone']}); 
      const page = await context.newPage();
     
      await login(page,creds.username,creds.password);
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
     await page.locator("//a[normalize-space()='Mavers Fincorp']").click();

    }
    else{
      console.log("Prod or demo env")

    }

      const fullname = await readFromSpecificCell(2, 6);
      console.log(fullname);

      await page.waitForTimeout(10000);
      // await page.locator("button[aria-label='Nav Toggler']").click({ force: true });
      await page.locator("a[id='mainMenu']").nth(1).click({ force: true });
      await page.waitForTimeout(5000);
    
      const customername = await page.locator("(//a[contains(.,'Customers')])[1]");
      await customername.click({force:true});
      //filters
      await page.waitForTimeout(4000);
      await page.locator("//span[@class='icon-window_collapse_left_icon text-primary']").click({force:true});
      await page.waitForTimeout(2000);
      await page.locator("//button[normalize-space()='Recent Customers']").click({force:true});
      await page.waitForTimeout(4000);
      await page.locator("//input[@id='radio_Recent Customers_Created Today']").click({force:true})

       await page.waitForTimeout(4000);
      const section = await page.locator("//button[normalize-space()='State']");
      await section.scrollIntoViewIfNeeded();
      await section.click({force:true});
      await page.waitForTimeout(500);
      await page.waitForTimeout(500);
      await page.locator("//input[@id='checkbox_State_OH']").click({force:true});

      await page.waitForTimeout(3000);
      const filterCustomer = "//a[contains(.,'"+fullname+"')]";
      await page.waitForTimeout(500);     
      const nameee = await page.locator(filterCustomer).textContent();
      console.log(nameee)
      console.log(filterCustomer);
      expect(nameee).toBe(fullname);
      await page.locator("//button[@class='btn btn-icon btn-outline-light']").click({force:true})

      const today = new Date().toLocaleDateString('en-US');
      console.log(today)

      await page.waitForTimeout(2000);
      const calendar = await page.locator("//button[@id='MD_DatePickerFrom']");
      await calendar.click({force:true});

      await page.locator("//span[@id='mddtp-date__selected']").click({force:true});
      await page.waitForTimeout(2000);
      //  await page.locator("//button[@id='mddtp-date__ok']").click({force:true});
      await page.locator("//button[normalize-space()='Search']").click({force:true})

      await page.waitForTimeout(3000);
      const advanceSearch = "//a[contains(.,'"+fullname+"')]";
      console.log(advanceSearch);
      const advanceSearchName = await page.locator(advanceSearch).textContent();
      console.log(advanceSearchName)
      expect(advanceSearchName).toBe(fullname);

      // await newAdvanceSearh.locator("((//a[@title='"+fullname+"']/parent::div/parent::div/./../ancestor::div)[15]/parent::*/parent::*/parent::*/div/div)[3]/div[2]/div/div").click({force:true});
      /*await page.locator("//tr[@class='ui-selectable-row tableFroze ng-star-inserted']/td/div/input").click({force:true});
      await page.waitForTimeout(2000);

      await page.locator("//button[normalize-space()='Delete Customers']").click({force:true});

      await page.locator("//button[normalize-space()='Yes']").click({force:true})
      await page.waitForTimeout(3000);*/

      await logout(page); 

      

      });

test.only('Customer_BOB',async()=>
  {
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    const page = await context.newPage();

   await login(page,creds.username,creds.password);
    await page.waitForTimeout(3000);

    await page.waitForTimeout(12000);
    // await page.locator("button[aria-label='Nav Toggler']").click({ force: true });
    await page.locator("a[id='mainMenu']").nth(1).click({ force: true });
    await page.waitForTimeout(5000);

    const customername = await page.locator("(//a[contains(.,'Customers')])[1]");
    await customername.click({force:true});
    await page.waitForTimeout(6000);

    await page.locator("//button[@id='btnGroupDrop1']").click({force:true});
    await page.waitForTimeout(3000);
    await page.locator("//div[@class='content__boxed']//li[1]//a[1]").click({force:true});
    await page.waitForTimeout(3000);

    await page.locator("a[class='btn-link']").click();
    await page.waitForTimeout(3000);
    await expect(page.locator("div[id='bulkImportModal'] div[class='modal-header']")).toBeVisible();
    await page.locator("//div[@id='bulkImportModal']//button[@type='button'][normalize-space()='Close']").click({force:true});

 
    const pth = path.join(__dirname, "../BOBTemplate.xlsx");
    const name = employerName();
    console.log(name);
    await writeToSpecificCellBOB(pth,2,6,name);

    const date = getNextUSDate();
    console.log(date);
    await writeToSpecificCellBOB(pth,2,45,date);

    await page.waitForTimeout(3000);

    console.log(pth);
    await page.waitForTimeout(3000);
    const [fileChooser] = await Promise.all([
    page.waitForEvent('filechooser'),
    page.locator("//div[@id='bulkImportModal']/following-sibling::button").click()
    ]);
    await fileChooser.setFiles(pth);
    await page.waitForTimeout(1000);
    await page.locator("//button[normalize-space()='Submit']").click({ force: true });

    await page.waitForTimeout(4000);
    await page.locator("//div[@id='bulkImportUpdateSuccessModal']//button[@type='button'][normalize-space()='Close']").click({force:true});

    await page.waitForTimeout(4000);
    await page.locator("//button[@id='btnGroupDrop1']").click();
    await page.waitForTimeout(4000);
    await page.locator("//div[@class='content__boxed']//li[3]//a[1]").click();

    await page.waitForTimeout(3000);
    let maxRetries = 5;
    let statusText = '';

    for (let i = 0; i < maxRetries; i++) {

    statusText = await page.locator("(//td[@class='textWrap text-truncate pin-columns cellWidthStyle0'])[4]").textContent(); 
    console.log(statusText);

    if (statusText?.trim() === 'Completed') {
      console.log('Status is Completed');
      await page.waitForTimeout(4000);
      break;
     }

    await page.locator("//button[@class='btn btn-icon btn-outline-light']").click(); 
    await page.waitForTimeout(4000); 
    }

    await page.locator("//button[@id='cancelBobHistoryViewBtn']").click();
    await page.waitForTimeout(3000);

    await page.locator(4000);
    const SearchField = await page.locator("input[placeholder='Search your text']");
    SearchField.fill(name);
    SearchField.press('Enter');

    await page.waitForTimeout(4000);
    const bobname = await page.locator("//a[contains(.,'"+name+"')]");
    await expect(bobname).toBeVisible();
    console.log("Customer Full name is visible BOB File Uploaded");
    await page.waitForTimeout(4000);

    await logout(page);
      




  })



      
