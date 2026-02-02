import { test, expect } from './setup.js';
const { login, logout, CTIMinize } = require('./helpers/PlatfromC_Login.js');
const { randomNumber,generatePhoneNumber,generateSINNumber,employerName,getFutureDate,getTodayDateMMDDYYYY,getNextUSDate,getCurrentTimeInNewYork} = require('./helpers/RandomNumbergenrator.js')
const { chromium } = require('playwright');
const { readSingleData,writeSingleData,writeToSpecificCell ,readFromSpecificCell,} = require('./helpers/ExcelHelpers.js');
const path = require("node:path");
const exp = require('node:constants');
const { Console } = require('node:console');

const configg = require('../tests/helpers/config.json');

const env = process.env.ENV || 'uat';   // default = qa
const creds = configg[env]; 


const randomPhone = '9' + Math.floor(100000000 + Math.random() * 900000000).toString();
const random3Digit = Math.floor(100 + Math.random() * 900).toString();
const random3Digit1 = Math.floor(100 + Math.random() * 900).toString();


test.beforeEach(async ({}) => {
  console.log("URL:-"+creds.baseUrl);
  console.log("UserName:-"+ creds.username);
  console.log("Password:-"+creds.password);

});


//uat and prod done//jenkins done
test.only('Venoder_Creation_Edit',async()=>{

    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    const page = await context.newPage();

    await login(page,creds.username,creds.password);
    await page.waitForTimeout(3000);
    await CTIMinize(page);

    await page.waitForTimeout(15000);

    await page.locator("a[id='mainMenu']").nth(3).click({force:true});
    await page.waitForTimeout(5000);

    await page.locator("a:has-text('Lead Provider')").click({force:true});

    await page.waitForTimeout(1000);

    await page.locator(".psi-add.addIcon").click({force:true});

    await page.waitForTimeout(1000);

    //vendorname
    const VendorName = await page.locator("#VendorName");
    const vendorname = "AutoVendor" + randomNumber;
    console.log(vendorname);
    const pth = path.join(__dirname, "../testData.xlsx");
    writeToSpecificCell(pth,3,6,vendorname);
    VendorName.fill(vendorname);

    //Ein
    await page.waitForTimeout(500);
    const EINNumbr = await page.locator("#EIN");
    const ein = generateSINNumber();
    console.log(ein);
    EINNumbr.fill(ein);

    //Vendor Category

    await page.waitForTimeout(1000);
    await page.getByLabel("Data").click({force:true});
    await page.getByLabel("Call").click({force:true});

    await page.locator("#MD_DatePicker").click({force:true});
    await page.waitForTimeout(500);
    await page.locator("#mddtp-date__selected").click({force:true});

    // await page.locator("#mddtp-date__ok").click({force:true});


    await page.waitForTimeout(500);
    const WebSiteURL = await page.locator("#websiteURL");
    const url="https://massnexus.com";
    WebSiteURL.fill(url);

    await page.selectOption("#partnerStatus", 'Standard');
    await page.waitForTimeout(500);

    await page.locator("#street").fill("SCHENECTADY SCHENECTADY");
    await page.waitForTimeout(500);

    await page.locator("#Zip").fill("44444")
    await page.waitForTimeout(5000);

    await page.waitForTimeout(1500);
    const FirstName = await page.locator("(//input[@id='Firstname'])[1]");
    const firstname = "Auto";
    FirstName.fill(firstname);
    
    await page.waitForTimeout(500);
    const LastName = await page.locator("(//input[@id='Lastname'])[1]");
    const lastname = employerName();
    console.log(lastname);
    LastName.fill(lastname);

    await page.waitForTimeout(500);
    const EmailAddress = await page.locator("#emailaddress");
    const email = firstname + lastname+"@gmail.com";
    console.log(email);
    EmailAddress.fill(email);

    await page.locator("(//button[normalize-space()='Save'])[1]").click({force:true});

    await page.waitForTimeout(500);
    await expect(page.locator("//div[normalize-space()='Invalid Phone Number']")).toBeVisible();
    console.log("Invalid Phone Number Popup is Visible");

    await page.waitForTimeout(1500);
    const PhoneNumber = await page.locator("#Phonenumber");
    const phone = randomPhone;
    console.log(phone);
    PhoneNumber.fill(phone);

    await page.waitForTimeout(1500);
    await page.locator("(//button[normalize-space()='Save'])[1]").click({force:true});

    await page.waitForTimeout(10000);

    //searchfield
    const SearchField = await page.locator("(//input[@id='search'])[1]");
    SearchField.fill(vendorname);
    SearchField.press("Enter");

    //after search
    const VendorAfter = "a:has-text('"+vendorname+"')";
    console.log(VendorAfter);
    const vendornamee =await page.locator(VendorAfter).textContent();
    const trim = vendorname?.trim();
    console.log(trim);
    expect(trim).toContain(vendorname);
    await page.locator(VendorAfter).click();

    await page.waitForTimeout(1500);

    //after search main window
    const VendorValiadtion = "dd:has-text('"+vendorname+"')";
    console.log(VendorValiadtion);
    const VendorNamee= await page.locator(VendorValiadtion).textContent();
    console.log(VendorNamee);
    expect(VendorNamee).toBe(vendorname);

    const URLL = "dd:has-text('"+url+"')";
    console.log(URLL);
    const URLValidaton= await page.locator(URLL).textContent();
    console.log(URLValidaton);
    expect(URLValidaton).toBe(url);

    await page.waitForTimeout(1500);

    // await page.locator(".accordion-button.accordianButton.collapsed").click({force:true});

    const Email = "dd:has-text('"+email+"')";
    console.log(Email);
    const Emailvalidation = await page.locator(Email).textContent();
    expect(Emailvalidation).toBe(email);

    await page.waitForTimeout(1500);

    await page.locator("//button[@class='btn btn-light ng-star-inserted']").click({force:true});
    await page.waitForTimeout(1500);

    const ZipAfterEdit =await page.locator("#Zip");
    ZipAfterEdit.clear();
    ZipAfterEdit.fill("43004");

    await page.waitForTimeout(500);
    await page.locator("div[id='editSectionButtons'] button[class='btn btn-primary']").click();

    await page.waitForTimeout(500);
    // await page.locator(".accordion-button.accordianButton.collapsed").click({force:true});
    
    await page.waitForTimeout(1500);
    await page.locator("div[id='ContactInformation'] button[class='btn btn-light']").click();

    await page.waitForTimeout(1500);

    await page.selectOption('#Designation','Account Manager');
    await page.waitForTimeout(500);

    await page.locator("div[id='editSectionButtons'] button[class='btn btn-primary']").click();

    // await page.locator(".accordion-button.accordianButton.collapsed").click({force:true});

    await expect(page.locator("//dd[normalize-space()='Account Manager']")).toBeVisible();

    await page.waitForTimeout(3000);
    await page.goBack();
    await page.waitForTimeout(3000);

    await page.locator("//a[contains(.,'"+vendorname+"')]/ancestor::tr/td[7]/span/a[1]/div/input").click();
    await page.waitForTimeout(3000);
    await page.locator("(//button[@class='btn btn-primary'])[1]").click();
    await expect(page.locator("//span[@id='toastText']")).toBeVisible();
    console.log("Status poup is visible after inactivation");
    await page.waitForTimeout(3000);

    const Inactive = await page.locator("//a[contains(.,'"+vendorname+"')]/ancestor::tr/td[6]/span").textContent();
    console.log(Inactive);
    await expect(Inactive).toContain("Inactive");
    console.log("Status changed to Inactive");

    await page.locator("//a[contains(.,'"+vendorname+"')]/ancestor::tr/td[7]/span/a[1]/div/input").click();
    await page.waitForTimeout(3000);
    await page.locator("(//button[@class='btn btn-primary'])[1]").click();
    await expect(page.locator("//span[@id='toastText']")).toBeVisible();
    console.log("Status poup is visible after activation");
    await page.waitForTimeout(3000);

    const Active = await page.locator("//a[contains(.,'"+vendorname+"')]/ancestor::tr/td[6]/span").textContent();
    console.log(Active);
    await expect(Active).toContain("Active");
    console.log("Status changed to Active");
    
    await page.waitForTimeout(4000);

    await logout(page);
    page.close();

});

