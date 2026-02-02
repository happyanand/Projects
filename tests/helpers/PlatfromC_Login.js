const { test, expect ,page} = require('@playwright/test');
const { config } = require('exceljs');
const { chromium } = require('playwright');
const configg = require('../helpers/config.json');

const env = process.env.ENV || 'uat';   // default = qa
const creds = configg[env]; 

async function login(page,username,password)
{

      await page.goto(creds.baseUrl);
      console.log(await page.title());
      const Username = await page.locator("input[name='username']");
      const Password =await page.locator("input[name='password']") ;
      await expect(page).toHaveTitle("Sign-in");
      await Username.fill(username);
      await Password.fill(password);
      await page.locator("button[type='submit']").click({ force: true });  
      const checkUserLoginLocator = page.locator('//button[.="Yes"]',{state:'visible'});
      //const checkUserLoginLocator = page.locator('.btn.btn-primary.btn-default.green.ng-binding.ng-scope',{state:'visible'});
      await page.waitForTimeout(30000);
    try {

      const isVisible = await checkUserLoginLocator.isVisible();
      
      if (isVisible) {

        await checkUserLoginLocator.click({ force: true });
        console.log('✅ You currently have an active session on another device. Deactivated the other session!');
      } else {
        console.log('✅ Login is successful.');
      }
    } 


    catch (e) {
      if (e.message.includes('No node found')) {
        console.log('✅ Element not found — no active session, login successful.');
      } else {
        console.log('❌ Application login inaccurate. Details:', e.message);
      }
  
    }
   
}

async function logout(page)
{
  await page.waitForTimeout(2000);
  const user = await page.locator("button[aria-label='User dropdown']");
  await user.waitFor({ state: 'visible' });
  await user.click({force:true});
  console.log("Clicked on USer for logout");
  
  await page.waitForTimeout(3000);
  const logout = page.locator("i[class='pli-unlock fs-5 me-2']")
  await logout.waitFor({ state: 'visible' });
  console.log("Clicked on Signout Button");

}
async function CTIMinize(page)
{
    try {
        const ctiPad = page.locator("div[class='voice-call-dial-pad']");
        const isVisible = await ctiPad.isVisible();
    
        if (isVisible) {
          // Replace below XPath with the correct one for the minimize icon
          await page.locator("a[class='fa fa-minus right-al']").click({force:true});
          console.log('CTI Icon is Minimized');
        } else {
          console.log(' User does not have CTI Login');
        }
    
      } catch (error) {
        console.log(' User does not have CTI Login and login is successful');
      }
    
      await page.waitForTimeout(3000); // optional wait
    
}

async function PlatfromB_Logins(page,username, password) {
  await page.goto('https://mme.benefitalign.com/mme/#/login');
  console.log(await page.title());
  await page.waitForTimeout(5000);
  const Username = await page.locator("#user-name");
  const Password =await page.locator("#password") ;
  // await expect(page).toHaveTitle("Sign-in");
  await Username.fill(username);
  await Password.fill(password);
  await page.locator("#form-validation-button").click({ force: true });;

  const checkUserLoginLocator = page.locator("button[class='positive md-button md-ink-ripple'] span[class='ng-binding ng-scope']",{state:'visible'});
  //const checkUserLoginLocator = page.locator("//button[.='Yes']",{state:'visible'});
  await page.waitForTimeout(4000);
try {

  const isVisible = await checkUserLoginLocator.isVisible();
  
  if (isVisible) {

    await checkUserLoginLocator.click({ force: true });
    console.log('✅ You currently have an active session on another device. Deactivated the other session!');
  } else {
    console.log('✅ Login is successful.');
  }
} 

catch (e) {
  if (e.message.includes('No node found')) {
    console.log('✅ Element not found — no active session, login successful.');
  } else {
    console.log('❌ Application login inaccurate. Details:', e.message);
  }

}

  
}

async function PlayfromB_logout(page)
{
    const locator = page.locator("(//button[contains(@class,'voice-call-green-button-small fa fa-phone voice-decline')])[1]");
    if (await locator.isVisible()) {
      console.log('Element is visible');
      await locator.click();
    } else {
      // Element is not visible
      console.log('Element is not visible');
    }
    await page.waitForTimeout(1000);
    await page.locator("//a[@class='fa fa-minus right-al']").click();
    await page.waitForTimeout(1000);
    await page.locator("//a[@class='nav-link dropdown-toggle']").click({ force: true });
    console.log("Clicked on USer for logout");
    await page.locator("(//a[contains(.,'Log Out')])[1]").click({ force: true });
    console.log("Clicked on Signout Button");
    await page.waitForTimeout(3000);
    await page.close();
}


module.exports={login,logout,CTIMinize,PlatfromB_Logins,PlayfromB_logout};