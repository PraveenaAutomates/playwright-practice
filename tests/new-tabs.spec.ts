import{test,expect} from '@playwright/test';
test('Handle new tab', async({page,context})=> {
await page.goto('https://qapracticehub.com/');
const newTabPromise=context.waitForEvent('page');
await page.getByTestId('nav-languages-top').click();
const newTab = await newTabPromise;
await newTab.waitForLoadState();
await expect(newTab).toHaveURL(/automation-languages/i);
});