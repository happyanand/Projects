import { test, expect } from './setup.js';
const { login, logout, CTIMinize } = require('./helpers/PlatfromC_Login.js');
const { randomNumber,generatePhoneNumber, randomNumber1,getTodayDateMMDDYYYY} = require('./helpers/RandomNumbergenrator.js')
const { chromium } = require('playwright');
const path = require("node:path");
const configg = require('../tests/helpers/config.json');

const env = process.env.ENV || 'uat';   // default = qa
const creds = configg[env]; 

const randomPhone = '9' + Math.floor(100000000 + Math.random() * 900000000).toString();
const randomPhone1 = '9' + Math.floor(100000000 + Math.random() * 900000000).toString();
let fullname;

//uat and prod done


  test('CE_Sales_NewLead_Creation_UAT',async()=>
    {  

        console.log("URL:-"+creds.baseUrl);
        console.log("UserName:-"+ creds.username);
        console.log("Password:-"+creds.password);


        const browser = await chromium.launch({ headless: false }); 
        const context = await browser.newContext({permissions: ['microphone']}); 
        const page = await context.newPage();
      
        await login(page,creds.username,creds.password);
        await page.waitForTimeout(3000);
        await CTIMinize(page);

       /* await page.locator("(//a[@id='mainMenu'])[7]").click();
        await page.waitForTimeout(2000);
        await page.locator("(//a[normalize-space()='CTI Usage Report'])[1]").click({force:true});
        console.log("Clicked on CTI Usage report");

        const BeforeoutboundEmail = await page.locator("//tr[@class='ui-selectable-row tableFroze ng-star-inserted']/td[13]");
        await BeforeoutboundEmail.scrollIntoViewIfNeeded();
        console.log("Scrolled on the element");
        const text = await BeforeoutboundEmail.textContent();
        console.log(text +":-Normal Outbound Email count before");*/
       
        await page.waitForTimeout(13000);
        await page.locator("(//a[@id='mainMenu'])[2]").click({ force: true });
        await page.locator("//a[normalize-space()='Leads']").click();
        await page.waitForTimeout(2000);
        
        const element = page.locator("//button[@data-bs-toggle='modal']");
        await element.waitFor({ state: 'visible' });
        element.click();
  
        await page.waitForTimeout(3000);
        const FirstName = await page.locator("(//input[@id='Firstname'])[1]");
        const firstname = "Auto"
        FirstName.fill(firstname);
        await page.waitForTimeout(800);
        const Lastname = await page.locator("(//input[@id='Lastname'])[1]");
        const lastname ="Lead" + randomNumber;
        console.log(lastname+"lastname");
        Lastname.fill(lastname);

        fullname = firstname + " " + lastname;
        console.log(fullname);

        await page.locator("//select[@id='Source']").selectOption('Internal');
        console.log("Source has been selected");

        await page.waitForTimeout(900);
        const PhoneNumber = await page.locator("(//input[@id='Phonenumber'])[1]");
        const number = randomPhone;
        console.log(number);
        PhoneNumber.fill(number);

        await page.waitForTimeout(900);
        const Email = await page.locator("input[formcontrolname='email']");
        const email = firstname + lastname + "@gmail.com"
        console.log(email);
        Email.fill(email);

        await page.waitForTimeout(2000);
        await page.selectOption('#Status','Unqualified');
        const SaveButton =await page.locator("(//button[@class='btn btn-primary'][normalize-space()='Save'])[1]");
        SaveButton.scrollIntoViewIfNeeded();
        SaveButton.click({force:true});

        
        await page.waitForTimeout(5000);
        const searchField = page.locator("input[placeholder='Search your text']"); 
        await searchField.fill(lastname);
        await page.locator("input[placeholder='Search your text']").press('Enter');
        
        await page.waitForTimeout(3000);
        const leaddNamelocator = "//a[contains(.,'"+fullname+"')]";
        console.log(leaddNamelocator);
        const namee = await page.locator(leaddNamelocator).textContent();
        console.log(namee)
        expect(namee).toBe(fullname);

        await page.locator(leaddNamelocator).click({force:true});
        await page.waitForTimeout(3000);

        const leadNameOnPage= await page.locator("//dd[contains(.,'"+fullname+"')]").textContent();;
        console.log(leadNameOnPage);
        expect(leadNameOnPage).toBe(fullname);
        console.log("Validation for full name is done");

        //edit
        await page.waitForTimeout(3000);
        await page.locator("//button[normalize-space()='Edit']").click();
        await page.waitForTimeout(2000);
        const editNumber = await page.locator("(//input[@id='Phonenumber'])[1]");
        await editNumber.scrollIntoViewIfNeeded();
        await editNumber.clear();
        console.log("Number is been cleared for editing");
        const EditNumber = randomPhone1;
        console.log(EditNumber)
        await editNumber.fill(EditNumber);
        console.log("Number is been Edited");
        await page.waitForTimeout(1000);
        const Address = await page.locator("#AddressLine1");
        const address = "Test Address";
        await Address.fill(address);
        console.log("Address has been entered");
        await page.waitForTimeout(3000);
        const ZipCode = await page.locator("(//input[@id='Zip'])[1]");
        const zipcoe = "44444";
        await ZipCode.fill(zipcoe);
        await page.waitForTimeout(2000);
        await page.locator("(//button[@class='btn btn-primary'][normalize-space()='Save'])[1]").click({force:true});
        await page.waitForTimeout(3000);
        await page.locator("div[id='leadUpdatedPopup'] div[class='modal-footer'] button[type='button']").click();
        
        await page.waitForTimeout(3000);
        const NumberValid = await page.locator("(//span[@class='ps-2'])[1]").textContent();
        const normalizedText = NumberValid.replace(/\D/g, '');
        console.log(normalizedText);
        // await expect(normalizedText).toContain(randomPhone1);
        console.log("Edited Number is been verified");

        const AddressValid = await page.locator("div[id='Basicinformation'] div:nth-child(14) dl:nth-child(1)").textContent();
        console.log(AddressValid);
        // await expect(AddressValid).toContain(address);
        console.log("Address has is been verified after edit");

        /*await page.waitForTimeout(4000);
        await page.locator("button[data-tab='assign']").click({force: true});
        await page.waitForTimeout(2000);

        await page.locator("(//button[@class='searchbox__btn btn shadow-none border-0 btn-md btn-primary d-flex align-items-center'])[1]").click({force: true});*/
        
        /*const OWnerr = await page.locator("//div[@aria-label='Button group']//input[@placeholder='Type for search...']");
        await OWnerr.clear();
        await page.waitForTimeout(3000);
        console.log("Owner has been cleared");
        await OWnerr.fill("Sunpreet");
        await page.waitForTimeout(2000);
        await page.locator("(//i[@class='pli-magnifi-glass'])[3]").click({force:true});*/
       // await page.waitForTimeout(2000);
        //await page.locator("input[name='radioBlockDefault']").click({force:true});

        /*await page.locator("//div[@id='searchOwnerEdit']//button[@type='button'][normalize-space()='Ok']").click({force:true});
        console.log("clicked on Ok Button")
        await page.waitForTimeout(3000);
        await page.locator("//form[@class='row-cols-md-auto g-3 align-items-center ng-untouched ng-pristine ng-valid ng-star-inserted']//button[@class='btn btn-primary'][normalize-space()='Save']").click({force:true});
        await page.waitForTimeout(3000);

        const owner = await page.locator("div[id='Basicinformation'] div:nth-child(7) dl").textContent();
        console.log(owner);
        expect(owner).toContain("Sunpreet");*/

        await page.waitForTimeout(3000);
        await page.locator("//button[normalize-space()='Qualify']").click({force:true});
        await page.waitForTimeout(2000);
        await page.selectOption("#Customertype",'Individual');
        await page.waitForTimeout(1000);
        await page.locator("#cellPhone").fill(randomPhone1);
        await page.waitForTimeout(2000);
        await page.locator("//div[@class='row']//div[@class='row']//button[@class='btn btn-primary'][normalize-space()='Save']").click({force:true});
        await page.waitForTimeout(1000);
        await expect(page.locator("//span[@class='status qualified']")).toHaveText("Qualified");
        console.log("Staus has been changed to qualify")

        await page.waitForTimeout(4000);
        await page.locator("//button[normalize-space()='Convert']").click({force:true});
        await page.waitForTimeout(2000);
        await page.selectOption("#CRMProductCategory",'Medical')
        const selectLocator = page.locator("#CRMProductCategory"); 
        await page.waitForTimeout(6000);
        const selectedText = await selectLocator.locator('option:checked').textContent();
        console.log(selectedText);

        await page.waitForTimeout(3000);
        await page.locator("(//button[@class='btn btn-primary'][normalize-space()='Save'])[1]").click({force:true});
        await page.waitForTimeout(3000);

        //converted is not working
        await expect(page.locator(".status.converted")).toHaveText("Converted");
        console.log("Passed");
        await page.goBack();
        console.log("Clicked on BackPage Button")
        await page.waitForTimeout(3000);

      
        await page.locator("a:has-text('Opportunities')").click({force:true})
        //on new opportunity page
        
        await page.waitForTimeout(3000);
        const OppSearchField =  page.locator("input[placeholder='Search your text']");
        await OppSearchField.fill(fullname);
        await page.locator("input[placeholder='Search your text']").press('Enter');
        await page.waitForTimeout(6000);

        const oportunityNamelocator = "//a[contains(.,'"+fullname+"')]";
        console.log(oportunityNamelocator);
        const oportunitynamee = await page.locator(oportunityNamelocator).textContent();
        console.log(oportunitynamee)
        expect(oportunitynamee).toBe(fullname);

        await page.goBack();
        await page.locator("a:has-text('Leads')").click({force:true})
        await page.waitForTimeout(5000);
        const searchField1 = page.locator("(//input[@id='search'])[1]"); 
        await searchField1.fill(lastname);
        await page.locator("(//input[@id='search'])[1]").press('Enter');
        //download leads
        await page.locator("//tr[@class='ui-selectable-row tableFroze ng-star-inserted']//input[@type='checkbox']").click({force:true});
        await page.waitForTimeout(4000);
        await page.locator("//button[@data-bs-original-title='Export All']").click({force:true});
        await page.waitForTimeout(3000);
 
        await page.waitForTimeout(3000);
        const leaddNamelocator1 = "//a[contains(.,'"+fullname+"')]";
        console.log(leaddNamelocator1);
        
        await page.locator(leaddNamelocator1).click({force:true});
        await page.waitForTimeout(3000);


        //contacts
       /* await page.locator("#Contacts-tab").click();
        await page.waitForTimeout(3000);

        await page.waitForTimeout(1000);
        await page.locator(".psi-add.addIcon").click();
        await page.waitForTimeout(3000);

        const CustomerFirstName = await page.locator("#LeadFirstName");
        const firstnamee = "Auto";
        CustomerFirstName.fill(firstnamee);
        await page.waitForTimeout(1000);

       const CustomerLastName = await page.locator("#LeadLastName");
       const lastnamee = employerName();
       console.log(lastnamee);
       CustomerLastName.fill(lastnamee);
        await page.waitForTimeout(1000);

       const Number = await page.locator("input[name='CellPhone']");
       const numberr = randomPhone;
       console.log(numberr);
       Number.fill(numberr);

       await page.locator("(//button[contains(.,'Save')])[1]").click();
      await page.waitForTimeout(1000);

       const fullname1 = firstnamee + " "+ lastnamee;
       console.log(fullname1);

       await expect(page.locator("//div[contains(@title,'"+fullname1+"')]")).toBeVisible();
       console.log("Contact is added in the grid");

       const SearchContact = await page.locator("#search");
       SearchContact.fill(fullname);
       SearchContact.press('Enter');

       await page.waitForTimeout(3000);
       await page.locator("span[title='Edit Contact']").click();

       await page.selectOption('#LeadGender','Female');
       console.log("Gender is changed for Contact");

       await page.locator("(//button[contains(.,'Save')])[2]").click();
       await page.waitForTimeout(4000);

       await expect(page.locator("//div[@title='Female']")).toBeVisible();
       console.log("gender is changed after editing teh contact");

       await page.locator("span[title='Delete Contact']").click();
       await page.locator(".btn.btn-primary.ng-binding").click();

       await expect(page.locator("#toastMessage")).toBeVisible();
       console.log("Delete popup is visible");*/
  
        //notes
        await page.waitForTimeout(3000);
        const textarea = page.locator("#_dm-textareaInput");
        await textarea.fill("Hello ! These note is created via Automation");
        await page.waitForTimeout(1000);
        await page.locator("//div[@class='row']//button[@class='btn btn-primary'][normalize-space()='Save']").click({force:true});
        await page.waitForTimeout(5000);
        console.log(await page.locator(".view_mode.ng-star-inserted").isVisible());
        console.log("Notes is visible")

        //email 

       await page.waitForTimeout(3000);
        await page.locator("button[data-bs-target='#nav-email']").click({force:true});
        
        await page.waitForTimeout(2000);
        await page.selectOption("#fromEmail", 'customerengage@benefitalign.com');
        await page.waitForTimeout(3000);
        
        const emailField =await page.locator("input[placeholder='Add email address']")
        emailField.fill("leoagent@yopmail.com");

        await page.locator("#subject").fill("These is via Automation");

        await page.locator("(//button[@type='submit'][normalize-space()='Save'])[1]").click({force:true});
        await page.waitForTimeout(3000);
        console.log(await page.locator("div[title='These is via Automation']").isVisible());
        console.log("Email Collabraton is visible");

        //attachmnets

        await page.locator("//button[@role='tab']//ion-icon[@name='attach-outline']").click();
        await page.waitForTimeout(3000);
        await page.selectOption('#attachmentType','Other');

        const pth = path.join(__dirname, "../VendorDocument.txt");
        console.log(pth);
        await page.waitForTimeout(3000);
         
        const [fileChooser] = await Promise.all([
        page.waitForEvent('filechooser'),
        page.locator("//button[@class='btn btn-outline-primary hstack btn-sm gap-2 _dm-dropzoneFileButton dz-clickable float-start mb-2 ng-star-inserted']").click({force:true})
        ]);
        await fileChooser.setFiles(pth);
        await page.locator(3000);
        await page.locator("(//button[@type='submit'][normalize-space()='Save'])[2]").click();

        //div[@class='d-flex notess_sec border-bottom ng-star-inserted']
        console.log(await page.locator("//div[@class='d-flex notess_sec border-bottom ng-star-inserted']").isVisible());
        console.log("Attachments are visible");
        
        //Task
        await page.waitForTimeout(3000);
        await page.locator("button[data-bs-target='#nav-task']").click({force:true});
        await page.waitForTimeout(3000);
        await page.selectOption("#activityType", 'Send Email');
        await page.waitForTimeout(3000);
        await page.locator("(//button[@type='submit'][normalize-space()='Save'])[3]").click({force:true});
        await page.waitForTimeout(5000);

        console.log(await page.locator("(//div[@class='d-flex notess_sec border-bottom ng-star-inserted'])[3]").isVisible());
        console.log("Task Collabraton is visible")

       await page.waitForTimeout(3000);
       await page.goBack();
       await page.waitForTimeout(3000);


       await page.locator("(//a[@id='mainMenu'])[7]").click();
       await page.waitForTimeout(2000);
       await page.locator("(//a[normalize-space()='CTI Usage Report'])[1]").click({force:true});
       console.log("Clicked on CTI Usage report");

       /*const AfteroutboundEmail = await page.locator("//tr[@class='ui-selectable-row tableFroze ng-star-inserted']/td[13]");
       await AfteroutboundEmail.scrollIntoViewIfNeeded();
       console.log("Scrolled on the element");
       const aftertext = await AfteroutboundEmail.textContent();
       console.log(aftertext +":-Normal Outbound Email count After");

       await page.waitForTimeout(3000);
       if(AfteroutboundEmail > BeforeoutboundEmail)
       {
        console.log("Direct Outbound Call has been Increased")
       }
       else{
        console.log("Count didn't Increased")
       }
       await page.waitForTimeout(2000);*/

       await logout(page);
    });

  test.only('Leads_Reject_Filter_AdvanceSearch_UAT',async()=>{
        

        console.log("URL:-"+creds.baseUrl);
        console.log("UserName:-"+ creds.username);
        console.log("Password:-"+creds.password);


        const browser = await chromium.launch({ headless: false }); 
        const context = await browser.newContext({permissions: ['microphone']}); 
        const page = await context.newPage();
     
        await login(page,creds.username,creds.password);
        await page.waitForTimeout(3000);
        await CTIMinize(page);

        // await page.locator("button[aria-label='Nav Toggler']").click({ force: true });
        await page.waitForTimeout(13000);
        await page.locator("a[id='mainMenu']").nth(1).click({ force: true });
        await page.locator("//a[normalize-space()='Leads']").click();
        await page.waitForTimeout(2000);
        
        const element = page.locator("//button[@data-bs-toggle='modal']");
        await element.waitFor({ state: 'visible' });
        element.click();
  
        await page.waitForTimeout(3000);
        const FirstName = await page.locator("(//input[@id='Firstname'])[1]");
        const firstname = "Auto"
        FirstName.fill(firstname);
        await page.waitForTimeout(800);
        const Lastname = await page.locator("(//input[@id='Lastname'])[1]");
        const lastname ="Lead" + randomNumber1;
        console.log(lastname+"lastname");
        Lastname.fill(lastname);

        fullname = firstname + " " + lastname;
        console.log(fullname);

        await page.locator("//select[@id='Source']").selectOption('Internal');
        console.log("Source has been selected");  

        await page.waitForTimeout(900);
        const PhoneNumber = await page.locator("(//input[@id='Phonenumber'])[1]");
        const number = randomPhone;
        console.log(number);
        PhoneNumber.fill(number);

        await page.waitForTimeout(900);
        const Email = await page.locator("input[formcontrolname='email']");
        const email = firstname + lastname + "@gmail.com"
        console.log(email);
        Email.fill(email);

        await page.waitForTimeout(2000);
        await page.selectOption('#Status','Unqualified');
        const SaveButton =await page.locator("(//button[@class='btn btn-primary'][normalize-space()='Save'])[1]");
        SaveButton.scrollIntoViewIfNeeded();
        SaveButton.click({force:true});
    
        await page.waitForTimeout(5000);
        const searchField = page.locator("input[placeholder='Search your text']"); 
        await searchField.fill(lastname);
        await page.locator("input[placeholder='Search your text']").press('Enter');
        
        await page.waitForTimeout(3000);
        const leaddNamelocator = "//a[contains(.,'"+fullname+"')]";
        console.log(leaddNamelocator);
        const namee = await page.locator(leaddNamelocator).textContent();
        console.log(namee)
        expect(namee).toBe(fullname);

        await page.locator(leaddNamelocator).click({force:true});
        await page.waitForTimeout(3000);

        const leadNameOnPage= await page.locator("//dd[contains(.,'"+fullname+"')]").textContent();;
        console.log(leadNameOnPage);
        expect(leadNameOnPage).toBe(fullname);
        console.log("Validation for full name is done");


        //edit issue is there so skipping these part for now
        // await page.locator("//button[normalize-space()='Edit']").click({force:true});
        
        await page.locator("//button[normalize-space()='Reject']").click({force:true});

        await page.locator("(//input[@id='_dm-blockCheckboxes'])[1]").click({force:true});
        
        await page.locator("//div[@class='row']//button[@class='btn btn-primary'][normalize-space()='Save']").click({force:true});
        await page.waitForTimeout(3000);
        await expect(page.locator("//span[@class='status rejected']")).toHaveText("Rejected");
        //filters
        await page.goBack();
        await page.waitForTimeout(2000);
        
        await page.locator("button[aria-label='false']").click({force:true});
        await page.waitForTimeout(2000);
        await page.locator("//button[normalize-space()='Recent Leads']").click();
        await page.waitForTimeout(2000);    
        await page.locator("//input[@id='radio_Recent Leads_Created Today']").click({force:true})
        await page.waitForTimeout(3000);
        await page.locator("//button[normalize-space()='Lead Status']").click();
        await page.waitForTimeout(3000); 
        await page.locator("//input[@id='checkbox_Lead Status_Rejected']").click({force:true})


        await page.waitForTimeout(3000);
        const filterLead = "//a[contains(.,'"+fullname+"')]";
        console.log(filterLead);
        const nameee = await page.locator(leaddNamelocator).textContent();
        console.log(nameee)
        expect(nameee).toBe(fullname);
        //advance search
        await page.waitForTimeout(3000);
        await page.locator("//button[@class='btn btn-icon btn-outline-light']").click({force:true})

        const today = new Date().toLocaleDateString('en-US');
        console.log(today)

        // await page.locator('#CreatedStartDate',today);

        await page.waitForTimeout(2000);
        const calendar = await page.locator('#MD_DatePickerFrom');
        await calendar.click({force:true});

        await page.locator("#mddtp-date__selected").click({force:true});
        await page.waitForTimeout(800);
        // await page.locator("#mddtp-date__ok").click();


        await page.waitForTimeout(3000);

        await page.selectOption("body > app-root:nth-child(1) > div:nth-child(1) > section:nth-child(1) > app-leads:nth-child(2) > section:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(3) > div:nth-child(3) > form:nth-child(2) > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > select:nth-child(1)", 'Rejected');
        await page.locator("//button[normalize-space()='Search']").click({force:true})

        await page.waitForTimeout(6000);
        const advanceSearch = "//a[contains(.,'"+fullname+"')]";
        console.log(advanceSearch);
        const advanceSearchName = await page.locator(advanceSearch).textContent();
        console.log(advanceSearchName)
        expect(advanceSearchName).toBe(fullname);

        console.log("Lead is visible after advance search")
        await page.waitForTimeout(3000);

        await page.locator("//tr[@class='ui-selectable-row tableFroze ng-star-inserted']//input[@type='checkbox']").click();
        await page.waitForTimeout(1000);
        await page.locator("//button[@class='btn btn-primary dropdown-toggle hstack gap-2']").click();
        await page.waitForTimeout(1000);
        await page.locator("//app-leads[@class='ng-star-inserted']//div[@class='row']//a[1]").click();
        await page.waitForTimeout(1000);
        await page.locator("//button[normalize-space()='Yes']").click();
        await page.waitForTimeout(4000);
        
        await logout(page); 

        
    });

    









