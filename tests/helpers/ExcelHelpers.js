const ExcelJS =require('exceljs');

const fileName = '.\\TestData.xlsx';
const sheetName = 'DataSheet';
const fs = require("fs");
const csv = require("csv-parser");

// Write a single key-value pair
async function writeSingleData(key, value) {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet(sheetName);

  sheet.addRow(['Key', 'Value']);
  sheet.addRow([key, value]);

  await workbook.xlsx.writeFile(fileName);

}

// Read a value by key
async function readSingleData(keyToFind,v1,v2) {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(fileName);
  const sheet = workbook.getWorksheet(sheetName);

  let result = null;

  sheet.eachRow((row, rowNumber) => {
    if (rowNumber > 1) { // Skip header
      const key = row.getCell(v1).value;
      const value = row.getCell(v2).value;
      if (key === keyToFind) {
        result = value;
      }
    }
  });

  return result;
}

async function writeToSpecificCell( path,rowNumber, colNumber, value) {
  const workbook = new ExcelJS.Workbook();
  const filePath = path;

  // If file exists, load it; else create new
  try {
    await workbook.xlsx.readFile(filePath);
  } catch {
    workbook.addWorksheet('DataSheet');
  }

  const worksheet = workbook.getWorksheet('DataSheet') || workbook.addWorksheet('Sheet1');

  const row = worksheet.getRow(rowNumber);
  row.getCell(colNumber).value = value;

  await workbook.xlsx.writeFile(filePath);
}

async function readFromSpecificCell(rowNumber, colNumber) {
  const workbook = new ExcelJS.Workbook();
  const filePath = '.\\TestData.xlsx';

  try {
    await workbook.xlsx.readFile(filePath);
  } catch (err) {
    console.error('❌ File not found or cannot be opened:', err.message);
    return null;
  }

  const worksheet = workbook.getWorksheet('DataSheet');
  if (!worksheet) {
    console.error('❌ Sheet "DataSheet" not found.');
    return null;
  }

  const cellValue = worksheet.getRow(rowNumber).getCell(colNumber).value;
  console.log(`✅ Read value from Row ${rowNumber}, Column ${colNumber}: ${cellValue}`);
  return cellValue;
}



async function writeToSpecificCellBOB(path, rowNumber, colNumber, value) {
  const workbook = new ExcelJS.Workbook();
  const filePath = path;
  let worksheet;

  try {
    // Try to read existing workbook
    await workbook.xlsx.readFile(filePath);
    worksheet = workbook.getWorksheet('Default BOB Template');

    // If sheet doesn't exist, create it
    if (!worksheet) {
      worksheet = workbook.addWorksheet('Default BOB Template');
    }
  } catch (err) {
    // If file missing or unreadable → create a fresh one
    worksheet = workbook.addWorksheet('Default BOB Template');
  }

  // Always make sure the row exists and commit after writing
  const row = worksheet.getRow(rowNumber);
  row.getCell(colNumber).value = value ?? ''; // Avoid undefined/null
  row.commit();

  // Write file safely
  await workbook.xlsx.writeFile(filePath);

  console.log(`✅ Successfully written "${value}" to Row ${rowNumber}, Column ${colNumber}`);
}



async function getCSVRow(rowNumber) {
    return new Promise((resolve, reject) => {
        const results = [];
        fs.createReadStream("./CampaignListVariable.csv")
            .pipe(csv())
            .on("data", (row) => results.push(row))
            .on("end", () => {
                if (rowNumber > results.length || rowNumber < 1) {
                    console.error(`Row ${rowNumber} not found in CSV.`);
                    return resolve(null);
                }
                resolve(results[rowNumber - 1]); // Fetch the specific row
            })
            .on("error", (err) => reject(err));
    });
}




module.exports = { getCSVRow,writeToSpecificCellBOB,writeSingleData, readSingleData ,writeToSpecificCell,readFromSpecificCell};

