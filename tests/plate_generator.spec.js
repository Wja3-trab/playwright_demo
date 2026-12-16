import { test, expect } from '@playwright/test';
import { openPlatesHeader, enterDealer, enterAmount, generatePlate, getPlatesHTML, amountErrorMessage, validateInputNumberType } from '../helpers/plate_generator.helpers';

const dealer = '2010-present';
const presentPlateRegex = /\b\d-[A-Z]{3}-\d{3}\b/g;

test.describe('Belgische Nummerplaten', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/');

        await expect(page).toHaveTitle(/b.ignited | Test data generator/);

        const notepadCloseBtn = page.locator('#notepad-close');

        if (await notepadCloseBtn.count() > 0 && await notepadCloseBtn.isVisible())
            await notepadCloseBtn.click();

        await openPlatesHeader(page);

        await enterDealer(page, dealer);
    })

    test(`should generate 1 '${dealer}'-number plate`, async ({ page }) => {
        await enterAmount(page, 1);

        await generatePlate(page);

        const platesHTML = await getPlatesHTML(page);

        const platesArray = platesHTML.match(presentPlateRegex) || [];

        expect(platesArray).toHaveLength(1);
    });

    test(`should generate 100 '${dealer}'-number plates`, async ({ page }) => {
        await enterAmount(page, 100);

        await generatePlate(page);

        const platesHTML = await getPlatesHTML(page);

        const platesArray = platesHTML.match(presentPlateRegex) || [];

        expect(platesArray).toHaveLength(100);
    });

    test('should reject an amount of 0', async ({ page }) => {
        await enterAmount(page, 0);

        await amountErrorMessage(page);
    });

    test('should reject an amount of 101', async ({ page }) => {
        await enterAmount(page, 101);

        await amountErrorMessage(page);
    });

    // Manually entering invalid values isn't blocked. However, playwright does.
    test(`should use input-element with type 'number'`, async ({ page }) => {
        await validateInputNumberType(page);
    });
});