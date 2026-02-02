const { Before, After, AfterStep } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

//  Use Weaker Globals (Only for browser)
let browser; 

Before(async function () {
  browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({permissions: ['microphone']});
  const page = await context.newPage();

  // Store them IN World object
  this.browser = browser;
  this.context = context;
  this.page = page;

  // ⭐ Start tracing now
  await this.context.tracing.start({
    screenshots: true,
    snapshots: true,
    sources: true,
  });
});


 
// After each step, if it failed, capture a screenshot and stop tracing for inspection
AfterStep(async function ({ result }) {
  try {
    if (result && result.status && result.status === 'FAILED') {
      if (this.page && typeof this.page.isClosed === 'function' && !this.page.isClosed()) {
        try {
          const buffer = await this.page.screenshot({ type: 'png' });
          // Attach to the cucumber JSON (embed)
          await this.attach(buffer, 'image/png');
        } catch (e) {
          console.log('AfterStep: screenshot capture failed:', e && e.message ? e.message : e);
        }
      }
 
      // stop tracing and save to file so we can inspect trace in CI
      try {
        if (this.context && this.context.tracing) {
          const traceDir = path.join(process.cwd(), 'reports', 'cucumber-json');
          if (!fs.existsSync(traceDir)) fs.mkdirSync(traceDir, { recursive: true });
          const tracePath = path.join(traceDir, `trace-${Date.now()}.zip`);
          await this.context.tracing.stop({ path: tracePath }).catch(() => {});
          // attach a small message with trace path
          await this.attach(`trace:${tracePath}`, 'text/plain');
        }
      } catch (e) {
        console.log('AfterStep: tracing stop failed:', e && e.message ? e.message : e);
      }
    }
  } catch (e) {
    console.log('AfterStep hook failed:', e && e.message ? e.message : e);
  }
});
 
// After scenario: stop tracing if still running and attach
After(async function () {
  try {
    if (this.context && this.context.tracing) {
      const traceDir = path.join(process.cwd(), 'reports', 'cucumber-json');
      if (!fs.existsSync(traceDir)) fs.mkdirSync(traceDir, { recursive: true });
      const tracePath = path.join(traceDir, `trace-final-${Date.now()}.zip`);
      await this.context.tracing.stop({ path: tracePath }).catch(() => {});
      await this.attach(`trace:${tracePath}`, 'text/plain');
    }
  } catch (e) {
    console.log('After hook tracing cleanup failed:', e && e.message ? e.message : e);
  }
});
 
 