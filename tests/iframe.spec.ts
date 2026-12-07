import { test,expect} from '@playwright/test'
test('Handle popups' , async({page})=>{
await page.goto('https://playwrightlab.github.io/#');
await page.getByRole('link',{name: 'Menu'}).click();
await page.getByTestId('nav-frames').click();
const frame = page.frameLocator('[data-testid="practice-iframe"]');
await frame.getByPlaceholder('Enter your name').fill('Diya');
await frame.getByPlaceholder('Write a message...').fill('Hello');
await frame.getByRole('button', {name: 'Submit'}).click();
await expect(frame.getByTestId('iframe-result')).toBeVisible();
})