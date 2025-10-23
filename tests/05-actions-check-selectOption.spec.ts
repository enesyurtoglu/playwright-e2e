import {test, expect} from '@playwright/test';

test.describe ('Playwright Actions', () => {
    test.beforeEach (async ({ page }) => {
        await page.goto('https://www.techglobal-training.com/frontend/html-elements');
    });

    test ('Check - Uncheck checkboxes', async({ page }) => {
        await page.locator('#apple_check').check();
        await expect(page.locator('#apple_check')).toBeChecked();

        await page.locator('#apple_check').uncheck();
        await expect(page.locator('#apple_check')).not.toBeChecked();

    })

    test ('Check Radio Button', async({ page }) => {
        await page.locator('#java-radio').check();
        await expect(page.locator('#java-radio')).toBeChecked();
    })

    test ('Select Dropdown Option', async({ page }) => {
        await page.locator('#company_dropdown1').selectOption('Tesla');
        await page.locator('#company_dropdown1').selectOption({value: 'Tesla'});

    })

});