import {After, Given, When, Then, setDefaultTimeout} from '@cucumber/cucumber';
import {Browser, chromium, expect, Page} from '@playwright/test';

setDefaultTimeout(30_000);

let browser: Browser | undefined;
let page: Page;
Given('user should be on login page', async function () {

  browser = await chromium.launch({headless:false});
  const context = await browser.newContext();
  page = await context.newPage();
  await page.goto("http://localhost:100");
});

After(async function () {
  if (browser) {
    await browser.close();
    browser = undefined;
  }
});

When('user enter the valid crdentials', async function () {

  await page.locator("//input[@name='user_name']").fill("admin");
  await page.locator("//input[@name='user_password']").fill("admin");
  await page.locator("//input[@name='Login']").click();

});

Then('user should be logged in', async function () {
  await expect(page.locator("//a[text()='Home']")).toBeVisible();
});

Then('user can see validated the logout link', async function () {
  await expect(page.locator("//a[text()='Logout']")).toBeVisible();
});

When('user passing invalid credentials', async function () {
  await page.locator("//input[@name='user_name']").fill("admin13");
  await page.locator("//input[@name='user_password']").fill("admin123");
  await page.locator("//input[@name='Login']").click();
});

Then('user should be navigated to login page', async function () {
  await expect(page.locator("//input[@name='user_name']")).toBeVisible();

});

Then('user can see the error msg', async function () {
await expect(page.locator("//*[contains(text(),'You must specify a valid username and password.')]")).toBeVisible();
});

When('user ebter the username as {string}  and password as {string} and click login page', async function (uid, pswd) {
  await page.locator("//input[@name='user_name']").fill(uid);
  await page.locator("//input[@name='user_password']").fill(pswd);
  await page.locator("//input[@name='Login']").click();
});

Then('verify lead creation with lastname {string} and company {string}', async function (string, string2, dataTable) {
      const leads = dataTable.hashes();

    for (const lead of leads) {
    }
        
})
;
