import{test, expect, Locator} from '@playwright/test';
test("Verify checkboxes", async ({page})=>
{

await page.goto('https://testautomationpractice.blogspot.com/');
//single check button

const sundayCheckbox:Locator = page.locator('#sunday');
await sundayCheckbox.click();
await sundayCheckbox.isChecked();

//multiple checkboxes

const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']

for(const day of days)
{
const allcheckboxespage:Locator = page.locator(`#${day}`);
await allcheckboxespage.check();
await expect(allcheckboxespage).toBeChecked();
}

}
)