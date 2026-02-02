const { test, expect ,page} = require('@playwright/test');
 const { login, logout,CTIMinize } = require('./helpers/PlatfromC_Login.js');
 const { chromium } = require('@playwright/test');
 

 
test.only('CE_Login_Logout',async({page})=>
{  
 
    await login(page);
    await page.waitForTimeout(5000);
    await CTIMinize(page);
    await logout(page);

});

test('MultipleBrowser',async(url)=>
    {  
        
     
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext(); // Shared session

  const page1 = await context.newPage(); // Tab 1
  await page1.goto(url);

  const page2 = await context.newPage(); // Tab 2
  await page2.goto(url);
      
    
    });
    
    






