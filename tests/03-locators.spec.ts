import {test, expect} from '@playwright/test';

test.describe ('', () => {
    test.beforeEach (async ({ page }) => {
        await page.goto('https://www.techglobal-training.com/frontend/html-elements');
    });

    test.skip('', async ({ page }) => {
        await expect(page.locator('#dsjkhafshdh')).toBeVisible({ timeout:10000});
        await page.click('#skekie', { timeout: 10000 });
    });

    test ('', async ( { page }) => {
        //locator
        page.locator(''); //you can pass either CSS or XPATH

    })




});