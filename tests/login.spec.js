
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const testData = JSON.parse(
    fs.readFileSync(path.join(__dirname, 'test-data', 'login-data.json'), 'utf8')
);

test.describe('Sauce Demo Login Tests', () => {

    test('TC-LOGIN-01: Standard user login', async ({ page }) => {

        await page.goto(testData.url);

        await page.locator('#user-name').fill(testData.standardUserLogin.username);
        await page.locator('#password').fill(testData.standardUserLogin.password);
        await page.locator('#login-button').click();

        await expect(page).toHaveURL(/inventory.html/);
        await expect(page.locator('.title')).toHaveText(testData.standardUserLogin.expectedTitle);

    });

    test('TC-LOGIN-02: Locked out user login', async ({ page }) => {

        await page.goto(testData.url);

        await page.locator('#user-name').fill(testData.lockedOutUserLogin.username);
        await page.locator('#password').fill(testData.lockedOutUserLogin.password);
        await page.locator('#login-button').click();

        await expect(page.locator('[data-test="error"]'))
            .toHaveText(testData.lockedOutUserLogin.expectedError);

    });

    test('TC-LOGIN-03: Wrong password login', async ({ page }) => {

        await page.goto(testData.url);

        await page.locator('#user-name').fill(testData.wrongPasswordLogin.username);
        await page.locator('#password').fill(testData.wrongPasswordLogin.password);
        await page.locator('#login-button').click();

        await expect(page.locator('[data-test="error"]'))
            .toHaveText(testData.wrongPasswordLogin.expectedError);

    });

});
