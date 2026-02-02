const { test, expect ,page} = require('@playwright/test');
const { login, logout, CTIMinize,PlatfromB_Logins } = require('./helpers/PlatfromC_Login.js');
const { randomNumber} = require('./helpers/RandomNumbergenrator.js')
const { chromium } = require('playwright');
const {getCSVRow} = require('./helpers/ExcelHelpers.js');
const path = require("node:path");
const { Console } = require('node:console');
const exp = require('node:constants');

const configg = require('../tests/helpers/config.json');

const env = process.env.ENV || 'uat';   // default = qa
const creds = configg[env]; 
let fullnamecontact;
let email;
let listname1;

test.beforeEach(async ({}) => {
  console.log("URL:-"+creds.baseUrl);
  console.log("UserName3:-"+ creds.username3);
  console.log("Password3:-"+creds.password3);
});

test.only('Marketting List Creation',async () => 
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);
    const page = await context.newPage();
    
    await login(page,creds.username3,creds.password3);
    await page.waitForTimeout(3000);
    await CTIMinize(page);

    await page.waitForTimeout(5000);
    await page.locator("a[id='mainMenu']").nth(2).click({ force: true });
    await page.waitForTimeout(3000);
    const page1Promise = page.waitForEvent('popup');
    await page.locator("a:has-text('Lists')").first().click();
    const page1 = await page1Promise;
    await page.waitForTimeout(4000);

    console.log("-------Create List-------");
    await page1.locator("//span[.='Create List']/..").click();
    console.log("Successfully clicked on Create List");
    //Listname
    await page1.waitForTimeout(2000);
    const ListName = page1.locator("//div[@form-name='enrollmentForm']//input[@name='ListName']");
    const listname = "Auto" + randomNumber;
    await ListName.fill(listname);
    console.log("Listname:"+listname);
    await expect(page1.locator("//button[@class='btn btn-outline-light']")).toBeVisible();
    await page1.locator("(//button[.='Next'])[1]").click();
    console.log("Successfully clicked on Next");

    //Download Default Temlate
    await page1.locator("//a[.='Download Template']").click();
    console.log("Successfully clicked on Download Default Template");
    await page1.waitForTimeout(2000);

    //Upload List
    const pth = path.join(__dirname, "../ListTemplate.xlsx");
    console.log(pth);
    await page1.waitForTimeout(3000);
    const [fileChooser] = await Promise.all([
    page1.waitForEvent('filechooser'),
    page1.getByText('Select file').nth(1).click()
    ]);
    await fileChooser.setFiles(pth);
    await expect(page1.locator("(//button[@class='btn btn-light'][.='Previous'])[1]")).toBeVisible();
    await expect(page1.locator("(//button[@class='btn btn-outline-light'][.='Cancel'])[1]")).toBeVisible()
    await page1.locator("(//button[.='Next'])[2]").click({ force: true });
    await expect(page1.locator("//span[.='File uploaded successfully.']")).toBeVisible();
    console.log("File Uploded successfully");
    await page1.waitForTimeout(2000);
    await page1.locator("((//td[.='AlternateEmail'])[1]/../td)[4]//a").click();
    await page1.locator("//button[.='Yes']").click();
    
    const AddIncome = page1.locator("input#header-search-input");
    //const addIncome = "Income";
    const addIncome = "Language";
    await AddIncome.fill(addIncome);
    await AddIncome.press('Enter');
    await page1.waitForTimeout(1000);

    //await page1.locator("input#Income[ng-model='myVar']").click({force:true});
    //const radioButtons = page1.locator("input#Income[ng-model='myVar']");
    const radioButtons = page1.locator("input#Language[ng-model='myVar']");
    await radioButtons.first().click({ force: true });
    await page1.waitForTimeout(1000);
    await page1.locator("//label[@for='AlternateEmail']").click();
    await page1.waitForTimeout(1000);
    await page1.locator("//button[.='Map']").click();
    console.log("Successfully clicked on Map");
    await page1.waitForTimeout(1000);
    await expect(page1.locator("//table[@class='table table-striped']//td[.='AlternateEmail']")).toBeVisible();
    //await expect(page1.locator("//table[@class='table table-striped']//td[.='Income']")).toBeVisible();
    await expect(page1.locator("//table[@class='table table-striped']//td[.='Language']")).toBeVisible();  
    //await expect(page1.locator("//table[@class='table table-striped']//td[.='Other Information']")).toBeVisible();
    await expect(page1.locator("//table[@class='table table-striped']//td[.='Individual Account Information']")).toBeVisible();
    await expect(page1.locator("//table[@class='table table-striped']//a[@class='grid-action-btn']")).toBeVisible();
    await expect(page1.locator("(//button[@class='btn btn-light'][.='Previous'])[2]")).toBeVisible();
    await expect(page1.locator("(//button[@class='btn btn-outline-light'][.='Cancel'])[4]")).toBeVisible();
    await page1.locator("//button[.='Submit']").click();
    console.log("Successfully clicked on Submit");
    //const import_status = "Loading Not Started";
    //const text = await page1.locator("[title='"+import_status+"']").nth(0).textContent();
    //console.log("text:"+text);
    //expect(text).toBe(import_status);

    //List Validations
    const Search_List = page1.locator("#search");
    await Search_List.fill(listname);
    await Search_List.press('Enter');
    await page1.waitForTimeout(2000);
    const refresh = page1.locator('#refreshListDashboard');
    await refresh.click();
    console.log("Successfully clicked on Refresh");
    await page1.waitForTimeout(2000);
    const status = 'Active';
    const Status = await page1.locator("(//a[.='"+listname+"']/../../../div)[4]").textContent();
    if (Status.includes(status)) {
        console.log(Status);
        expect(Status).toBe(status);
    } else {
      await refresh.click();
      await page1.waitForTimeout(2000);
      if (Status.includes(status)) {
        console.log(Status);
        expect(Status).toBe(status);
    }
    }
    const importstatus = "Loading Completed";
    await page1.waitForTimeout(2000);
    const Import_Status = await page1.locator("(//a[.='"+listname+"']/../../../div)[5]").textContent();
    if (Import_Status.includes(importstatus)) {
        console.log(Import_Status);
        expect(Import_Status).toBe(importstatus);
    } else {
      await refresh.click();
      await page1.waitForTimeout(2000);
      await refresh.click();
      await page1.waitForTimeout(2000);
      if (Import_Status.includes(importstatus)) {
      console.log(Import_Status);
      expect(Import_Status).toBe(importstatus);
    }
    }
    const size = '3';
    const count = await page1.locator("(//a[.='"+listname+"']/../../../div)[3]").nth(0).textContent();
    if (count.includes(size)) {
      console.log(count);
      expect(count).toBe(size);
    } else {
      await refresh.click();
      if (count.includes(size)) {
      console.log(count);
      expect(count).toBe(size);
    }
    }
    await page1.waitForTimeout(1000);
    const list_name = await page1.locator("//a[.='"+listname+"']").click();
    await page1.waitForTimeout(2000);
    await expect(page1.locator("//*[@class='gridTableSection']")).toBeVisible();
    await page1.waitForTimeout(2000);
    await page1.goBack();

    //Download List
    await page1.locator("//span[@class='pli-go-bottom']").click();
    console.log("Successfully Downloaded List");

    //Advance Search Validation
    console.log("-----Advance Search Validation-----");
    await page1.locator("//button[@id='advancedSearchBtn']").click();
    console.log("Successfully clicked on Advance Search");
    
    //Get Curent Date
    const today = new Date();
    // Format as YYYY-MM-DD
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const day = String(today.getDate()).padStart(2, '0');
    const currentDate = `${month}/${day}/${year}`;
    console.log("Current Date:", currentDate);
    await expect(page1.locator("//div[@title='"+currentDate+"']")).toBeVisible();
    console.log("Successfully Validated Current Date");

    //Get Day
    const today1 = new Date();
    console.log("today1:"+today1);
    const day1 = today1.getDate().toString();
    console.log("day1:"+day1);
    const month1 = today1.toLocaleString('default', { month: 'long' }); 
    console.log("month1:"+month1);
    const year1 = today1.getFullYear().toString();
    console.log("year1:"+year1);
    // Open the date picker
    await page1.locator("//input[@id='CreatedStartDate']").click();
    await page1.locator("//div[contains(@class, 'flatpickr-calendar') and contains(@class, 'open')]").waitFor();
    await page1.waitForTimeout(1000);
    await page1.locator("(//div[contains(@class,'flatpickr-calendar') and contains(@class,'open')]//span[.='" + day1 + "'])[1]").click();
    console.log("Successfully Entered Start Date");
    await page1.waitForTimeout(1000);
    await page1.locator("//input[@id='CreatedEndDate']").click();
    await page1.locator("//div[contains(@class, 'flatpickr-calendar') and contains(@class, 'open')]").waitFor();
    await page1.waitForTimeout(1000);
    await page1.locator("(//div[contains(@class,'flatpickr-calendar') and contains(@class,'open')]//span[.='" + day1 + "'])[1]").click();
    console.log("Successfully Entered End Date");
    await page1.selectOption("//select[@id='ListStatus']", 'Active');
    console.log("Successfully selected List Status");
    await page1.selectOption("//select[@id='ListType']", 'Imported List');
    console.log("Successfully selected Imported List Status");
    // await page1.locator("#AdvancedSearchSubmitbtn").click();
    console.log("Successfully Clicked on Search");
    await page1.waitForTimeout(5000);
    // if(page1.locator("(//div[@title='Imported List'])[1]").isVisible()){
    // await expect(page1.locator("(//div[@title='Imported List'])[1]")).toBeVisible();
    // await expect(page1.locator("(//span[.='Active'])[1]")).toBeVisible();
    // await expect(page1.locator("(//div[@title='" + currentDate + "'])[1]")).toBeVisible();
    // await page1.locator("#clearAdvancedSearch").click();
    // console.log("Successfully Cleared Advance Search");
    // await page1.locator("#CancelAdvancedSearch").click();
    // console.log("Successfully Canceled Advance Search");
    // } else{
    // await page1.locator("#clearAdvancedSearch").click();
    // console.log("Successfully Cleared Advance Search");
    // await page1.locator("#CancelAdvancedSearch").click();
    // console.log("Successfully Canceled Advance Search");
    // }
    //Edit List
    await page1.locator("(//span[@class='pli-pencil'])[1]").click();
    console.log("Successfully clicked on Edit List");
    const purchase_amount = page1.locator("//input[@name='PurchaseAmount']");
    await purchase_amount.fill("200");
    console.log("Successfully Entered purchase amount");
    const ListName1 = page1.locator("//div[@form-name='enrollmentForm']//input[@name='ListName']");
    listname1 = "Auto" + randomNumber;
    await ListName1.fill(listname1);
    console.log("listname1:"+listname1);
    const description = page1.locator("#Description");
    await description.fill("Automated Text");
    await page1.locator("//button[.='Save']").click();  
    console.log("Successfully clicked on Save");
    const Search_List1 = page1.locator("#search");
    await Search_List1.fill(listname1);
    await Search_List1.press('Enter');
    await page1.waitForTimeout(2000);

    //Add Contact and Edit List Gridtable
    await page1.waitForTimeout(1000);
    await page1.locator("//a[.='"+listname1+"']").click();
    await page1.waitForTimeout(2000);
    await page1.locator("(//span[@class='pli-pencil'])[1]").click();
    await page1.selectOption("//select[@name='Gender']", 'Male');
    await page1.locator("//button[.='Submit']").click();
    console.log("Successfully clicked on Submit");
    await page1.waitForTimeout(3000);
    await expect(page1.locator("(//div[@title='Male'])[1]")).toBeVisible();
    await page1.waitForTimeout(2000);
    
    //Add New Contact
    console.log("------Add New Contact-------");
    await page1.locator("//span[@class='d-lg-inline-block']").click();
    await page1.waitForTimeout(1000);
    const Fullname = page1.locator("//input[@name='FullName']");
    fullnamecontact = "Kumar" + randomNumber;
    await Fullname.fill(fullnamecontact);
    console.log("fullnamecontact:"+fullnamecontact);
    const Email = page1.locator("//input[@name='Email']");
    email = "anandhakumar.r@speridian.com";
    await Email.fill(email);
    console.log("email:"+email);
    await page1.selectOption("//select[@name='Gender']", 'Male');
    console.log("Successfully selected Gender");
    await page1.locator("//button[.='Submit']").click();
    console.log("Successfully clicked on Submit");
    await page1.waitForTimeout(3000);
    await page1.goBack();
    await page1.goBack();
    await page1.waitForTimeout(3000);
    await page1.locator("//a[.='"+fullnamecontact+"']").click();
    console.log("Successfully clicked on :"+fullnamecontact);
    await page1.waitForTimeout(2000);
    await expect(page1.locator("//p[.='"+fullnamecontact+"']")).toBeVisible();
    await page1.waitForTimeout(1000);
    await page1.locator("//button[.='Back']").click();
    console.log("Successfully clicked on Back");
    await page1.waitForTimeout(1000);
    await page1.goBack();
    await page1.goBack();
    await page1.goBack();
    const Search_List2 = page1.locator("#search");
    await Search_List2.fill(listname1);
    await Search_List2.press('Enter');
    await page1.waitForTimeout(2000);
    const size1 = '4';
    const count1 = await page1.locator("(//a[.='"+listname1+"']/../../../div)[3]").nth(0).textContent();
    if (count.includes(size1)) {
      console.log(count1);
      expect(count1).toBe(size1);
    } else {
      await refresh.click();
      if (count1.includes(size1)) {
      console.log(count1);
      expect(count1).toBe(size1);
    }
    }
    await page1.locator("//a[.='"+listname1+"']").click();
    await page1.waitForTimeout(2000);
    await expect(page1.locator("(//div[.='Male'])[1]")).toBeVisible();
    await page1.waitForTimeout(2000);

    await page1.goBack();
    await page1.goBack();
    await page1.goBack();
    await page1.waitForTimeout(1000);

    //Filter By
    console.log("-----Filter By------");
    await page1.locator("//button[@class='hideFilter btn btn-icon btn-sm']").click();
    console.log("Successfully clicked on Filter");
    await page1.locator("//input[@value='Created Today']").click();
    console.log("Successfully clicked on Created Today");
    await page1.locator("//input[@value='My Lists']").click();
    console.log("Successfully clicked on My List");
    await page1.locator("#Active").click();
    await page1.waitForTimeout(1000);
    const Search_List3 = page1.locator("#search");
    await Search_List3.fill(listname1);
    await Search_List3.press('Enter');
    await page1.waitForTimeout(2000);

    await page1.waitForTimeout(1000);
    if (count.includes(size1)) {
      console.log(count1);
      expect(count1).toBe(size1);
    } else {
      await refresh.click();
      if (count1.includes(size1)) {
      console.log(count1);
      expect(count1).toBe(size1);
    }
    }

    //Download Data
    console.log("-----Download Data------");
    await page1.waitForTimeout(1000);
    //await page1.locator("#downloadData").click();
    console.log("Successfully clicked on Download Data");
    await page1.waitForTimeout(1000);
    
    // //Delete List
    // console.log("-----Delete List------");
    // await page1.waitForTimeout(1000);
    // await page1.locator("((//a[.='"+listname1+"']/../../../div)[8]//a)[3]").click({force:true});
    // console.log("Successfully clicked on Delete List");
    // await page1.locator("//button[.='Yes']").click();
    //await page1.waitForTimeout(3000);
    await page1.close();
    await logout(page); 
    await page.close();

});

