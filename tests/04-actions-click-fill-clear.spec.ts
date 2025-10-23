import { test, expect } from '@playwright/test';

test.describe ('Playwright Actions', () => {
    test.beforeEach ( async ({ page }) => {
        await page.goto('https://www.techglobal-training.com/frontend/html-elements');

    });
    test ('Click on an alement', async({page}) => {
        //await page.click('#click');
        await page.locator('#click').click();
        //await page.getByRole('button', {name: 'click on me', exact: true}).click(); 
        //await page.getByText('click on me', {exact: true}).click(); 
        // exact: true sebebi click on me gibi 3 tane daha çıkması.. double-click on me gibi
        await expect (page.locator('#click_result')).toBeVisible();
        //await expect (page.getByText('You clicked on a button')).toBeVisible();
        expect (await page.locator('#click_result').innerText()).toBe('You clicked on a button');
    });


    test ('Fill-Clear input box', async ({ page }) => {
        const inputElement = page.locator('#input_box');
        await inputElement.fill('Playwright');
        expect(await inputElement.getAttribute('value')).toBe('Playwright')

        //Clear with fill(' ');
        await inputElement.fill(' ');
        
        await inputElement.fill('TypeScript');
        expect(await inputElement.getAttribute('value')).toBe('TypeScript')

        //Clear with clear();
        await inputElement.clear();
    })

});