test.only('Pricing_Creation_Call_FlatRate_SlabRate_AuditLog' , async()=>
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    const page = await context.newPage();
    
    await login(page,creds.username,creds.password);
    await page.waitForTimeout(3000);
    await CTIMinize(page);

    const vendorname = await readFromSpecificCell(3, 6);
    console.log(vendorname);

    await page.waitForTimeout(12000);

    await page.locator("a[id='mainMenu']").nth(3).click({force:true});
    await page.locator("a:has-text('Lead Provider')").click({force:true});

    await page.waitForTimeout(1000); const SearchField = await page.locator("(//input[@id='search'])[1]");
    SearchField.fill(vendorname);
    SearchField.press("Enter");

    //after search
    const VendorAfter = "a:has-text('"+vendorname+"')";
    console.log(VendorAfter);
    const vendornamee =await page.locator(VendorAfter).textContent();
    const trim = vendorname?.trim();
    console.log(trim);
    expect(trim).toContain(vendorname);
    await page.locator(VendorAfter).click();

    await page.waitForTimeout(2000);
    await page.locator("(//button[@class='nav-link px-3 ng-star-inserted'])[1]").click();

    //add pricing profile

    await page.locator(".psi-add.addIcon").click();
    await page.waitForTimeout(2000);
    const PricingName = await page.locator("#PricingProfileName");
    const pricingname = "AutoCallPricing" + employerName();
    console.log(pricingname);
    PricingName.fill(pricingname);

    await page.locator("//input[@id='VendorCategoryPP2']").click({force:true});
    console.log("Vendor catgory selected as call")

    await page.waitForTimeout(2000);
    const Calendarone = await page.locator("//input[@id='EffectiveStartDate0']");
    const date1 = getTodayDateMMDDYYYY();
    console.log(date1+"--------slab one start date")
    await Calendarone.fill(date1);

    await page.waitForTimeout(1000);
    const Calendartwo = await page.locator("//input[@id='EffectiveEndDate0']");
    const date2= getNextUSDate();
    console.log(date2+"---------slab one end date");
    await Calendartwo.fill(date2);

    await page.waitForTimeout(3000);
    await page.selectOption("//select[@id='PaymentTerm']",'On Transfer');
    console.log("Payment term is been selected as ON_Transfer");

    await page.locator("(//input[@formcontrolname='payment_method'])[1]").click({force:true});
    console.log("Payment method set as Flat Rate");

    const OnConversionRate = await page.locator("//input[@id='Rate']");
    const rate = random3Digit;
    console.log(rate);
    await OnConversionRate.fill(rate);
    console.log("Rate for on Conversion is entered:-"+rate);

    await page.waitForTimeout(3000);
    await page.locator("(//button[@class='btn btn-light'])[1]").click();
    console.log("click on add pricing profile button");

    await page.waitForTimeout(3000);
    const Calender3 = await page.locator("//input[@id='EffectiveStartDate1']");
    const date3= getFutureDate(2);
    console.log(date3+"-----slab date2 start date");
    await Calender3.fill(date3);

    await page.waitForTimeout(3000);
    const Calender4 = await page.locator("//input[@id='EffectiveEndDate1']");
    const date4= getFutureDate(12);
    console.log(date4+"-----slab date2 end date");
    await Calender4.fill(date4);

    await page.waitForTimeout(3000);
    await page.selectOption("(//select[@id='PaymentTerm'])[2]",'Call Duration');
    await page.waitForTimeout(2000);

    await page.locator("(//input[@id='PaymentMethodPP1-1'])[2]").click();
    await page.locator("//input[@id='CallThreshold1']").fill("10");

    await page.waitForTimeout(2000);
    const SlabRateone = await page.locator("//input[@formcontrolname='slabrate']");
    const slabrateone = "11";
    SlabRateone.fill(slabrateone);
    console.log("Entered slab first slab rate");

    //second slab rate
    await page.locator("//span[@class='pli-add']").click({force:true});
    await page.waitForTimeout(3000);

    //first vloume end
    const firstVolumeEnd = await page.locator("(//input[@formcontrolname='volume1'])[1]");
    await firstVolumeEnd.scrollIntoViewIfNeeded();
    const firstend = "10";
    await firstVolumeEnd.fill(firstend);

    //second rate
    await page.waitForTimeout(3000);
    const SecondRate = await page.locator("(//input[@formcontrolname='slabrate'])[2]");
    const secondrate = "15";
    SecondRate.fill(secondrate);

    await page.locator("//span[@class='pli-add']").click({force:true});
    await page.waitForTimeout(3000);

    //secondslab end
    await page.waitForTimeout(3000);
    const secondSlabEnd = await page.locator("(//input[@formcontrolname='volume1'])[2]");
    const secondend = "10";
    secondSlabEnd.fill(secondend);
    await page.waitForTimeout(2000);
    await page.locator("(//input[@formcontrolname='slabrate'])[3]").click();
    await expect(page.locator("(//div[@class='invalid-feedback d-block ng-star-inserted'])[1]")).toBeVisible();
    console.log("Slab error is been visible");
    await page.waitForTimeout(2000);
    await secondSlabEnd.clear();
    const secondendd = "15";
    await secondSlabEnd.fill(secondendd);
    console.log("Entered end for second volume end");
    await page.waitForTimeout(5000);

    await page.locator("(//span[@class='pli-remove'])[3]").click();
    await page.waitForTimeout(3000);
    await page.locator("(//button[contains(.,'Save')])[1]").click();

   /* await page.waitForTimeout(3000);
    const SearchFiled = await page.locator("//input[@placeholder='Search your text']");
    SearchField.fill(pricingname);
    SearchField.press('Enter');*/

    //delete and search fields are not working
    await page.waitForTimeout(6000);
    const Profilename = "//a[contains(.,'"+pricingname+"')]";
    await page.locator(Profilename).click();
    await page.waitForTimeout(4000);

    const name = await page.locator("//dd[contains(.,'"+pricingname+"')]");
    await expect(name).toBeVisible();
    console.log("Pricing profie name is Verified in grid");

    const Category = await page.locator("//dt[contains(.,'Vendor Category')]/following-sibling::dd").textContent();
    console.log(Category);
    const trimm = Category?.trim();
    console.log(trimm);
    expect(trimm).toContain("Call");
    console.log("Vendor Category is verified in grid");

    const Date1 = await page.locator("//dd[contains(.,'"+date1+"')]");
    console.log(Date1);
    await expect(Date1).toBeVisible();
    console.log("Effective Start Date is Visible in grid");

    const Date2 = await page.locator("//dd[contains(.,'"+date2+"')]");
    console.log(Date2);
    await expect(Date2).toBeVisible();
    console.log("Effective End Date is Visible in grid");

    const PaymentTerm = await page.locator("(//dt[contains(.,'Payment Term')]/following-sibling::dd)[1]").textContent();
    console.log(PaymentTerm);
    const trim1 = PaymentTerm?.trim();
    console.log(trim1);
    expect(trim1).toContain("On Transfer");
    console.log("paymnet Term is verified in Grid is verified in grid");

    const Rate1 = await page.locator("//dt[contains(.,'Rate')]/following-sibling::dd[contains(.,'"+rate+"')]");
    console.log(Rate1);
    await expect(Rate1).toBeVisible();
    console.log("Rate is been visible in the grid");

    //slab rate validation

    const Datee1 = await page.locator("//dd[contains(.,'"+date3+"')]");
    console.log(Datee1);
    await expect(Datee1).toBeVisible();
    console.log("Effective Start Date of slab  is Visible in grid");

    const Datee2 = await page.locator("//dd[contains(.,'"+date4+"')]");
    console.log(Datee2);
    await expect(Datee2).toBeVisible();
    console.log("Effective End Date of slab is Visible in grid");

    //edit 
    await page.locator("#editPricingProfileBtn").click();
    await page.waitForTimeout(4000);

    const EditRate = await page.locator("//input[@formcontrolname='rate']");
    EditRate.clear();
    const editRate = random3Digit1;
    EditRate.fill(editRate);
    console.log("Rate has been edited");

    const time = getCurrentTimeInNewYork();
    console.log(time);


    await page.waitForTimeout(4000);
    const EditVolume = await page.locator("(//input[@formcontrolname='slabrate'])[2]");
    EditVolume.clear();
    await page.waitForTimeout(3000);
    EditVolume.fill("20");
    console.log("End volume has been edited");

    await page.waitForTimeout(3000);
    await page.locator("(//button[contains(.,'Save')])[1]").click();
    await page.waitForTimeout(3000);

    const time2 = getCurrentTimeInNewYork();
    console.log(time2);
    

    await page.waitForTimeout(6000);
    const Profilenamee = "//a[contains(.,'"+pricingname+"')]";
    await page.locator(Profilenamee).click();
    await page.waitForTimeout(4000);

    const Editrate = await page.locator("//dd[contains(.,'"+editRate+"')]");
    await expect(Editrate).toBeVisible();
    console.log("Rate has been edited and verified:-"+editRate);

    await page.waitForTimeout(3000);
    await page.locator("//button[normalize-space()='Audit Log']").click({force:true});
    console.log("Clicked on AuditLog");

    await page.waitForTimeout(3000);
    await page.locator("(//tr[@class='ui-selectable-row tableFroze ng-star-inserted']/td[1]/a)[1]").click();
    
    await logout(page);
    page.close();


});

