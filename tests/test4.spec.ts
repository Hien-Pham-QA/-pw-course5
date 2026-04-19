import { test } from "@playwright/test";

test("Add presonal note", async ({page}) => {
    const note = [
        { title: "title1", content: "Content1"},
        { title: "title2", content: "Content2"},
        { title: "title3", content: "Content3"},
        { title: "title4", content: "Content4"},
        { title: "title5", content: "Content5"},
    ];
});
await test.step("them moi 10 note", async () => {
    for (const note of notes) {
        await page.locator('//input[@type="text" and @id="note-title"]').fill(note.title);
        await page.locator('//textarea[@id="note-content"]').fill(note.content);
        await page.locator('//button[@id="add-note"]').click();
    }

})

await test.step("thuc hien search", async () => {
    await page.locator('//input[@type="text" and @id="search"]').fill('title');
});