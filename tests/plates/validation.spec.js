import { test, expect } from '@playwright/test';
import { setup, enterAmount, generatePlate, getPlatesHTML, amountErrorMessage, validateInputNumberType } from '../../helpers/plate_generator.helpers';

const presentPlateRegex = /\b\d-[A-Z]{3}-\d{3}\b/g;

test.describe('Validation of inputs', () => {
    test.beforeEach(async ({ page }) => {
        await setup(page);
    });

    test('should reject an amount of 0', async ({ page }) => {
        await enterAmount(page, 0);

        await amountErrorMessage(page);
    });

    test('should reject an amount of 101', async ({ page }) => {
        await enterAmount(page, 101);

        await amountErrorMessage(page);
    });

    test('should reject negative value', async ({ page }) => {
        await enterAmount(page, -1);

        await amountErrorMessage(page);
    });

    test('should generate 1 number plate without entering amount', async ({ page }) => {
        await generatePlate(page);

        const platesHTML = await getPlatesHTML(page);

        const platesArray = platesHTML.match(presentPlateRegex) || [];

        expect(platesArray).toHaveLength(1);
    });

    // Manually entering invalid values isn't blocked. However, playwright does.
    test(`should use input-element with type 'number'`, async ({ page }) => {
        await validateInputNumberType(page);
    });

    test('should remove invalid dealer from input element after generating plate', async ({ page }) => {
        const dealer = "invalid";

        const dealerInput = page.locator('#plates-plates');

        await expect(dealerInput).toBeVisible();

        await dealerInput.fill(dealer);

        await generatePlate(page);

        await expect(dealerInput).toBeVisible();

        await expect(dealerInput).not.toHaveAttribute("value", dealer);
    });
});