test.only('Pricing_Creation_Data_FlatRate_SlabRate',async()=>
{

    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    const page = await context.newPage();
 
    await login(page,creds.username,creds.password);
    await page.waitForTimeout(3000);
    await CTIMinize(page);

    const vendorname = await readFromSpecificCell(3, 6);
    console.log(vendorname);

    await page.waitForTimeout(12000);

    await page.locator("a[id='mainMenu']").nth(3).click({force:true});
    await page.locator("a:has-text('Lead Provider')").click({force:true});

    await page.waitForTimeout(1000); const SearchField = await page.locator("(//input[@id='search'])[1]");
    SearchField.fill(vendorname);
    SearchField.press("Enter");

    //after search
    const VendorAfter = "a:has-text('"+vendorname+"')";
    console.log(VendorAfter);
    const vendornamee =await page.locator(VendorAfter).textContent();
    const trim = vendornamee?.trim();
    console.log(trim);
    expect(trim).toContain(vendorname);
    await page.locator(VendorAfter).click();

    await page.waitForTimeout(2000);
    await page.locator("(//button[@class='nav-link px-3 ng-star-inserted'])[1]").click();

    //add pricing profile

    await page.locator(".psi-add.addIcon").click();
    await page.waitForTimeout(2000);
    const PricingName = await page.locator("#PricingProfileName");
    const pricingname = "AutoDataPricing" + employerName();
    console.log(pricingname);
    PricingName.fill(pricingname);

    await page.locator("//input[@id='VendorCategoryPP1']").click({force:true});
    console.log("Vendor catgory selected as Data")
    await page.waitForTimeout(3000);

    await page.selectOption("//select[@id='LeadSource']",'Bulk File');
    await page.waitForTimeout(3000);
    await page.selectOption('#BasedOn','Per Lead')


    await page.waitForTimeout(2000);
    const Calendarone = await page.locator("//input[@id='EffectiveStartDate0']");
    const date1 = getTodayDateMMDDYYYY();
    console.log(date1+"--------slab one start date")
    await Calendarone.fill(date1);

    await page.waitForTimeout(1000);
    const Calendartwo = await page.locator("//input[@id='EffectiveEndDate0']");
    const date2= getNextUSDate();
    console.log(date2+"---------slab one end date");
    await Calendartwo.fill(date2);

    await page.waitForTimeout(3000);
    await page.selectOption("//select[@id='PaymentTerm']",'On Submission');
    console.log("Payment term is been selected as ON_Submission");

    await page.locator("(//input[@formcontrolname='payment_method'])[1]").click({force:true});
    console.log("Payment method set as Flat Rate");

    const OnConversionRate = await page.locator("//input[@id='Rate']");
    const rate = random3Digit;
    console.log(rate);
    OnConversionRate.fill(rate);
    console.log("Rate for on Submission is entered:-"+rate);

    await page.waitForTimeout(3000);
    await page.locator("(//button[@class='btn btn-light'])[1]").click();
    console.log("click on add pricing profile button");

    await page.waitForTimeout(3000);
    const Calender3 = await page.locator("//input[@id='EffectiveStartDate1']");
    const date3= getFutureDate(2);
    console.log(date3+"-----slab date2 start date");
    Calender3.fill(date3);

    await page.waitForTimeout(3000);
    const Calender4 = await page.locator("//input[@id='EffectiveEndDate1']");
    const date4= getFutureDate(12);
    console.log(date4+"-----slab date2 end date");
    Calender4.fill(date4);

    await page.waitForTimeout(3000);
    await page.selectOption("(//select[@id='PaymentTerm'])[2]",'On Conversion');
    await page.waitForTimeout(2000);

    await page.locator("(//input[@id='PaymentMethodPP1-1'])[2]").click();
   
    await page.waitForTimeout(2000);
    const SlabRateone = await page.locator("//input[@formcontrolname='slabrate']");
    const slabrateone = "11";
    SlabRateone.fill(slabrateone);
    console.log("Entered slab first slab rate");

    //second slab rate
    await page.locator("//span[@class='pli-add']").click({force:true});
    await page.waitForTimeout(3000);

    //first vloume end
    const firstVolumeEnd = await page.locator("(//input[@formcontrolname='volume1'])[1]");
    await firstVolumeEnd.scrollIntoViewIfNeeded();
    const firstend = "10";
    firstVolumeEnd.fill(firstend);

    //second rate
    await page.waitForTimeout(3000);
    const SecondRate = await page.locator("(//input[@formcontrolname='slabrate'])[2]");
    const secondrate = "15";
    SecondRate.fill(secondrate);

    await page.locator("//span[@class='pli-add']").click({force:true});
    await page.waitForTimeout(3000);

    //secondslab end
    await page.waitForTimeout(3000);
    const secondSlabEnd = await page.locator("(//input[@formcontrolname='volume1'])[2]");
    const secondend = "10";
    secondSlabEnd.fill(secondend);
    await page.waitForTimeout(2000);
    await page.locator("(//input[@formcontrolname='slabrate'])[3]").click();
    await expect(page.locator("(//div[@class='invalid-feedback d-block ng-star-inserted'])[1]")).toBeVisible();
    console.log("Slab error is been visible");
    await page.waitForTimeout(2000);
    await secondSlabEnd.clear();
    const secondendd = "15";
    await secondSlabEnd.fill(secondendd);
    console.log("Entered end for second volume end");
    await page.waitForTimeout(5000);

    await page.locator("(//span[@class='pli-remove'])[3]").click();
    await page.waitForTimeout(3000);
    await page.locator("(//button[contains(.,'Save')])[1]").click();

    await page.waitForTimeout(6000);
    const Profilename = "//a[contains(.,'"+pricingname+"')]";
    await page.locator(Profilename).click();
    await page.waitForTimeout(4000);

    const name = await page.locator("//dd[contains(.,'"+pricingname+"')]");
    await expect(name).toBeVisible();
    console.log("Pricing profie name is Verified in grid");

    const Category = await page.locator("//dt[contains(.,'Vendor Category')]/following-sibling::dd").textContent();
    console.log(Category);
    const trimm = Category?.trim();
    console.log(trimm);
    expect(trimm).toContain("Data");
    console.log("Vendor Category is verified in grid");

    const Date1 = await page.locator("//dd[contains(.,'"+date1+"')]");
    console.log(Date1);
    await expect(Date1).toBeVisible();
    console.log("Effective Start Date is Visible in grid");

    const Date2 = await page.locator("//dd[contains(.,'"+date2+"')]");
    console.log(Date2);
    await expect(Date2).toBeVisible();
    console.log("Effective End Date is Visible in grid");

    const PaymentTerm = await page.locator("(//dt[contains(.,'Payment Term')]/following-sibling::dd)[1]").textContent();
    console.log(PaymentTerm);
    const trim1 = PaymentTerm?.trim();
    console.log(trim1);
    expect(trim1).toContain("On Submission");
    console.log("paymnet Term is verified in Grid is verified in grid");

    const Rate1 = await page.locator("//dt[contains(.,'Rate')]/following-sibling::dd[contains(.,'"+rate+"')]");
    console.log(Rate1);
    await expect(Rate1).toBeVisible();
    console.log("Rate is been visible in the grid");

    //slab rate validation

    const Datee1 = await page.locator("//dd[contains(.,'"+date3+"')]");
    console.log(Datee1);
    await expect(Datee1).toBeVisible();
    console.log("Effective Start Date of slab  is Visible in grid");

    const Datee2 = await page.locator("//dd[contains(.,'"+date4+"')]");
    console.log(Datee2);
    await expect(Datee2).toBeVisible();
    console.log("Effective End Date of slab is Visible in grid");

    //once delete is completed then nedd to add it


    await page.waitForTimeout(4000);
    await logout(page);
    page.close();











});

