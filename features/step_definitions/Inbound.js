const { When, Then } = require("@cucumber/cucumber");
const { expect } = require("@playwright/test");
const { randomNumber, randomNumberr,generatePhoneNumberr } = require("../../tests/helpers/RandomNumbergenrator.js");
const { setDefaultTimeout } = require("@cucumber/cucumber");
const path = require("node:path");
const { test ,page} = require('@playwright/test');
const { PlatfromB_Logins } = require("../../tests/helpers/PlatfromC_Login.js");
const { chromium } = require('playwright');


When('Login as customer in platform-B Production Environment' , async function () {
   
    const page = this.page;
    await PlatfromB_Logins(page,"CEUserananth","P@ssword123!");

});