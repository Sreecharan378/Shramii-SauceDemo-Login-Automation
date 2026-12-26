
const { test, expect } = require('@playwright/test');

const URL = 'https://www.saucedemo.com/';

test.describe('Sauce Demo Login Tests', () => {

    test('TC-LOGIN-01: Standard user login', async ({ page }) => {

        await page.goto(URL);

        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();

        await expect(page).toHaveURL(/inventory.html/);
        await expect(page.locator('.title')).toHaveText('Products');

    });

    test('TC-LOGIN-02: Locked out user login', async ({ page }) => {

        await page.goto(URL);

        await page.locator('#user-name').fill('locked_out_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();

        await expect(page.locator('[data-test="error"]'))
            .toHaveText('Epic sadface: Sorry, this user has been locked out.');

    });

    test('TC-LOGIN-03: Wrong password login', async ({ page }) => {

        await page.goto(URL);

        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('wrong123');
        await page.locator('#login-button').click();

        await expect(page.locator('[data-test="error"]'))
            .toHaveText('Epic sadface: Username and password do not match any user in this service');

    });

});