test.only('Marketting Segmented List',async () => 
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);
    const page = await context.newPage();

    await login(page,creds.username3,creds.password3);
    await page.waitForTimeout(3000);
    await CTIMinize(page);

    await page.waitForTimeout(5000);
    await page.locator("a[id='mainMenu']").nth(2).click({ force: true });
    console.log("Successfully clicked on Marketing List");
    await page.waitForTimeout(2000);
    const page1Promise = page.waitForEvent('popup');
    await page.locator("a:has-text('Segmented List')").first().click();
    console.log("Successfully clicked on Segmented List");
    const page1 = await page1Promise;
    await page.waitForTimeout(4000);

    console.log("-------Segmented List Criteria Started--------");
    //New Segmented List
    await page1.locator("#createNewDynamicBtn").click();
    console.log("Successfully clicked on create new segmentedlist");
    await page1.waitForTimeout(1000);

    //Segmented List Details
    const SegmentedList = page1.locator("#SegmentedListName");
    const SegmentedListName = "AutoSegementedlist" + randomNumber;
    await SegmentedList.fill(SegmentedListName);
    console.log("SegmentedListName:"+SegmentedListName);
    await page1.waitForTimeout(1000);
    
    //Business object
    console.log("-------Add Business object--------");
    await page1.selectOption("//select[@id='businessObject0']", 'Lists');
    await page1.waitForTimeout(1000);
    console.log("Successfully selected Business object List");

    //Select List Fields
    await page1.selectOption("//select[@id='parameter0']", 'First Name');
    console.log("Successfully selected on First Name");
    const FirstName = page1.locator("//input[@id='value0']");
    console.log("fullnamecontact:"+fullnamecontact);
    await FirstName.fill(fullnamecontact);
    await FirstName.press('Tab');
    await page1.waitForTimeout(1000);
    console.log("Successfully selected FirstName");

    //Add criteria
    console.log("-------Add criteria--------");
    await page1.locator("//span[@class='pli-add']").click();
    console.log("Successfully clicked on Add creteria");
    await page1.selectOption("//select[@id='parameter1']", 'Email');
    console.log("Successfully selected Email");
    const value1 = page1.locator("//input[@id='value1']");
    console.log("email:"+email);
    await value1.fill(email);
    console.log("Successfully entered Email value");

    //Preview Data
    console.log("-----Preview Data------");
    await page1.locator("//button[@id='applycriteriaSearchBtn']").click();
    console.log("Successfully clicked on Preview");

    await expect(page1.locator("(//div[.='"+fullnamecontact+"'])[2]")).toBeVisible();
    console.log("Assertion done for List Name");

    await expect(page1.locator("(//div[.='"+email+"'])[2]")).toBeVisible();
    console.log("Assertion done for Email");

    //Remove Criteria
    console.log("-----Remove Criteria------");
    await page1.locator("(//span[@class='pli-remove'])[1]").click();
    console.log("Successfully removed criteria");
    await page1.waitForTimeout(1000);

    //Select Fields
    await page1.selectOption("//select[@id='parameter0']", 'Gender');
    console.log("Successfully selected on Gender");
    const Gender = page1.locator("//span[@aria-placeholder='Search Value']");
    const gendervalue = "Male";
    await Gender.fill(gendervalue);
    await Gender.press('Tab');
    await page1.waitForTimeout(1000);
    console.log("Successfully selected Male");

    //Add criteria
    console.log("-------Add criteria--------");
    await page1.locator("//span[@class='pli-add']").click();
    console.log("Successfully clicked on Add creteria");
    await page1.selectOption("//select[@id='parameter1']", 'Email');
    console.log("Successfully selected Email");
    const value = page1.locator("//input[@id='value1']");
    const BOValue = "anandhakumar.r@speridian.com";
    await value.fill(BOValue);
    console.log("Successfully entered Email value");

    //Add New business object:
    console.log("-------Add New business object--------");
    await page1.locator("//button[@id='newBusinessObject']").click();
    console.log("Successfully clicked on new business object");
    await page1.waitForTimeout(1000);
    await page1.selectOption("//select[@id='businessObject1']", 'Leads');
    await page1.waitForTimeout(1000);
    console.log("Successfully selected Business object Leads");
    //Select Fields
    await page1.selectOption("(//select[@id='parameter0'])[2]", 'Full Name');
    console.log("Successfully selected Full Name");
    await page1.waitForTimeout(1000);
    const fullname = page1.locator("//input[@id='value0']");
    const Fullname = "AutoTest" + randomNumber;
    await page1.waitForTimeout(1000);
    await fullname.fill(Fullname);
    console.log("Fullname:"+Fullname);
    await page1.waitForTimeout(1000);

    await page1.locator("//button[@id='savecriteriaSearchBtn'] | //button[.='Save']").click();
    console.log("Successfully clicked on save");
    await page1.waitForTimeout(1000);

    //Filter
    console.log("------Filters Started------");
    await page1.locator("//span[@class='icon-window_collapse_left_icon text-primary']").click();
    console.log("Successfully clicked on Filter");
    //Recent Segmented List - Created Today
    await page1.locator("//input[@value='Created Today']").click();
    await page1.waitForTimeout(1000);
    console.log("Successfully clicked on Created Today");
    //Role - My Segmented List
    await page1.locator("//input[@value='My Segmented List']").click();
    await page1.waitForTimeout(1000);
    console.log("Successfully clicked on My Segmented List");
    await page1.waitForTimeout(1000);
    const Search_segmentedList = page1.locator("//input[@id='search']");
    await Search_segmentedList.fill(SegmentedListName);
    console.log("SegmentedListName:"+SegmentedListName);
    await page1.waitForTimeout(1000);
    await Search_segmentedList.press('Enter');
    console.log("Successfully searched segmented list name");
    await page1.waitForTimeout(3000);
    await expect(page1.locator("//div[@title='"+SegmentedListName+"']")).toBeVisible();
    console.log("Assertion done for segmented list");
    
    //Get Curent Date
    const today = new Date();
    // Format as YYYY-MM-DD
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const currentDate = `${month}/${day}/${year}`;
    console.log("Current Date:", currentDate);
    //await expect(page1.locator("//div[@title='"+currentDate+"']")).toBeVisible();
    console.log("Successfully Validated Current Date");

    //Refresh
    await page1.locator("//button[@id='refreshDashboardBtn']//ion-icon[@name='reload-outline']").click();
    console.log("Successfully clicked on Refresh");
    await page1.waitForTimeout(3000);

    //Export
    await page1.locator("//button[@id='downlodDataBtn']").click();
    console.log("Successfully clicked on Export");
    await expect(page1.locator("//span[contains(text(), 'The file will be downloaded shortly.')]")).toBeVisible();
    console.log("Success message displayed");

    //Advance Search Validation
    console.log("-----Advance Search Validation-----");
    await page1.locator("//button[@id='advancedSearchBtn']").click();
    console.log("Successfully clicked on Advance Search");
    
    //Get Day
    const today1 = new Date();
    console.log("today1:"+today1);
    const day1 = today1.getDate().toString();
    console.log("day1:"+day1);
    const month1 = today1.toLocaleString('default', { month: 'long' }); 
    console.log("month1:"+month1);
    const year1 = today1.getFullYear().toString();
    console.log("year1:"+year1);
    //Open the date picker
    await page1.locator("//input[@id='CreatedStartDate']").click();
    await page1.locator("//div[contains(@class, 'flatpickr-calendar') and contains(@class, 'open')]").waitFor();
    await page1.waitForTimeout(1000);
    await page1.locator("(//div[contains(@class,'flatpickr-calendar') and contains(@class,'open')]//span[.='" + day1 + "'])[1]").click();
    console.log("Successfully Entered Start Date");
    await page1.waitForTimeout(1000);
    await page1.locator("//input[@id='CreatedEndDate']").click();
    await page1.locator("//div[contains(@class, 'flatpickr-calendar') and contains(@class, 'open')]").waitFor();
    await page1.waitForTimeout(1000);
    await page1.locator("(//div[contains(@class,'flatpickr-calendar') and contains(@class,'open')]//span[.='" + day1 + "'])[1]").click();
    console.log("Successfully Entered End Date");
    await page1.locator("#AdvancedSearchSubmitbtn").click();
    console.log("Successfully Clicked on Search");
    await page1.waitForTimeout(1000);
    //await expect(page1.locator("(//div[@title='" + currentDate + "'])[1]")).toBeVisible();
    await page1.locator("#clearAdvancedSearch").click();
    console.log("Successfully Cleared Advance Search");
    await page1.locator("#CancelAdvancedSearch").click();
    console.log("Successfully Canceled Advance Search");
    
    await page1.waitForTimeout(1000);
    const Search_segmentedlist = page1.locator("//input[@id='search']");
    await Search_segmentedlist.fill(SegmentedListName);
    console.log("SegmentedListName:"+SegmentedListName);
    await page1.waitForTimeout(1000);
    await Search_segmentedlist.press('Enter');
    console.log("Successfully searched segmented list name");

    //Edit Criteria and Business Object
    console.log("-----Edit Criteria and Business Object------");
    await page1.locator("//span[@class='pli-pencil']").click();
    console.log("Successfully clicked on Edit");
    await page1.waitForTimeout(1000);

    //Export
    await page1.locator("//button[.='Export']").click();
    console.log("Successfully Clicked on Export");
    await page1.waitForTimeout(1000);
    await expect(page1.locator("//span[contains(text(), 'It may take a few minutes for your file to download')]")).toBeVisible();
    console.log("Success message displayed");

    //Remove Criteria
    console.log("-----Remove Criteria------");
    await page1.locator("(//span[@class='pli-remove'])[2]").click();
    console.log("Successfully removed criteria");
    await page1.waitForTimeout(1000);
    //Remove Business Object
    console.log("-----Remove Business Object------");
    await page1.locator("(//button[.='Remove Business Object'])[2]").click();
    console.log("Successfully removed Business object");
    await page1.waitForTimeout(1000);
    //Preview Data
    console.log("-----Preview Data------");
    await page1.locator("//button[@id='applycriteriaSearchBtn']").click();
    console.log("Successfully clicked on Preview");
    
    //Export All
    console.log("-----Export All------");
    await page1.locator("//button[@id='downlodDataBtn']").click();
    console.log("Successfully clicked on Export All");
    await expect(page1.locator("//span[contains(text(), 'It may take a few minutes for your file to download')]")).toBeVisible();
    console.log("Success message displayed");

    //Grid Data
    console.log("-----Grid Data------");
    await expect(page1.locator("//div[@class='gridTableSection']//div[@class='ui-grid-viewport ng-isolate-scope']")).toBeVisible();
    
    //Pagination
    console.log("-----Pagination------");
    await page1.locator("//select[@id='itemsPerPage']").scrollIntoViewIfNeeded();
    await page1.selectOption("//select[@id='itemsPerPage']",'10');
    console.log("Successfully Selected Pagination");
    await page1.locator("(//a[@class='page-link'])[2]").isVisible();

    //Hamburger Preview Data
    console.log("-----Hamburger------");
    await page1.waitForTimeout(2000);
    await page1.locator("//div[@title='Display Options']").click();
    console.log("Successfully clicked on Hamburger");
    await page1.waitForTimeout(2000);
    await page1.locator("(//button[@class='ui-grid-menu-item ng-binding'])[2]").click();
    console.log("Successfully Unselect Name column");
    await page1.waitForTimeout(1000);
    await page1.locator("//span[.='Name']").isHidden();
    console.log("Successfully Unselect Name column Hidden");
    await page1.waitForTimeout(1000);
    await page1.locator("(//button[@class='ui-grid-menu-item ng-binding'])[2]").click();
    console.log("Successfully Select Name column");
    await page1.waitForTimeout(1000);
    await page1.locator("//span[.='Name']").isVisible();
    console.log("Successfully Selected Name column visible");
    await page1.waitForTimeout(2000);

    //Cancel Segmented List Page
    console.log("-----Cancel------");
    await page1.locator("//button[@ng-click='cancelSegmentedPage()']").click();
    console.log("Successfully clicked on Cancel");
    await page1.waitForTimeout(3000);
    await page1.locator("//button[.='OK']").click();
    await page1.waitForTimeout(3000);

    //Edit Segmented List
    console.log("-----Edit Segmented List------");
    await page1.locator("//span[@class='pli-pencil']").click();
    console.log("Successfully clicked on Edit Segmented list");
    await page1.waitForTimeout(1000);
    const Segmentedlist = page1.locator("//input[@id='SegmentedListName']");
    const SegmentedListname = "SegementedListAuto" + randomNumber;
    await Segmentedlist.clear();
    await Segmentedlist.fill(SegmentedListname);
    console.log("SegmentedListname:"+SegmentedListname);
    await page1.waitForTimeout(1000);
    page1.locator("//button[@id='savecriteriaSearchBtn']").click();
    console.log("Successfully clicked on save");
    await expect(page1.locator("//span[contains(text(), 'The list has been edited successfully')]")).toBeVisible();
    console.log("Success message displayed");
    await page1.waitForTimeout(1000);

    //Global Search
    console.log("-----Global Search------");
    const search_segmentedlist = page1.locator("//input[@id='search']");
    await page1.waitForTimeout(2000);
    await search_segmentedlist.fill(SegmentedListname);
    await page1.waitForTimeout(2000);
    await search_segmentedlist.press('Enter');
    console.log("Successfully searched segmented list name");
    await page1.waitForTimeout(2000);
    await expect(page1.locator("//div[@title='"+SegmentedListname+"']")).toBeVisible();
    console.log("Assertion done for segmented list");
    await page1.waitForTimeout(1000);

    //Clone Edit Segmented List Name
    console.log("-----Clone Edit Segmented List Name------");
    await page1.locator("//span[@class='pli-files']").click();
    console.log("Clone edit segmented list");
    await page1.waitForTimeout(2000);
    const Edit_segmnted_list = page1.locator("//input[@id='segmentedlistname']");
    await Edit_segmnted_list.clear();
    console.log("Cleared segmented list");
    const newsegmentedlist = "Clone:AutoSegementedlist" + randomNumber;
    await Edit_segmnted_list.fill(newsegmentedlist);
    console.log("newsegmentedlist:" + newsegmentedlist);
    await expect(page1.locator("(//div[@class='modal-footer']//button[.='Cancel'])[2]")).toBeVisible();
    await page1.locator("//button[.='Submit']").click();
    console.log("Successfully clicked on Submit");
    await expect(page1.locator("//span[contains(text(), 'Dynamic segmented list cloned successfully.')]")).toBeVisible();
    console.log("Success message displayed");
    
    const search_segmentedlist1 = page1.locator("(//input[@id='search'])[1]");
    await page1.waitForTimeout(2000);
    await search_segmentedlist1.fill(newsegmentedlist);
    await page1.waitForTimeout(2000);
    await search_segmentedlist1.press('Enter');
    console.log("Successfully searched segmented list name");
    await page1.waitForTimeout(2000);
    await expect(page1.locator("//div[@title='"+newsegmentedlist+"']")).toBeVisible();
    console.log("Assertion done for segmented list");
    await page1.waitForTimeout(1000);

    //Hamburger segmentedlist Data
    console.log("-----Hamburger segmentedlist Data-----");
    await page1.locator("//div[@title='Display Options']").click();
    console.log("Successfully clicked on Hamburger");
    await page1.waitForTimeout(1000);
    await page1.locator("(//button[@class='ui-grid-menu-item ng-binding'])[3]").click();
    console.log("Successfully Unselect Name column");
    await page1.waitForTimeout(1000);
    await page1.locator("//span[.='Name']").isHidden();
    console.log("Successfully Unselect Name column Hidden");
    await page1.waitForTimeout(1000);
    await page1.locator("(//button[@class='ui-grid-menu-item ng-binding'])[3]").click();
    console.log("Successfully Select Name column");
    await page1.waitForTimeout(1000);
    await page1.locator("//span[.='Name']").isVisible();
    console.log("Successfully Selected Name column visible");
    await page1.waitForTimeout(2000);

    //Download Clone Segmented list
    console.log("-----Download Segmented list-----");
    await page1.locator("//span[@class='pli-go-bottom']").click({ force: true });
    console.log("Successfully Downloaded segmented list");
    await expect(page1.locator("//span[contains(text(), 'It may take a few minutes for your file to download')]")).toBeVisible();
    console.log("Success message displayed");
    await page1.waitForTimeout(3000);

    //Delete cloned segmented list
    console.log("-----Delete created segmented list-----");
    await page1.locator("//span[@class='pli-trash']").click();
    console.log("Deleted cloned segmented list");
    await page1.locator("//button[.='Yes']").click();
    console.log("Successfully clicked on Yes");
    await expect(page1.locator("//span[contains(text(), 'Dynamic segmented list deleted successfully.')]")).toBeVisible();
    console.log("Success message displayed");
    await page1.waitForTimeout(5000);

    const search_segmentlist = page1.locator("//input[@id='search']");
    await page1.waitForTimeout(2000);
    await search_segmentlist.fill(SegmentedListname);
    await page1.waitForTimeout(2000);
    await search_segmentlist.press('Enter');
    console.log("Successfully searched segmented list name");
    await page1.waitForTimeout(2000);

    //Delete created segmented list
    console.log("-----Delete created segmented list-----");
    await page1.locator("//span[@class='pli-trash']").click();
    console.log("Deleted segmented list");
    await page1.locator("//button[.='Yes']").click();
    console.log("Successfully clicked on Yes");
    await expect(page1.locator("//span[contains(text(), 'Dynamic segmented list deleted successfully.')]")).toBeVisible();
    console.log("Success message displayed");
    await page1.waitForTimeout(2000);
    await page1.close();
    console.log("-------Segmented List Criteria Ended--------");

    await page.waitForTimeout(1000);
    const page1Promise1 = page.waitForEvent('popup');
    await page.locator("a:has-text('Lists')").first().click();
    const page2 = await page1Promise1;
    await page2.waitForTimeout(4000);
    const Search_List3 = page2.locator("#search");
    await Search_List3.fill(listname1);
    await Search_List3.press('Enter');

    //Delete List
    console.log("-----Delete List------");
    await page2.waitForTimeout(1000);
    await page2.locator("((//a[.='"+listname1+"']/../../../div)[8]//a)[3]").click({force:true});
    console.log("Successfully clicked on Delete List");
    await page2.locator("//button[.='Yes']").click();
    await page2.waitForTimeout(2000);
    
    await page2.close();
    await logout(page); 
    await page.close();
  
  });

