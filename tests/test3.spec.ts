import { test, expect } from '@playwright/test';

test('todo list - add 100 and delete odd todos', async ({ page }) => {

  // 1. Đi tới trang Todo
  await test.step('Đi tới todo page', async () => {
    await page.goto('https://material.playwrightvn.com/');
    await page.click("//a[@href='03-xpath-todo-list.html']");
  });

  // 2. Thêm 100 todo
  await test.step('Thêm 100 todo', async () => {

    const input = page.locator("//input[@id='new-task']");
    const button = page.locator("//button[@id='add-task']");

    for (let i = 1; i <= 100; i++) {
      await input.fill(`Todo ${i}`);
      await button.click();
    }

  });

  // 3. Xoá todo có số lẻ
  await test.step('Xoá todo số lẻ', async () => {

    const todos = page.locator('.todo-item');
    const count = await todos.count();

    for (let i = count - 1; i >= 0; i--) {
      const text = await todos.nth(i).innerText();

      const match = text.match(/\d+/);
      if (match) {
        const number = parseInt(match[0]);

        if (number % 2 !== 0) {
          await todos.nth(i).locator('.delete').click();
        }
      }
    }

  });

});