test('Vendor_Contact_Information' , async()=>
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    const page = await context.newPage();
     
    await login(page,creds.username,creds.password);
    await page.waitForTimeout(3000);
    await CTIMinize(page);

    const vendorname = await readFromSpecificCell(3, 6);
    console.log(vendorname);

    await page.waitForTimeout(12000);

    await page.locator("a[id='mainMenu']").nth(3).click({force:true});
    await page.locator("a:has-text('Lead Provider')").click({force:true});

    await page.waitForTimeout(1000); const SearchField = await page.locator("(//input[@id='search'])[1]");
    SearchField.fill(vendorname);
    SearchField.press("Enter");

    //after search
    const VendorAfter = "a:has-text('"+vendorname+"')";
    console.log(VendorAfter);
    const vendornamee =await page.locator(VendorAfter).textContent();
    const trim = vendornamee?.trim();
    console.log(trim);
    expect(trim).toContain(vendorname);
    await page.locator(VendorAfter).click();

    await page.waitForTimeout(3000);
    await page.locator("//button[contains(.,' Contacts ')]").click();
    await page.waitForTimeout(2000);

    await page.locator("//span[@class='psi-add addIcon']").click();
    await page.waitForTimeout(2000);

    const FirstName = await page.locator("//input[@id='ContactFirstname']");
    const firstname = "Auto";
    await FirstName.fill(firstname);
    
    await page.waitForTimeout(500);
    const LastName = await page.locator("(//input[@id='ContactLastname'])[1]");
    const lastname = employerName();
    console.log(lastname);
    await LastName.fill(lastname);

    await page.waitForTimeout(500);
    const EmailAddress = await page.locator("#Contactemailaddress");
    const email = firstname + lastname+"@gmail.com";
    console.log(email);
    await EmailAddress.fill(email);

    await page.waitForTimeout(1500);
    const PhoneNumber = await page.locator("#ContactPhonenumber");
    const phone = randomPhone;
    console.log(phone);
    await PhoneNumber.fill(phone);

    await page.waitForTimeout(3000);
    await page.selectOption("#ContactDesignation",'Quality Assurance Specialist');
    await page.waitForTimeout(1000);

    await page.locator("(//button[contains(.,'Save')])[1]").click();
    await page.waitForTimeout(3000);

    const namevalidation = await page.locator("(//tr//td[contains(.,'"+lastname+"')])[1]");
    await expect(namevalidation).toBeVisible();
    console.log("Name is visible in grid");

    const emailvaliadtion = await page.locator("//td[contains(.,'"+email+"')]");
    await expect(emailvaliadtion).toBeVisible();
    console.log("Email is visible in grid");

    await page.locator("//td[contains(.,'"+email+"')]/ancestor::tr/td[6]/a[1]").click();
    await page.waitForTimeout(3000);

    await page.waitForTimeout(500);
    const EmailAddressEdit = await page.locator("#Contactemailaddress");
    const emailedit = firstname + lastname+ "10" + "@gmail.com";
    console.log(emailedit);
    EmailAddressEdit.clear();
    await page.waitForTimeout(3000);
    await EmailAddress.fill(emailedit);

    await page.locator("(//button[normalize-space()='Save'])[1]").click({force:true});

    const emailvaliadtion1 = await page.locator("//td[contains(.,'"+emailedit+"')]");
    await expect(emailvaliadtion1).toBeVisible();
    console.log("Email is visible in grid after edit");


    await page.locator(3000);
    await page.locator("//span[@class='pli-trash']").click({force:true});
    await page.waitForTimeout(2000);
    await page.locator("//div[@role='dialog']//button[@type='button'][normalize-space()='Yes']").click();

    await expect(page.locator("//span[@id='toastText']")).toBeVisible();
    console.log("Status poup is visible after deleting contact");

    await page.waitForTimeout(2000);
    await logout(page);

    await page.close();
    
















    












});