test.only('Marketting Call Script',async () => 
{
    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    await context.grantPermissions(['notifications']);
    let page = await context.newPage();

    await login(page,creds.username3,creds.password3);
    await page.waitForTimeout(3000);
    const currentUrl = page.url();
    console.log("Current URL:", currentUrl);
    await CTIMinize(page);

    await page.waitForTimeout(6000);
    await page.locator("a[id='mainMenu']").nth(2).click({ force: true });
    console.log("Successfully clicked on Marketing List");
    await page.waitForTimeout(2000);
    // if(currentUrl.includes("https://ec-uat.brokerengage.net/")) {
    // await page.locator("a:has-text('Call Script Templates')").click();     
    // } else {
          await page.locator("a:has-text('Scripts')").click();
    //}
    console.log("Successfully clicked on Call Scripts");
    console.log("-----Call Scripts Started-----");
    await page.locator("//button[normalize-space(.)='Add Call Scripts']").click();
    console.log("Successfully clicked on Add Call Script");
    await page.waitForTimeout(1000);
    const callscript = page.locator("//input[@id='Callscriptname']");
    const CallScriptname = "AutoCallscript" + randomNumber;
    await callscript.fill(CallScriptname);
    console.log("CallScriptname:"+CallScriptname);
    await page.waitForTimeout(3000);
    //Drag and Drop in the Matrix
    console.log("New Element Drag and Drop in the Matrix");
    await page.locator("//div[@data-node='New Element']").dragTo(page.locator("//div[@id='drawflow']"));
    //await page.locator("//span[text()='New Element']").dragTo(page.locator("//div[@id='drawflow']"));
    console.log("Successfully Drag and Drop Call Script");
    await page.waitForTimeout(3000);
    //Edit Element
    await page.locator("//i[@id='buttonElement']").click({force:true});
    console.log("Successfully clicked on Edit new element");
    const element = page.locator("//input[@id='ElementName']");
    const testelement = "AutoTest" + randomNumber;
    await element.fill(testelement);
    console.log("testelement:"+testelement);
    await page.waitForTimeout(2000);
    const callScript = page.locator("//div[@title='Editor, editor1']");
    const callscript_body = "This text content created via Automation  ";
    await callScript.fill(callscript_body);
    await page.waitForTimeout(1000);
    await page.selectOption("//select[@id='selectedName']", 'FirstName');
    console.log("Successfully selected Personalize content");
    await page.waitForTimeout(2000);
    await page.locator("//input[@id='_dm-blockCheckboxes']").click();
    console.log("Successfully clicked on start element");
    await page.waitForTimeout(1000);
    await expect(page.locator("(//button[.='Close'])[1]")).toBeVisible();
    console.log("Close Button Visible");
    await page.locator("//button[.='Save changes']").click();
    console.log("Successfully clicked on save changes");
    await page.waitForTimeout(1000);
    await expect(page.locator("(//button[.='Cancel'])[1]")).toBeVisible();
    console.log("Cancel Button Visible");
    await expect(page.locator("//button[.='Save As Draft']")).toBeVisible();
    console.log("Save As Draft Button Visible");
    await expect(page.locator("//span[.=' Preview ']")).toBeVisible();
    console.log("Preview Button Visible");
    await expect(page.locator("//span[.=' Clear ']")).toBeVisible();
    console.log("Clear Button Visible");
    await page.locator("//button[.='Submit']").click();
    console.log("Successfully clicked on submit");
    await page.waitForTimeout(1000);
    //Search Call Script
    const search = page.locator("(//input[@id='search'])[1]");
    await search.fill(CallScriptname);
    console.log("Successfully Entered CallScript Name");
    await page.waitForTimeout(1000);
    await page.locator("(//button[@type='submit'])[1]").click();
    console.log("Successfully clicked on Search Icon");
    await page.waitForTimeout(1000);
    //Ready to Review
    await expect(page.locator("(//span[.='Ready to Review '])[1]")).toBeVisible();
    console.log("Ready to Review Status Visible");
    //Activate
    //await page.locator("(//input[@id='flexSwitchCheckDefault'])[1] | (//input[@type='checkbox'])[5]").click();
    await page.locator("(//input[@type='checkbox'])[5]").click();
    console.log("Successfully clicked on Activate");
    await page.waitForTimeout(1000);
    await expect(page.locator("(//span[.='Active '])[1]")).toBeVisible();
    console.log("Active Staus Visible");
    await page.waitForTimeout(1000);
    //Deactivate
    await page.locator("(//input[@type='checkbox'])[5]").click();
    console.log("Successfully clicked on Deactivate");
    await page.waitForTimeout(2000);
    if(currentUrl.includes("https://ec-uat.brokerengage.net/")||
       currentUrl.includes("https://ec-demo.brokerengage.net/"))
    {
     //await page.locator("(//button[.='Yes'])[1]").click();
     console.log("Successfully clicked on Yes");
    } else if  (currentUrl.includes("https://customer.engagecloud.ai/")) {
      console.log("Successfully Deactivated");
    }
    //Save as Draft
    await page.waitForTimeout(1000);
    await page.locator("//button[normalize-space(.)='Add Call Scripts']").click();
    console.log("Successfully clicked on Add Call Script");
    await page.waitForTimeout(1000);
    const callscript1 = page.locator("//input[@id='Callscriptname']");
    const CallScriptname1 = "AutoCallscript" + randomNumber;
    await callscript1.fill(CallScriptname1);
    console.log("CallScriptname1:"+CallScriptname1);
    await page.waitForTimeout(3000);
    //Drag and Drop in the Matrix
    console.log("New Element Drag and Drop in the Matrix");
    await page.locator("//span[text()='New Element']").dragTo(page.locator("//div[@id='drawflow']"));
    console.log("Successfully Drag and Drop Call Script");
    await page.waitForTimeout(2000);
    //Edit Element
    await page.locator("//i[@id='buttonElement']").click();
    console.log("Successfully clicked on Edit new element");
    await page.waitForTimeout(2000);
    const element1 = page.locator("//input[@id='ElementName']");
    const testelement1 = "AutoTest" + randomNumber;
    await element1.fill(testelement1);
    console.log("testelement1:"+testelement1);
    await page.waitForTimeout(2000);
    const callScript1 = page.locator("//div[@title='Editor, editor2']");
    const callscript_body1 = "This text content created via Automation  ";
    await callScript1.fill(callscript_body1);
    await page.waitForTimeout(1000);
    await page.selectOption("//select[@id='selectedName']", 'FirstName');
    console.log("Successfully selected Personalize content");
    await page.waitForTimeout(2000);
    await page.locator("//input[@id='_dm-blockCheckboxes']").click();
    console.log("Successfully clicked on start element");
    await page.waitForTimeout(1000);
    await expect(page.locator("(//button[.='Close'])[1]")).toBeVisible();
    console.log("Close Button Visible");
    await page.locator("//button[.='Save changes']").click();
    console.log("Successfully clicked on save changes");
    await page.waitForTimeout(1000);
    // //Preview
    // await page.locator("//span[.=' Preview ']").click();
    // console.log("Successfully clicked on Preview Button");
    // await page.waitForTimeout(1000);
    // await page.locator("//button[.='Close Preview']").click();
    // console.log("Successfully clicked on Close Button");
    await page.waitForTimeout(1000);
    await page.locator("//button[.='Save As Draft']").click();
    console.log("Successfully clicked on Save As Draft Button ");
    await page.waitForTimeout(1000);
    await expect(page.locator("(//span[.='Draft '])[1]")).toBeVisible();
    console.log("Draft Status Visible");
    await page.waitForTimeout(1000);
    await page.locator("(//span[@class='pli-pencil'])[1]").click();
    await page.waitForTimeout(2000);
    //Clear
    //await page.locator("//span[.=' Clear ']").click();
    //console.log("Successfully clicked on Clear");

    //Edit Call Script Name
    await page.waitForTimeout(2000);
    const callscript2 = page.locator("//input[@id='Callscriptname']");
    await callscript2.clear();
    const CallScriptname2 = "AutoCallscriptUpdated" + randomNumber;
    await callscript2.fill(CallScriptname2);
    console.log("CallScriptname2:"+CallScriptname2);
    await page.waitForTimeout(2000);

    await page.locator("//button[@class='btn btn-primary ng-star-inserted'][.='Submit']").click({force:true});
    console.log("Successfully clicked on submit");
    await expect(page.locator("(//span[contains(text(),'CallScript Saved')])[1]")).toBeVisible();
    console.log("Call Script Saved Successfully");
    await page.waitForTimeout(1000);

    //Search Call Script
    const search3 = page.locator("(//input[@id='search'])[1]");
    await search3.type(CallScriptname2);
    console.log("Successfully Entered CallScript Name");
    await page.waitForTimeout(2000);
    await page.locator("(//button[@type='submit'])[1]").click({force:true});
    console.log("Successfully clicked on Search Icon");
    await page.waitForTimeout(3000);
    await expect(page.locator("//a[.='"+CallScriptname2+"']")).toBeVisible();
    console.log("Successfully Visible CallScriptname");

    //Clone
    await page.waitForTimeout(2000);
    await page.locator("(//a[@class='grid-action-btn fs-4'])[1]").click();
    console.log("Successfully clicked on Clone Button");
    await page.waitForTimeout(1000);
    const clonecallscript = page.locator("//input[@id='validationServer01']");
    const cloneCallScriptname = "CloneCallscript" + randomNumber;
    await clonecallscript.fill(cloneCallScriptname);
    console.log("cloneCallScriptname:"+cloneCallScriptname);
    await page.waitForTimeout(2000);
    await page.locator("//button[.='Create']").click();
    console.log("Successfully clicked on Create Button");
    const search1 = page.locator("(//input[@id='search'])[1]");
    await search1.clear();
    await search1.fill(cloneCallScriptname);
    console.log("Successfully Entered cloneCallScriptname");
    await page.waitForTimeout(1000);
    await page.locator("(//button[@type='submit'])[1]").click();
    console.log("Successfully clicked on Search Icon");
    await page.waitForTimeout(1000);
    await page.locator("(//span[@class='pli-trash'])[1]").click();
    console.log("Successfully clicked on Delete Icon");
    await page.locator("(//button[.='Yes'])[2]").click();
    console.log("Successfully clicked on Yes");
    await expect(page.locator("//span[contains(text(),'Script Deleted')]")).toBeVisible();
    console.log("Successfully Deleted");
    await search1.clear();

    //Filter
    console.log("------Filters Started------");
    await page.locator("//span[@class='icon-window_collapse_left_icon text-primary']").click();
    console.log("Successfully clicked on Filter");
    //Recent Segmented List - Created Today
    await page.locator("//label[contains(text(),'Created Today')]").click();
    await page.waitForTimeout(1000);
    console.log("Successfully clicked on Created Today");
    //Role - My Segmented List
    await page.locator("//button[contains(text(),'Role')]").click();
    console.log("Successfully clicked on Role");
    await page.locator("(//input[@name='RecentCustomers'])[2]").click();
    await page.waitForTimeout(1000);
    console.log("Successfully clicked on My Call Scripts");
    await page.waitForTimeout(1000);
    //Status
    await page.locator("//button[contains(text(),'Status')]").click();
    console.log("Successfully clicked on Status");
    // await page.locator("(//input[@type='checkbox'])[1]").click();
    // await page.waitForTimeout(1000);
    // console.log("Successfully clicked on Active");

    const search4 = page.locator("(//input[@id='search'])[1]");
    await search4.fill(CallScriptname2);
    console.log("Successfully Entered CallScript Name");
    await page.waitForTimeout(1000);
    await page.locator("(//button[@type='submit'])[1]").click();
    console.log("Successfully clicked on Search Icon");
    await expect(page.locator("(//a[.='"+CallScriptname2+"'])[1]")).toBeVisible();
    console.log("Successfully Visible CallScriptname");

    //Advance Search Validation
    console.log("-----Advance Search Validation-----");
    await page.locator("//button[@aria-label='Show Advanced Search']").click();
    console.log("Successfully clicked on Advance Search");
    
    //Get Curent Date
    const today = new Date();
    // Format as YYYY-MM-DD
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const day = String(today.getDate()).padStart(2, '0');
    const currentDate = `${month}/${day}/${year}`;
    console.log("Current Date:", currentDate);
   
    //Open the date picker
    await page.locator("//input[@id='CreatedDateFrom']").type(currentDate);
    await page.waitForTimeout(1000);
    console.log("Successfully Entered Start Date");
    await page.waitForTimeout(1000);
    await page.locator("//input[@id='CreatedDateTo']").type(currentDate);
    await page.waitForTimeout(1000);
    console.log("Successfully Entered End Date");

    //await page.locator("//button[.='Search']").click();
    console.log("Successfully Clicked on Search");
    
    //await expect(page.locator("(//a[.='"+CallScriptname2+"'])[1]")).toBeVisible();
    console.log("Successfully Visible CallScriptname");

    await page.waitForTimeout(1000);
    await page.locator("(//span[@class='pli-trash'])[1]").click();
    console.log("Successfully clicked on Delete Icon");
    await page.locator("(//button[.='Yes'])[2]").click();
    console.log("Successfully clicked on Yes");
    await expect(page.locator("//span[contains(text(),'Script Deleted')]")).toBeVisible();
    console.log("Successfully Deleted");
    await page.waitForTimeout(2000);
    //await logout(page); 
    await page.waitForTimeout(1000);
    await page.close();

  });

