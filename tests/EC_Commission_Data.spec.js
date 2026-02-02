const ExcelJS =require('exceljs');
const { test} = require('@playwright/test');
const path = require("node:path");
const fs = require('fs');


test('Commission_Data' , async({page})=>
{
    await page.goto('https://ops360.benefitalign.com/');
    await page.waitForTimeout(4000);

    await page.locator("#emailorphone").fill("TC.commissions");
    await page.locator("#password").fill("P@ssword123!");

    await page.waitForTimeout(3000);
    await page.locator("button[type='submit']").click({force:true});
    await page.waitForTimeout(8000);

    await page.locator("#react-burger-menu-btn").click();
    await page.waitForTimeout(3000);
    await page.locator("div[id='hamburger'] a:nth-child(6)").click();

    await page.waitForTimeout(3000);
    await page.locator("(//a[@class='accordion-button collapsed'])[2]").click();
    await page.waitForTimeout(3000);

    const filePath  = path.join(__dirname, "../Carrier_Data_Prod.xlsx");
    console.log(filePath);
    const workbook = fs.existsSync(filePath)? await new ExcelJS.Workbook().xlsx.readFile(filePath): new ExcelJS.Workbook();

    const carriers = ['AETNA','AFLAC','ALLIANT','AMBETTER','AMERIHEALTH CARITAS','ANTHEM BCBS','ARGUS','ASCENSION',
        'BCBS AZ','BCBS IL','BCBS MT','BCBS NC','BCBS NM','BCBS OK','BCBS SC','BCBS TN','BCBS TX','BLUE SHIELD CA'
       ,'BRIDGESPAN','CAPITAL BLUE','CARESOURCE','CCHP WI','CHRISTUS','CIGNA','HEALTH ALLIANCE','HEALTH NET','LA CARE','MCLAREN'
       ,'MD LIVE','MEDICA','NATIONAL GENERAL','MOLINA','OPTIMA HEALTH','OSCAR','PRIORITY HEALTH','REGENCE BLUE','SCOTT AND WHITE','U OF UTAH','UHC','VHP'];
    const month = 'June';
    console.log("Fetching Data for Month:-"+month)


    await page.selectOption("div[id='carrierActuals'] div select", month);
    await page.waitForTimeout(2000);
    await page.locator("//tbody[1]/tr[1]/td[2]/span[1]/button[1]").nth(0).click({force:true});
    await page.waitForTimeout(3000);
    
        for (const carrierName of carriers) {
        try {
            
            const input = page.locator("//div[@id='carrierActuals']//div//input[@id='carrier-autocomplete']"); 
            await input.fill(carrierName);
            await page.keyboard.press('ArrowDown');
            await page.keyboard.press('Enter');
            await page.waitForTimeout(8000);

            const tableHeader = await page.$$eval("(//table[@class='MuiTable-root MuiTable-stickyHeader css-12d1aif'])[2]/tbody/tr[2]/td/div/div/div/table/thead", ths =>
              Array.from(ths).slice(0, 3).map(th =>
              th.innerText.replace(/[\u2191\u2193\u2195↕️]+/g, '').trim()
             )
             );

            try {
                await page.waitForSelector("(//table[@class='MuiTable-root MuiTable-stickyHeader css-12d1aif'])[2]/tbody/tr[2]/td/div/div/div/table/tbody", { timeout: 5000 });
            } catch (err) {
                console.log(` No table found for carrier: ${carrierName}. Skipping...`);
                 await page.locator("//div[@role='button']//*[name()='svg']").click({force:true});
                await page.waitForTimeout(5000);
                continue; 
            }
           const tableData = await page.$$eval("(//table[@class='MuiTable-root MuiTable-stickyHeader css-12d1aif'])[2]/tbody/tr[2]/td/div/div/div/table/tbody/tr", rows =>
                       rows.map(row => {
                       const cells = Array.from(row.querySelectorAll('td'));
                       return cells.slice(0, 6).map(cell =>
                       cell.innerText.replace(/[\n\r]+/g, ' ').replace(/\s+/g, ' ').trim()
            );
            })
            );


            // Skip if no actual data
            if (!tableData || tableData.length === 0 || tableData.every(row => row.every(cell => cell === ''))) {       
                console.log(` No data for carrier: ${carrierName}. Skipping...`);
                continue;
            }
            let sheet = workbook.getWorksheet(carrierName);
            let rowIndex = 1;   
            const now = new Date();
            const fetchedTime = now.toLocaleString(); 

           if (!sheet) {
                sheet = workbook.addWorksheet(carrierName);
                rowIndex = 1;
           }
           else {
             const lastRowNum = sheet.actualRowCount; 
             rowIndex = lastRowNum + 1;               
             sheet.getRow(rowIndex++);                
             sheet.getRow(rowIndex++);               
            }

            sheet.mergeCells(`A${rowIndex}:F${rowIndex}`);
            sheet.getCell(`A${rowIndex}`).value = month;
            sheet.getCell(`A${rowIndex}`).font = { bold: true, size: 14 };
            sheet.getRow(rowIndex).alignment = { horizontal: 'center' };
            rowIndex++;

            // Add Table Header
            const headerRow = sheet.getRow(rowIndex);
            headerRow.values = ['Agency', 'Projected', 'Actual', 'Mapped', 'Unmapped', 'Difference'];
            headerRow.font = { bold: true };
            headerRow.alignment = { horizontal: 'center' };
            headerRow.fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FFEEEEEE' }
            };
            headerRow.commit();
            rowIndex++;


            // Write new data rows with timestamp appended
            for (const row of tableData) {
            sheet.insertRow(rowIndex++, row);
            

            }
 
           // Auto column width
           sheet.columns.forEach(column => {
           let maxLength = 10;
           column.eachCell({ includeEmpty: true }, cell => {
           const val = cell.value || '';
           maxLength = Math.max(maxLength, val.toString().length);
           });
           column.width = maxLength + 2;
           });



        console.log(` Data written for carrier: ${carrierName}`);
        } catch (error) {
            console.log(` Error processing carrier: ${carrierName} – ${error.message}`);
        }

        await page.locator("//div[@role='button']//*[name()='svg']").click({force:true});
        await page.waitForTimeout(5000);
    }

    // Save Excel after all carriers
    await workbook.xlsx.writeFile(filePath);
    console.log(' Excel file saved:', filePath);

    page.close();


});


