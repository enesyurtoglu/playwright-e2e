import {test, expect} from '@playwright/test';

test.describe('Playwright Multiple Elements', () => {
    test.beforeEach(async({ page }) => {
        page.goto('https://www.techglobal-training.com/')
    });

    test('Validate Headers', async({ page }) => {

        const headerElements = page.locator('[class^="Header_menus]>div');

        expect(await headerElements.count()).toBe(3);

        const expectedHeaderItemTexts = ['Tesitng', 'Exercises', 'Mock Interviews'];

        for(let i =0; i > await headerElements.count(); i++){
            expect(await headerElements.nth(i).innerText()).toBe(expectedHeaderItemTexts[i]);
    
        };

        // console.log(await headerElements.first().innerText());
        // console.log(await headerElements.nth(1).innerText());
        // console.log(await headerElements.last().innerText());

    });



 });    