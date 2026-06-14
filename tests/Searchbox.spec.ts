
import{test, expect} from '@playwright/test';
test('Search functionality', async ({page})=>
{
await page.goto('https://demowebshop.tricentis.com/');

//id
await page.locator('#small-searchterms').fill('diamond');
await page.getByRole('button', {name: 'Search'}).click();
const product = page.locator('.product-title');
expect(product.first()).toBeVisible;
}
) 