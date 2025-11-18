const { Given, When, Then, Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium, expect } = require('playwright/test');

// Set default timeout for all steps to 30 seconds
setDefaultTimeout(30000);

let browser;
let context;
let page;

Before(async function () {
  console.log('🚀 Starting Cucumber test scenario...');
  
  // Check if running in headed mode for debugging
  const headedMode = process.env.CUCUMBER_HEADED === 'true' || !process.env.CI;
  
  browser = await chromium.launch({ 
    headless: !headedMode,
    slowMo: headedMode ? 500 : 0 // Slow down actions when debugging
  });
  context = await browser.newContext();
  page = await context.newPage();  
  
});

After(async function () {
  if (context) {
    await context.close();
  }
  if (browser) {
    await browser.close();
  }
});

Given('the user is on the web movies app landing page', async function () {
    await page.goto('http://localhost:3000');
});

When('the user searches for {string}', async function (title) {
    
    // Click on search button/input
    await page.getByRole('search').click();
    
    // Fill in search term
    const searchBox = page.getByRole('textbox', { name: 'Search Input' });
    await searchBox.fill(title);
    
    // Submit search
    await searchBox.press('Enter');
});

Then('the user should see results related to {string}', async function (title) {
    // Wait for and verify the heading
    const heading = page.locator("h1");
    await expect(heading).toBeVisible({ timeout: 10000 });
    await expect(heading).toHaveText(title);
});