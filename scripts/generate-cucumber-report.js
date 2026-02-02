const reporter = require('multiple-cucumber-html-reporter');
const path = require('path');
 
// Allow optional env vars for report metadata
const envName = process.env.ENV || 'uat';
const projectName = process.env.PROJECT_NAME || 'EC Regression';
const reportDir = path.join(process.cwd(), 'playwright-report', 'cucumber-extentreport');
const jsonDir = path.join(process.cwd(), 'reports', 'cucumber-json');
 
console.log('Generating Cucumber HTML report (Extent-like)');
 
reporter.generate({
    jsonDir,
    reportPath: reportDir,
    openReportInBrowser: true,
    displayDuration: true,
    durationInMS: true,
    pageTitle: `${projectName} - Cucumber Extent-like Report`,
    reportName: `${projectName} — Cucumber Extent-like Report`,
    customStyle: path.join(__dirname, 'cucumber-extentreport.css'),
    saveCollectedJSON: true,
    metadata: {
        browser: { name: 'chromium', version: 'N/A' },  
        device: 'CI / Local',
        platform: { name: process.platform, version: process.version },
    },
    customData: {
        title: 'Run details',
        data: [
            { label: 'Project', value: projectName },
            { label: 'Environment', value: envName },
            { label: 'Generated', value: new Date().toLocaleString() },
        ],
    },
});
 
console.log(`Report generated to ${reportDir}`);
 
 
 