import{test, expect} from '@playwright/test';
test.describe('Javascript dialogs', ()=>{
    test('handle alert dialog', async({page}) => {
        await page.goto('https://qapracticehub.com/#alerts');
        page.once('dialog',async dialog =>{
        console.log(dialog.type());
        await dialog.accept();
        });
    await page.getByRole('button' ,{name : 'Show Alert'}).click();
    });
test('handle confirm dialog' , async({page}) =>{
await page.goto('https://qapracticehub.com/#alerts');
page.once('dialog' , async dialog=>
{
 console.log(dialog.type());
expect(dialog.type()).toBe('confirm');
 await dialog.dismiss();
});
await page.getByRole('button', {name :'Show Confirm'}).click();
});

test('Prompt dialog', async({page})=>{
await page.goto('https://qapracticehub.com/#alerts');
page.once('dialog',async dialog => {
console.log(dialog.type());
console.log(dialog.message());
expect(dialog.message()).toBe('Enter your name:');
await dialog.accept('Praveena');
});
await page.getByRole('button',{name :'Prompt With Validation'}).click();
});
test('Handle toast' , async({page})=>{
 await page.goto('https://qapracticehub.com/#alerts');

  await page.getByRole('button', { name: 'Show Toast' }).click();

  const container = page.locator('#toast-container');
  const toast = container.locator('.toast');

  await expect(toast).toBeVisible();
  await expect(toast).toContainText('Toast notification');
  await expect(toast).toBeHidden({ timeout: 6000 });
});
});