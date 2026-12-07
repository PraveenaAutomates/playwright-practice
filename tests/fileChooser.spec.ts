import {test,expect} from '@playwright/test';
 test('File upload using file chooser', async ({ page }) => {
  await page.goto('https://playwrightlab.github.io/#/');

  await page.getByRole('link', { name: 'Menu' }).click();
  await page.getByTestId('nav-uploads-downloads').click();

  const fileChooserPromise = page.waitForEvent('filechooser');

  await page.getByText('browse').first().click();

  const fileChooser = await fileChooserPromise;
   await fileChooser.setFiles(
  'C:/Users/PRAVEENA/OneDrive/Documents/Test.docx'
);
await expect(page.getByTestId('file-item-Test.docx'))
  .toContainText('Test.docx');
});