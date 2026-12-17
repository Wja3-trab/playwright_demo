import { test, expect } from '@playwright/test';

const API = 'https://ny652h2ixk.execute-api.eu-west-1.amazonaws.com/Prod/plates';

test.describe('API testing for plates', () => {

    test("GET plates API returns with success", async ({ request }) => {
        const response = await request.get(API);

        expect(response.status()).toBe(200);
    });

    test("GET plates API response type is json ", async ({ request }) => {
        const response = await request.get(API);

        expect(response.headers()['content-type']).toContain('application/json');
    });

    test("GET plates API returns valid json", async ({ request }) => {
        const response = await request.get(API);

        const json = await response.json();

        expect(json).toBeTruthy();
        expect(json.plates).toBeDefined();
    });


    test("GET plates API returns plates-array", async ({ request }) => {
        const response = await request.get(API);

        const json = await response.json();

        const platesArray = json.plates;

        expect(Array.isArray(platesArray)).toBeTruthy();
    });

    test("Get plates API doesn't return an empty plates-array", async ({ request }) => {
        const response = await request.get(API);

        const json = await response.json();

        const platesArray = json.plates;

        expect(platesArray.length).toBeGreaterThan(0);
    });
});