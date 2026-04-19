import { test } from '@playwright/test';

test('register', async ({ page }) => {
    await page.goto("https://material.playwrightvn.com/");

    //register
    await page.click("//a[@href='01-xpath-register-page.html']");

    await page.locator("//input[@id='username']").fill("user5");

    await page.locator("//input[@id='email']").fill("user5@gmail.com");

    await page.click("//input[@id='male']");

    await page.click("//input[@id='reading']");

    await page.click("//input[@id='traveling']");

    await page.locator("//select[@id='interests']").selectOption(['Music', 'Sports']);
    
    await page.locator("//select[@id='country']").selectOption(['canada']);

    await page.locator("//input[@id='dob']").fill("2000-01-30");

    await page.locator("//input[@id='profile']").setInputFiles("tests/example.spec.ts");

    await page.locator("//textarea[@id='bio']").fill("Day la noi dung nhap textarea");

    await page.locator("//input[@id='rating']").fill("9");

    await page.locator("//input[@id='favcolor']").fill("#ffffff");

    await page.locator("//div[@class='tooltip']").hover();

    await page.locator("//span[@class='slider round']").focus();

    await page.click("//button[@type='submit']");

});