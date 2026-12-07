import {test,expect} from '@playwright/test'
test('Download file',async({page})=>{
page.goto('https://playwrightlab.github.io/#');
await page.getByRole('link',{name:'Menu'}).click();
await page.getByTestId('nav-uploads-downloads').click();
const downloadCard=page.getByTestId('pdf-download-card');
const downloadPromise=page.waitForEvent('download');
await downloadCard.getByTestId('download-pdf-btn').click();
const download= await downloadPromise;
const fileName = download.suggestedFilename();
console.log(fileName);
expect(download.suggestedFilename()).toBe('Playwright-Cheat-Sheet.pdf');
await download.saveAs(`C:/Users/PRAVEENA/Downloads/${fileName}`);
})