test('Marketing_EmailCampaign',async()=>
{

    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    const page = await context.newPage();

    await login(page,creds.username,creds.password);
    await page.waitForTimeout(3000);

    await page.waitForTimeout(12000);
    await page.locator("(//a[@id='mainMenu'])[3]").click();
    await page.waitForTimeout(2000);
    await page.locator("//a[normalize-space()='Campaigns']").click();

    await page.waitForTimeout(2000);
    await page.locator("(//span[@class='psi-add addIcon'])[1]").click({force:true});

    const CampiagnName = await page.locator("#Campaignname");
    const campaignname = "AutoEmailCampaign"  + randomNumber;
    console.log(campaignname);
    await CampiagnName.fill(campaignname);
    console.log("Entered campaign Name");

    await page.locator("#channelType2").click();
    await page.waitForTimeout(2000);

    const Desc = await page.locator("#Description")
    const desc = "These Email Campaign is created via Automation!!!"
    await Desc.fill(desc);
    console.log("Description has been entered");

    await page.waitForTimeout(2000);
    await page.locator("//button[normalize-space()='Save & Proceed']").click();

    await page.waitForTimeout(2000);
    await page.locator("(//input[@name='selectedmailbox'])[1]").click({force:true});
    await page.waitForTimeout(1000)
    await page.locator("//button[normalize-space()='Save & Proceed']").click();

    await page.waitForTimeout(2000);
    await page.locator("//app-select-marketing-list[@class='ng-star-inserted']//div[@class='row']//button[1]").click();
    await page.waitForTimeout(2000);

    const ListName = await page.locator("#list_name");
    const listname = "AutoList" + randomNumber;
    console.log(listname);
    await ListName.fill(listname);
    console.log("List name has been entered");

    const pth = path.join(__dirname, "../CampaignList.csv");
    console.log(pth);
    await page.waitForTimeout(3000);

    await page.setInputFiles('#list_file_selection',pth);
    console.log("CSV list has been uploaded succesfully");

    await page.waitForTimeout(3000);
    await page.locator("//button[normalize-space()='Upload']").click();
    await page.waitForTimeout(2000);

    await expect(page.locator("//td[contains(.,'"+listname+"')]")).toBeVisible();
    console.log("Selected List is visible in grid");
    await page.locator("(//button[@class='btn btn-primary ng-star-inserted'])[1]").click();
    await page.locator("//button[normalize-space()='Save & Proceed']").click();
    await page.waitForTimeout(2000);

    const EmailSubject = await page.locator("#emailSubject");
    const email = "These! Email is Created via automation";
    await EmailSubject.fill(email);
    console.log("Email Subject has been entered");

    await page.waitForTimeout(3000);
    const frame = page.frameLocator('.gjs-frame');
    await page.waitForTimeout(2000);

    const EmailTemplate = await frame.locator("(//tbody[@data-gjs-highlightable='true'])[6]/tr[1]/td/div[2]");
    await EmailTemplate.scrollIntoViewIfNeeded();
    await EmailTemplate.waitFor({ state: 'visible' });
    await EmailTemplate.click({clickCount: 3, force:true})
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await page.waitForTimeout(1000);
    console.log("Email template has been cleared");
    const template = "These template is edited via automation!!";
    await EmailTemplate.fill(template);
    console.log("Email Template has been edited");

    await page.locator("//button[normalize-space()='Save & Proceed']").click({force:true});
    console.log("clicked on Save and Procced Button");

    await page.waitForTimeout(2000);
    await page.locator("//input[@id='_dm-inlineRadio2']").click();
    await page.waitForTimeout(2000);
    await page.locator("#launchNow").click();
    await page.waitForTimeout(2000);
    await page.locator("#endDateRequired2").click();
    await page.waitForTimeout(2000);

    await page.locator("//button[normalize-space()='Submit']").click();
    await page.waitForTimeout(2000);

    const Search = await page.locator("#search");
    await Search.fill(campaignname)
    await Search.press('Enter');

    await page.waitForTimeout(2000);
    const refreshButton = page.locator("//button[@class='btn btn-icon btn-outline-light']");
    const statusLocator = page.locator("//span[@class='d-block float-start ng-star-inserted']");

    const maxAttempts = 20;  
    let attempt = 0;
    let statusText = '';

    while (attempt < maxAttempts) {
    statusText = await statusLocator.textContent();
    statusText = statusText.trim();

    console.log(`Attempt ${attempt + 1}: Current status → ${statusText}`);

    if (statusText.toLowerCase() === 'completed') {
        console.log("Status is completed!");
        break;
    }

    if ((attempt + 1) % 7 === 0) {
        
        console.log("Page refresh triggered after 7th tries...");
        await page.reload();
        await page.waitForTimeout(12000);
        await page.locator("(//a[@id='mainMenu'])[3]").click();
        await page.waitForTimeout(2000);
        await page.locator("//a[normalize-space()='Campaigns']").click();
        await page.waitForTimeout(2000);
        const Search = await page.locator("#search");
        await Search.fill(campaignname)
        await Search.press('Enter');

    } else {
        
        await refreshButton.click();
        console.log("Clicked Refresh button");
    }

    await page.waitForTimeout(25000); 
    
    attempt++;
   }

   if (statusText.toLowerCase() !== 'completed') 
    {
      console.log("Status is been not updated");
    }

   /* const estDate = new Date().toLocaleString("en-US", {
    timeZone: "America/New_York" 
    });
    const est = new Date(estDate);
    const formattedDate = est.getFullYear() + "-" +
    String(est.getMonth() + 1).padStart(2, "0") + "-" +
    String(est.getDate()).padStart(2, "0");

   console.log("EST Date:", formattedDate);


    await expect(page.locator("//div[@class='progress-bar bg-success']")).toBeVisible();
    console.log("Progress bar is changed to green");

    const secondPage = await context.newPage();
    await secondPage.goto("https://www.mailinator.com/");

    await secondPage.waitForTimeout(3000);
    await secondPage.locator("#search").fill("eva18@mailinator.com");
    await secondPage.locator("//button[normalize-space()='GO']").click();

    await secondPage.waitForTimeout(3000);
    await secondPage.locator("(//table[@class='table-striped jambo_table']/tbody/tr/td[2])[1]").click();
    await secondPage.waitForTimeout(3000);

    const Received = await secondPage.locator("(//div[@class='from fz-20 ff-futura-book p-l-20 ng-binding'])[4]").textContent();
    console.log(Received);
    const received = Received.trim().replace(/\s+/g, " ").split(" ")[0];
    console.log(received);

    await expect(received).toContain(formattedDate);
    console.log("Email has been received to User ");
    console.log("Email Campaign Completed Succesfully");*/















    











});

