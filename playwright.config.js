import { defineConfig } from "@playwright/test";
 
const env = process.env.ENV || "uat";
console.log(`Running on environment: ${env}`);
 
const baseUrls = {
  uat: "https://ec-uat.brokerengage.net/hub/",
  prod: "https://customer.engagecloud.ai/hub/",
  demo: "https://ec-demo.brokerengage.net/hub/",
};
 
const baseURL = baseUrls[env];
if (!baseURL) throw new Error(`❌ Invalid environment: ${env}`);
 
export default defineConfig({
  testDir: "./tests",
  timeout: 10 * 60 * 1000,
  expect: { timeout: 200000 },
 
  reporter: [
    ["list"],
    ["html", { outputFolder: "./playwright-report", open: "never" }],
    ["json", { outputFile: "results.json" }],
  ],
 
  use: {
    browserName: "chromium",
    headless: false,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
    ignoreHttpsErrors: true,
    baseURL: baseURL,
    permissions: ['microphone'],
    launchOptions: {
    args: [
      '--use-fake-ui-for-media-stream',
      '--use-fake-device-for-media-stream',
      '--no-sandbox',
      '--disable-dev-shm-usage'
    ]
  }
  },
});