test.only('Vendor_Document',async()=>
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    const page = await context.newPage();
 
    await login(page,creds.username,creds.password);
    await page.waitForTimeout(3000);
    await CTIMinize(page);

    const vendorname = await readFromSpecificCell(3, 6);
    console.log(vendorname);

    await page.waitForTimeout(12000);

    await page.locator("a[id='mainMenu']").nth(3).click({force:true});
    await page.locator("a:has-text('Lead Provider')").click({force:true});

    await page.waitForTimeout(1000); const SearchField = await page.locator("(//input[@id='search'])[1]");
    SearchField.fill(vendorname);
    SearchField.press("Enter");

    //after search
    const VendorAfter = "a:has-text('"+vendorname+"')";
    console.log(VendorAfter);
    const vendornamee =await page.locator(VendorAfter).textContent();
    const trim = vendornamee?.trim();
    console.log(trim);
    expect(trim).toContain(vendorname);
    await page.locator(VendorAfter).click();

    await page.waitForTimeout(2000);
    await page.locator("//button[contains(.,' Documents ')]").click();

    await page.waitForTimeout(2000);
    await page.locator("//button[@class='btn btn-primary text-nowrap hstack gap-2 ng-star-inserted']").click();
    await page.waitForTimeout(2000);
    await page.selectOption("#DocumentType",'Contract')
    console.log("Document type is been selected");
    
    const pth = path.join(__dirname, "../VendorDocument.txt");
    console.log(pth);
    await page.waitForTimeout(3000);
    
    const [fileChooser] = await Promise.all([
    page.waitForEvent('filechooser'),
    page.locator("//div[@class='col-sm-12 col-md-3 mb-3'][2]/input[@id='AttachFile']").click({force:true})
    ]);
    await fileChooser.setFiles(pth);
    
    await page.waitForTimeout(3000);
    const comments = await page.locator("#Comments");
    const Comments = "Hello!! These document is uploaded via automation";
    comments.fill(Comments);

    await page.locator("(//button[@class='btn btn-primary'][normalize-space()='Save'])[1]").click({force:true});
    await page.waitForTimeout(4000);

    const DocName = await page.locator("td:nth-child(1)").textContent();
    console.log(DocName);
    await expect(DocName).toContain("VendorDocument");
    console.log("Document name has been verified");

    const Type = await page.locator("td:nth-child(2)").textContent();
    console.log(Type);
    await expect(Type).toContain("Contract");
    console.log("Document Type has been verified");

    await page.waitForTimeout(2000);
    await page.locator(".pli-download").click({force:true});
    console.log("Clicked on Download Button");
    await page.waitForTimeout(4000);

    await page.locator(".pli-trash").click();
    await page.waitForTimeout(3000);
    await page.locator("//div[@class='modal-dialog modal-md']//button[@type='button'][normalize-space()='Yes']").click();

    await expect(page.locator("//span[@id='toastText']")).toBeVisible();
    console.log("Status poup is visible after deleting Document");

    

    page.close();




});





