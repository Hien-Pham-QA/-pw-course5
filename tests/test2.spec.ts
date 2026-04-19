import { test } from '@playwright/test';

test('register', async ({ page }) => {
    await page.goto("https://material.playwrightvn.com/");

    //product page
    await page.click("//a[@href='02-xpath-product-page.html']");

    await page.locator('[data-product-id="1"]').click();
    await page.locator('[data-product-id="1"]').click();

    await page.locator('[data-product-id="2"]').click();
    await page.locator('[data-product-id="2"]').click();
    await page.locator('[data-product-id="2"]').click();

    await page.locator('[data-product-id="3"]').click();
});