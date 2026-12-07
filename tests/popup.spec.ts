import { test,expect} from '@playwright/test'
test('Handle popups' , async({page})=>{
await page.goto('https://playwrightlab.github.io/#');
const popUpPromise= page.waitForEvent('popup');
await page.getByRole('button' , {name : 'Open Popup Window'}).click();
const popup = await popUpPromise;
await popup.waitForLoadState();
await expect(popup).toHaveURL(/login.html/i);
await popup.close();
await expect(page).toHaveURL(/github.io/i);
})
