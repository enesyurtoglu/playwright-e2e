import {test, expect} from '@playwright/test';

test.describe('Playwright Actions', () => {
    test.beforeEach(async({ page }) => {
        page.goto('https://www.techglobal-training.com')
    });

    test('Hover', async({ page }) => {
        page.locator('#dropdown_testing').hover();
        const frontEndTestingVisible = await page.locator('#frontend-option').isVisible();// returns boolean
        console.log(frontEndTestingVisible);

        await expect(page.locator('#frontend-option')).toBeVisible(); //assertion
    });

    test('Scroll', async({ page }) => {
        await expect(page.locator('footer')).toBeVisible();
        //Sayfanın altındaki footer görünmese bile true olarak geliyor.
        page.locator('footer').scrollIntoViewIfNeeded();
        // sadece sayfayı kaydırıyor. Aslında gerek olmadan da biz görmesek bile playwright elementi görüyor.
        // Screen Recording alıncağı zaman falan kullanılıyor.
        await expect(page.locator('footer')).toBeVisible(); //assertion
    });
});