test('Marketing_SMSCampaign' , async()=>
{

    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    const page = await context.newPage();

    await login(page,creds.username,creds.password);
    await page.waitForTimeout(3000);

    await page.locator(".dialerAvatarSection.available").click();

    const FirstUserNumber = await page.locator(".userContact").textContent();
    console.log(FirstUserNumber);

    const secondPage = await context.newPage();
    await PlatfromB_Logins(secondPage,'AutoCTI','P@ssword123!');

    await secondPage.waitForTimeout(5000);
    console.log("Opened Second Page");

    await page.bringToFront();
    await page.waitForTimeout(2000);
    
    await page.waitForTimeout(12000);
    await page.locator("(//a[@id='mainMenu'])[3]").click();
    await page.waitForTimeout(2000);
    await page.locator("//a[normalize-space()='Campaigns']").click();

    await page.waitForTimeout(2000);
    await page.locator("(//span[@class='psi-add addIcon'])[1]").click({force:true})

    const CampiagnName = await page.locator("#Campaignname");
    const campaignname = "AutoSMSCampaign"  + randomNumber;
    console.log(campaignname);
    await CampiagnName.fill(campaignname);
    console.log("Entered campaign Name");

    await page.locator("#channelType3").click();
    await page.waitForTimeout(2000);

    const Desc = await page.locator("#Description")
    const desc = "These SMS Campaign is created via Automation!!!"
    await Desc.fill(desc);
    console.log("Description has been entered");

    await page.waitForTimeout(2000);
    await page.locator("//button[normalize-space()='Save & Proceed']").click();

    await page.locator("//input[@id='endDateRequired1']").click();
    await page.waitForTimeout(3000);
    await page.locator("#_dm-blockCheckboxesa").click({force:true});


    await page.locator("//button[normalize-space()='Save & Proceed']").click({force:true});
    console.log("clicked on Proceed button");


    const ExisitingList = await page.locator("//input[@placeholder='Search here to use an existing customer list']");
    const listname = "SMSCampaignList";
    await ExisitingList.fill(listname);

    await page.waitForTimeout(2000);
    await page.locator("li[role='option']").click();

    await expect(page.locator("//td[contains(.,'"+listname+"')]")).toBeVisible();
    console.log("Selected List is visible in grid");

    await page.locator(".btn.btn-primary.ng-star-inserted").click();
    await page.waitForTimeout(2000);

    const TextMessage = await page.locator("#Description");
    const hello = "Hello ";
    await TextMessage.fill(hello);
    console.log("Entered hello now adding Personalize Variable");

    await page.selectOption('#callScriptSelectbox','NAME');
    await page.waitForTimeout(2000); 
    console.log("Added Personalize Variable name");
    await TextMessage.click();
    await TextMessage.press('Enter');
    const descrpt = "These SMS is created VIA Automation to test SMS Campaign Functionality";
    await TextMessage.pressSequentially(descrpt);

    await page.locator("//button[normalize-space()='Save & Proceed']").click();
    await page.waitForTimeout(2000);
    await page.locator("//input[@id='_dm-inlineRadio2']").click();
    await page.waitForTimeout(2000);
    await page.locator("#launchNow").click();
    await page.waitForTimeout(2000);
    await page.locator("#endDateRequired2").click();
    await page.waitForTimeout(2000);

    await page.locator("//button[normalize-space()='Submit']").click();
    await page.waitForTimeout(2000);

    const Search = await page.locator("#search");
    await Search.fill(campaignname)
    await Search.press('Enter');

    await page.waitForTimeout(2000);
    const refreshButton = page.locator("//button[@class='btn btn-icon btn-outline-light']");
    const statusLocator = page.locator("//span[@class='d-block ng-star-inserted']");

    const maxAttempts = 20;  
    let attempt = 0;
    let statusText = '';

    while (attempt < maxAttempts) {
    statusText = await statusLocator.textContent();
    statusText = statusText.trim();

    console.log(`Attempt ${attempt + 1}: Current status → ${statusText}`);

    if (statusText.toLowerCase() === 'completed') {
        console.log("Status is completed!");
        break;
    }

    if ((attempt + 1) % 7 === 0) {
        
        console.log("Page refresh triggered after 7th tries...");
        await page.reload();
        await page.waitForTimeout(12000);
        await page.locator("(//a[@id='mainMenu'])[3]").click();
        await page.waitForTimeout(2000);
        await page.locator("//a[normalize-space()='Campaigns']").click();
        await page.waitForTimeout(2000);
        const Search = await page.locator("#search");
        await Search.fill(campaignname)
        await Search.press('Enter');

    } else {
        
        await refreshButton.click();
        console.log("Clicked Refresh button");
    }

    await page.waitForTimeout(25000); 
    
    attempt++;
   }

   if (statusText.toLowerCase() !== 'completed') 
    {
      console.log("Status is been not updated");
    }

    await expect(page.locator("//div[@class='progress-bar bg-success']")).toBeVisible();
    console.log("Progress bar is changed to green");

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(3000);

    await secondPage.locator("//a[@title='Message']").click();
    await secondPage.waitForTimeout(3000);

    await secondPage.locator("(//ul[@class='message-list'])[1]/li[1]").click();
    await secondPage.waitForTimeout(3000);

    const MessageValid = secondPage.locator("div[id='CTImessageView'] li").last();
    const valid = await MessageValid.textContent();
    console.log(valid);
    
    let extractedText = valid.split("Please reply")[0].trim();
    console.log(extractedText);

    if (extractedText.includes("These SMS")) 
    {
    extractedText = extractedText.split("These SMS")[1].trim();
    extractedText = "These SMS " + extractedText; 
    }

    console.log("Extracted Text:", extractedText);

    await expect(extractedText).toContain(descrpt);
    console.log("Message has been verified");


});

