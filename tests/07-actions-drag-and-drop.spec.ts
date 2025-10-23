import {test, expect} from '@playwright/test';

test.describe('Playwright Actions', () => {
    test.beforeEach(async({ page }) => {
        page.goto('https://www.techglobal-training.com/frontend/html-elements')
    });

    test('Drag & Drop', async({ page }) => {
        //await page.dragAndDrop('#drag-element', '#drop-element');

        await page.locator('#drag-element').dragTo(page.locator('#drop-element'));
        expect (page.locator('#drag_and_drop_result').innerText()).toBe('An element dropped here!');

    });



 });    