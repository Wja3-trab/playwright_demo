import { test, expect } from '@playwright/test';
import { setup, enterAmount, generatePlate, getPlatesHTML, getPlateResults } from '../../helpers/plate_generator.helpers';

const presentPlateRegex = /\b\d-[A-Z]{3}-\d{3}\b/g;

test.describe('Generation of plates', () => {

    test.beforeEach(async ({ page }) => {
        await setup(page);
    })


    test(`should generate 1 number plate`, async ({ page }) => {
        await enterAmount(page, 1);

        await generatePlate(page);

        const platesHTML = await getPlatesHTML(page);

        const platesArray = platesHTML.match(presentPlateRegex) || [];

        expect(platesArray).toHaveLength(1);
    });

    test(`should generate 100 number plates`, async ({ page }) => {
        await enterAmount(page, 100);

        await generatePlate(page);

        const platesHTML = await getPlatesHTML(page);

        const platesArray = platesHTML.match(presentPlateRegex) || [];

        expect(platesArray).toHaveLength(100);
    });

    test(`should generate 100 unique number plates`, async ({ page }) => {
        await enterAmount(page, 100);

        await generatePlate(page);

        const platesHTML = await getPlatesHTML(page);

        const platesArray = platesHTML.match(presentPlateRegex) || [];

        const uniquePlates = new Set(platesArray);

        expect(uniquePlates.size).toBe(100);
    });


    test('should generate a different number plate after having generated one', async ({ page }) => {
        await enterAmount(page, 1);

        await generatePlate(page);

        const firstResult = await (await getPlateResults(page)).textContent();

        await generatePlate(page);

        const secondResult = await getPlateResults(page);

        await expect(secondResult).toBeVisible();

        await expect(secondResult).not.toHaveText(firstResult);
    });

});