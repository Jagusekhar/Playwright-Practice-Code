import{test, expect, Locator} from '@playwright/test';
test("verify radio button", async ({page})=>
{
await page.goto('https://practicetestautomation.com/practice-test-table/');
const javaradio:Locator = page.getByRole('radio', {name: 'Java'});
await expect(javaradio).toBeVisible();
await expect(javaradio).toBeEnabled();
expect(await javaradio.isChecked()).toBe(false);
await javaradio.click();
await expect(javaradio).toBeChecked();
}
)