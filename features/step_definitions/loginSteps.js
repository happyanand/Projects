const { Given } = require("@cucumber/cucumber");
const { chromium } = require("playwright");
const config = require("../../tests/helpers/config.json");
const { login } = require("../../tests/helpers/PlatfromC_Login.js");
const { setDefaultTimeout } = require("@cucumber/cucumber");

setDefaultTimeout(60 * 1000); // 60 seconds


Given("Login into EngageCloud application", async function () {

  
  const env = process.env.ENV || "uat";
  const creds = config[env];

  console.log("Using environment:", env);
  console.log("Username from config:", creds.username);
  console.log("Password from config:",creds.password);

  await login(this.page, creds.username, creds.password);

});
