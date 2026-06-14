import{test,expect} from '@playwright/test';
test("verify title", async ({page})=>
{
await page.goto("https://shop.advanceautoparts.com/");
 {waituntil: "domcontentloaded"}

await expect(page).toHaveTitle(/Advance Auto Parts/)
}

)

