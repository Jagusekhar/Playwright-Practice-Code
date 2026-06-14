import{test,expect} from '@playwright/test';
test("Verify successfull Login", async ({page})=>
{
	await page.goto('https://practicetestautomation.com/practice/');
	await page.getByRole('link', {name:'Test Login Page'}).click();

	await page.getByLabel('username').fill('student');
	await page.getByLabel('password').fill('Password123');
	await page.getByRole('button', {name: 'Submit'}).click();

	await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/');
	await expect(page).toHaveTitle(/Practice Test Automation/);
	await expect(page.getByText('Congratulations student. You successfully logged in!')).toBeVisible();
}
)
