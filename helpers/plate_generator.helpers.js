import { expect } from '@playwright/test';

export async function openPlatesHeader(page) {
    const platesHeader = page.locator('#plates-header');

    await expect(platesHeader).toBeVisible();
    await platesHeader.click();
}

export async function enterDealer(page, dealer) {
    const dealerInput = page.locator('#plates-plates');

    await expect(dealerInput).toBeVisible();

    await dealerInput.fill(dealer);
}

export async function enterAmount(page, amount) {
    const platesAmountInput = page.locator('#plates-amount');

    await expect(platesAmountInput).toBeVisible();

    await platesAmountInput.fill(`${amount}`);
}

export async function validateInputNumberType(page) {
    const platesAmountInput = page.locator('#plates-amount');

    await expect(platesAmountInput).toHaveAttribute('type', 'number');

}

export async function generatePlate(page) {
    const generatePlateBtn = page.locator('#plates-generate-button');

    await expect(generatePlateBtn).toBeVisible();
    await generatePlateBtn.click();
}

export async function getPlatesHTML(page) {
    const platesResult = page.locator('#plates-result');

    await expect(platesResult).toBeVisible();
    return await platesResult.innerHTML();
}

export async function amountErrorMessage(page) {
    const errorMessage = page.getByTitle('Values must be between 1 and 100.');

    await expect(errorMessage).toBeVisible();
}