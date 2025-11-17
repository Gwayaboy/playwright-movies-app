const { Given, When, Then, Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');

// Set default timeout for all steps to 30 seconds
setDefaultTimeout(30000);

let browser;
let context;
let page;

Before(async function () {
  browser = await chromium.launch({ headless: true});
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
    await page.getByRole('search').click();
    var searchBox = await page.getByRole('textbox', { name: 'Search Input' });
    searchBox.fill(title);
    searchBox.press('Enter');
});

Then('the user should see results related to {string}', async function (expectedMovie) {
    const heading = page.locator("h1");
    await expect(heading).toBeVisible({ timeout: 10000 });
    await expect(heading).toHaveText(expectedMovie);
});