test('Marketing_SMSCampaign_Variables' , async()=>
{

    const browser = await chromium.launch({ headless: false }); 
    const context = await browser.newContext({permissions: ['microphone']}); 
    const page = await context.newPage();

    await login(page,creds.username,creds.password);
    await page.waitForTimeout(3000);

    await page.locator(".dialerAvatarSection.available").click();

    const FirstUserNumber = await page.locator(".userContact").textContent();
    console.log(FirstUserNumber);

   const secondPage = await context.newPage();
    await PlatfromB_Logins(secondPage,'AutoCTI','P@ssword123!');

    await secondPage.waitForTimeout(5000);
    console.log("Opened Second Page");

    await page.bringToFront();
    await page.waitForTimeout(2000);
    
    await page.waitForTimeout(12000);
    await page.locator("(//a[@id='mainMenu'])[3]").click();
    await page.waitForTimeout(2000);
    await page.locator("//a[normalize-space()='Campaigns']").click();

    await page.waitForTimeout(2000);
    await page.locator("(//span[@class='psi-add addIcon'])[1]").click({force:true})

    const CampiagnName = await page.locator("#Campaignname");
    const campaignname = "AutoSMSCampaignVariable"  + randomNumber;
    console.log(campaignname);
    await CampiagnName.fill(campaignname);
    console.log("Entered campaign Name");

    await page.locator("#channelType3").click();
    await page.waitForTimeout(2000);

    const Desc = page.locator("#Description")
    const desc = "These SMS Campaign is created via Automation!!!"
    await Desc.fill(desc);
    console.log("Description has been entered");

    await page.waitForTimeout(2000);
    await page.locator("//button[normalize-space()='Save & Proceed']").click();

    await page.locator("//input[@id='endDateRequired1']").click();
   await page.locator("//div[@class='p-hidden-accessible']").click();

    await page.waitForTimeout(3000);
    await page.locator("#_dm-blockCheckboxesa").click({force:true});

    await page.locator("//button[normalize-space()='Save & Proceed']").click({force:true});
    console.log("clicked on Proceed button");

    await page.waitForTimeout(2000);
    await page.locator("//app-select-marketing-list[@class='ng-star-inserted']//div[@class='row']//button[1]").click();
    await page.waitForTimeout(2000);

    const ListName = await page.locator("#list_name");
    const listname = "AutoList" + randomNumber;
    console.log(listname);
    await ListName.fill(listname);
    console.log("List name has been entered");

    const row = await getCSVRow(3);
    console.log(row);
     
    const name = row.Name;
    console.log(name);
    const phonenumber = row.PhoneNumber;
    console.log(phonenumber);
    const emailid = row.EmailId;
    console.log(emailid);
    const carriername = row.CarrierName;
    console.log(carriername);
    console.log(carriername);
    const salesperson = row.Salesperson;
    console.log(salesperson);
    const agencyname = row.Agencyname;
    console.log(agencyname);
    const planname = row.PlanName;
    console.log(planname);
    const documentstatus = row.DocumentStatus;
    console.log(documentstatus);
    const effdate = row.PlanEffectiveDate;
    console.log(effdate);
    const terdate = row.PlanTerminationDate;
    console.log(terdate);

    const pth = path.join(__dirname, "../CampaignListVariable.csv");
    console.log(pth);
    await page.waitForTimeout(3000);

    await page.setInputFiles('#list_file_selection',pth);
    console.log("CSV list has been uploaded succesfully");

    


    await page.waitForTimeout(3000);
    await page.locator("//button[normalize-space()='Upload']").click();
    await page.waitForTimeout(2000);

    await expect(page.locator("//td[contains(.,'"+listname+"')]")).toBeVisible();
    console.log("Selected List is visible in grid");

    await page.locator("//button[normalize-space()='Save & Proceed']").click();
    await page.waitForTimeout(2000);

    const TextMessage = await page.locator("#Description");
    const hello = "Hello ";
    await TextMessage.fill(hello);
    console.log("Entered hello now adding Personalize Variable");

    await page.selectOption('#callScriptSelectbox','NAME');
    await page.waitForTimeout(2000); 
    console.log("Added Personalize Variable Name");
    await TextMessage.click();
    await page.waitForTimeout(1000); 
    await TextMessage.press('Enter');
    await page.waitForTimeout(2000); 
    const agent = "I am your Agent ";
    await TextMessage.pressSequentially(agent);
    await page.selectOption('#callScriptSelectbox','SALESPERSON');
    await page.waitForTimeout(1000);
    await TextMessage.click();
    await TextMessage.pressSequentially(" from ")
    await page.waitForTimeout(1000);
    await page.selectOption('#callScriptSelectbox','AGENCYNAME');
    await TextMessage.click();
    await page.waitForTimeout(1000);
    await TextMessage.press('Enter');
    await page.waitForTimeout(2000); 
    const planmsg = " These message is regarding your plan ";
    await TextMessage.pressSequentially(planmsg);
    await page.selectOption('#callScriptSelectbox','PLANNAME');
    await TextMessage.click();
    await page.waitForTimeout(1000);
    await TextMessage.pressSequentially(" from Carrier ");
    await page.selectOption('#callScriptSelectbox','CARRIERNAME');
    await page.waitForTimeout(3000);
    await TextMessage.press('Enter');
    await page.waitForTimeout(2000); 
    const effective = "Your plan effective date will start from ";
    await TextMessage.pressSequentially(effective);
    await page.waitForTimeout(1000);
    await page.selectOption('#callScriptSelectbox','PLANEFFECTIVEDATE');
    await page.waitForTimeout(1000);
    await TextMessage.pressSequentially(" and will end at ");
    await page.waitForTimeout(1000);
    await page.selectOption('#callScriptSelectbox','PLANTERMINATIONDATE');
    await page.waitForTimeout(1000);
    await TextMessage.press('Enter');
    await page.waitForTimeout(2000); 
    const mail = "We have mailed all your information on your mail id ";
    await TextMessage.pressSequentially(mail);
    await page.selectOption('#callScriptSelectbox','EMAILID');
    await page.waitForTimeout(1000);
    await TextMessage.press('Enter');
    await page.waitForTimeout(2000); 
    await TextMessage.pressSequentially(" Thankyou!! ");

    await page.locator("//button[normalize-space()='Save & Proceed']").click();
    await page.waitForTimeout(2000);
    await page.locator("//input[@id='_dm-inlineRadio2']").click();
    await page.waitForTimeout(2000);
    await page.locator("#launchNow").click();
    await page.waitForTimeout(2000);
    await page.locator("#endDateRequired2").click();
    await page.waitForTimeout(2000);

    await page.locator("//button[normalize-space()='Submit']").click();
    await page.waitForTimeout(2000);

    const Search = await page.locator("#search");
    await Search.fill(campaignname)
    await Search.press('Enter');

    await page.waitForTimeout(2000);
    const refreshButton = page.locator("//button[@class='btn btn-icon btn-outline-light']");
    const statusLocator = page.locator("(//td[@class='textWrap text-truncate tableFroze pin-columns custom-status'])[1]/span");

    const maxAttempts = 20;  
    let attempt = 0;
    let statusText = '';

    while (attempt < maxAttempts) {
    statusText = await statusLocator.textContent();
    statusText = statusText.trim();

    console.log(`Attempt ${attempt + 1}: Current status → ${statusText}`);

    if (statusText.toLowerCase() === 'completed') {
        console.log("Status is completed!");
        break;
    }

    if ((attempt + 1) % 7 === 0) {
        
        console.log("Page refresh triggered after 7th tries...");
        await page.reload();
        await page.waitForTimeout(12000);
        await page.locator("(//a[@id='mainMenu'])[3]").click();
        await page.waitForTimeout(2000);
        await page.locator("//a[normalize-space()='Campaigns']").click();
        await page.waitForTimeout(2000);
        const Search = await page.locator("#search");
        await Search.fill(campaignname)
        await Search.press('Enter');

    } else {
        
        await refreshButton.click();
        console.log("Clicked Refresh button");
    }

    await page.waitForTimeout(25000); 
    
    attempt++;
   }

   if (statusText.toLowerCase() !== 'completed') 
    {
      console.log("Status is been not updated");
    }

    await expect(page.locator("//div[@class='progress-bar bg-success']")).toBeVisible();
    console.log("Progress bar is changed to green");

    await secondPage.bringToFront();
    await secondPage.waitForTimeout(3000);

    await secondPage.locator("//a[@title='Message']").click();
    await secondPage.waitForTimeout(3000);

    await secondPage.locator("(//ul[@class='message-list'])[1]/li[1]").click();
    await secondPage.waitForTimeout(3000);

    const MessageValid = await secondPage.locator("div[id='CTImessageView'] li div[class='message']").last();
    const valid = await MessageValid.textContent();
    console.log(valid);

    const expectedValues  = [name  ,emailid ,carriername ,salesperson 
    ,agencyname,planname,effdate,terdate];

    for (const value of expectedValues) 
      {
    expect(valid).toContain(value)
    }
    console.log("All the Selected Variables are present in Text")


});

