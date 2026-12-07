import{test,expect} from '@playwright/test';
test('File upload', async({page,})=> {
await page.goto('https://playwrightlab.github.io/#');
await page.getByRole('link', { name: 'Menu' }).click(); 
await page.getByTestId('nav-uploads-downloads').click(); 
const singleUpload=page.getByTestId('single-upload-card');
await expect(singleUpload).toBeVisible();
await page.getByTestId('single-file-input').setInputFiles('C:/Users/PRAVEENA/OneDrive/Documents/Test.docx');
await singleUpload.getByRole('button',{name: 'Upload'}).click();
await expect(page.getByTestId('single-upload-status')).toBeVisible();
const multiUpload=page.getByTestId('multi-upload-card');
await page.getByTestId('multi-file-input').setInputFiles(['C:/Users/PRAVEENA/OneDrive/Documents/Test.docx',
    'C:/Users/PRAVEENA/OneDrive/Documents/Test.pdf'])
await multiUpload.getByRole('button', { name: 'Upload' }).click();
await expect(page.getByTestId('multi-upload-status')).toHaveText('Uploaded successfully!');
})