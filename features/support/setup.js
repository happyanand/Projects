const { setDefaultTimeout, After, AfterStep } = require('@cucumber/cucumber');
const fs = require('fs');
const path = require('path');
 
// Set a generous default timeout for long UI flows (15 minutes)
setDefaultTimeout(15 * 60 * 1000); // 15 minutes
 
// After each step, capture a screenshot and attach it to the cucumber result (if a page exists)
AfterStep(async function ({ result }) {
  try {
    const world = this;
    const page = world.page1 || world.page || global.page1 || global.page;
    if (!page) return; // nothing to capture
 
    // create reports folder if missing
    const dir = path.join(process.cwd(), 'reports', 'cucumber-json');
    try { fs.mkdirSync(dir, { recursive: true }); } catch (e) {}
 
    // capture screenshot
    const buffer = await page.screenshot({ fullPage: false }).catch(() => null);
    if (buffer) {
      // attach screenshot (cucumber will embed base64)
      await world.attach(buffer, 'image/png');
      // also save to disk for debugging
      const file = path.join(dir, `step-screenshot-${Date.now()}.png`);
      try { await fs.promises.writeFile(file, buffer); } catch (e) { /* ignore */ }
    }
  } catch (e) {
    console.log('AfterStep: failed to capture/attach screenshot', e && e.message ? e.message : e);
  }
});
 
// After each scenario, stop Playwright tracing (if started), attach the trace ZIP, and keep a copy
After(async function () {
  try {
    const world = this;
    const ctx = world.context || global.context; // fallback to global context if used
    if (ctx && ctx.tracing) {
      const dir = path.join(process.cwd(), 'playwright-report', 'cucumber-extentreport', 'traces');
      try { fs.mkdirSync(dir, { recursive: true }); } catch (e) {}
      const traceFile = path.join(dir, `trace-${Date.now()}.zip`);
      // stop tracing and save to file
      await ctx.tracing.stop({ path: traceFile }).catch(() => {});
      // attach to cucumber output
      try {
        const buf = await fs.promises.readFile(traceFile);
        if (buf) await world.attach(buf, 'application/zip');
      } catch (er) {
        console.log('After: failed to attach trace file', er && er.message ? er.message : er);
      }
    }
  } catch (e) {
    console.log('After: error stopping trace or attaching', e && e.message ? e.message : e);
  }
});
// (setup complete)
 
 