import { test as base, expect } from '@playwright/test';

// Make a copy of Playwright's test so we can extend it safely
const test = base.extend({});

// Log before and after each test
test.beforeEach(async ({}, testInfo) => {
  console.log(`===== STARTING TEST: ${testInfo.title} =====`);
});

test.afterEach(async ({}, testInfo) => {
  console.log(`===== FINISHED TEST: ${testInfo.title} =====`);
});

// Export test and expect normally
export { test, expect };
