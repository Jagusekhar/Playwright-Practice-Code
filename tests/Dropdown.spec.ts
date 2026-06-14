import{test, expect} from '@playwright/test';
test("validate dropdown", async ({page})=>
{
await page.goto("https://testautomationpractice.blogspot.com/")

//By visibletext
await page.locator('#country').selectOption('india'); //visibletext
await expect(page.locator('#country')).toHaveValue('india');

//By value attribute
await page.locator('#country').selectOption({value: 'china'});
await expect(page.locator('#country')).toHaveValue('china');

//By Index
await page.locator('#country').selectOption({index: 4});
await expect(page.locator('#country')).toHaveValue('france');

}
//sekhar git checkin1

)