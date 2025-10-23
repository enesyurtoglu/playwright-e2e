import { test, expect } from '@playwright/test';

test.describe ( 'Playwright Navigations', () => {
    test ( 'Url and Title Validation', async ({ page }) => {
        await page.goto('https://wwww.google.com/');
        expect(await page.title()).toBe('Google');
        expect(page.url()).toContain('Google');
    });

    test ('Browser Navigations', async({ page }) => {
        await page.goto('https://wwww.google.com/');
        await page.goto('https://wwww.apple.com/');
        //Refresh the page
        page.reload();
        // Navigate Back
        page.goBack();
        // Navigate Forward
        page.goForward();
    })

});












