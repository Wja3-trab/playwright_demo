import { test, expect } from '@playwright/test';
import { setup, selectDealer, generatePlate, getPlatesHTML } from '../../helpers/plate_generator.helpers';
const FORMAT_1971_1973 = 'L.###.L';
const FORMAT_1973_2008 = 'LLL-###';
const FORMAT_2008_2010 = '###-LLL';
const FORMAT_MILITARY = '#####';
const FORMAT_DIPLOMAT = 'CD-LL###';

test.describe("Validation plate formats", () => {

    test.beforeEach(async ({ page }) => {
        await setup(page);
    });

    test(`should give the correct format for dealer "1971-1973": ${FORMAT_1971_1973}`, async ({ page }) => {
        await selectDealer(page, '1971-1973');

        await generatePlate(page);

        const plateHTML = await getPlatesHTML(page);

        const plate = await plateHTML.match(/\b[A-Z]{1}\.\d{3}\.[A-Z]{1}\b/) || [];

        expect(plate).not.toBeNull();

        expect(plate).toHaveLength(1);
    });

    test(`should give the correct format for dealer "1973-2008": ${FORMAT_1973_2008}`, async ({ page }) => {
        await selectDealer(page, '1973-2008');

        await generatePlate(page);

        const plateHTML = await getPlatesHTML(page);

        const plate = await plateHTML.match(/\b[A-Z]{3}-\d{3}\b/) || [];

        expect(plate).not.toBeNull();

        expect(plate).toHaveLength(1);
    });

    test(`should give the correct format for dealer "2008-2010": ${FORMAT_2008_2010}`, async ({ page }) => {
        await selectDealer(page, '2008-2010');

        await generatePlate(page);

        const plateHTML = await getPlatesHTML(page);

        const plate = await plateHTML.match(/\b\d{3}-[A-Z]{3}\b/) || [];

        expect(plate).not.toBeNull();

        expect(plate).toHaveLength(1);
    });

    test(`should give the correct format for dealer "military": ${FORMAT_MILITARY}`, async ({ page }) => {
        await selectDealer(page, 'military');

        await generatePlate(page);

        const plateHTML = await getPlatesHTML(page);

        const plate = await plateHTML.match(/\b\d{5}\b/) || [];

        expect(plate).not.toBeNull();

        expect(plate).toHaveLength(1);
    });

    test(`should give the correct format for dealer "diplomat": ${FORMAT_DIPLOMAT}`, async ({ page }) => {
        await selectDealer(page, 'diplomat');

        await generatePlate(page);

        const plateHTML = await getPlatesHTML(page);

        const plate = await plateHTML.match(/\bCD-[A-Z]{2}\d{3}\b/) || [];

        expect(plate).not.toBeNull();

        expect(plate).toHaveLength(1);
    });

});