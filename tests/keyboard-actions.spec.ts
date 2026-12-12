import { test, expect } from '@playwright/test';

test('Press Enter practice', async ({ page }) => {
  await page.goto('https://www.google.com/');

  const searchBox = page.getByRole('combobox', {
    name: 'Search'
  });

  await searchBox.fill('Playwright automation');
  await searchBox.press('Enter');

  await expect(page).toHaveURL(/search/);
});

test('Backspace key practice', async ({ page }) => {
  await page.goto('https://www.google.com/');

  const searchBox = page.getByRole('combobox', {
    name: 'Search'
  });

  await searchBox.fill('Playwright');

  await searchBox.press('Backspace');

  await expect(searchBox).toHaveValue('Playwrigh');
});
test('Tab key practice', async ({ page }) => {
  await page.goto('https://www.google.com/');

  const searchBox = page.getByRole('combobox', {
    name: 'Search'
  });

  await searchBox.focus();
  await searchBox.press('Tab');

  const focusedElement = page.locator(':focus');
  expect(focusedElement).not.toBe(searchBox);

});
test('Escape key practice', async ({ page }) => {
  await page.goto('https://www.google.com/');

  const searchBox = page.getByRole('combobox', {
    name: 'Search'
  });

  await searchBox.fill('Playwright');

  await searchBox.press('Escape');
  await expect(searchBox).toHaveValue('Playwright');
});
test('Select all and delete practice', async ({ page }) => {
  await page.goto('https://www.google.com/');

  const searchBox = page.getByRole('combobox', {
    name: 'Search'
  });

  await searchBox.fill('Playwright automation');

  await searchBox.press('Control+A');
  await searchBox.press('Backspace');

  await expect(searchBox).toHaveValue('');
});
test('Keyboard type practice', async ({ page }) => {
  await page.goto('https://www.google.com/');

  const searchBox = page.getByRole('combobox', {
    name: 'Search'
  });

  await searchBox.focus();

  await page.keyboard.type('Playwright automation');

  await expect(searchBox).toHaveValue('Playwright automation');
});
test('Keyboard type', async ({ page }) => {
  await page.goto('https://www.google.com/');

  const searchBox = page.getByRole('combobox', { name: 'Search' });

  await searchBox.focus();
  await page.keyboard.type('CAT');

  await expect(searchBox).toHaveValue('CAT');
});

test('Keyboard insertText practice', async ({ page }) => {
  await page.goto('https://www.google.com/');

  const searchBox = page.getByRole('combobox', { name: 'Search' });

  await searchBox.focus();
  await page.keyboard.insertText('CAT');

  await expect(searchBox).toHaveValue('CAT');
});

test('Copy and paste practice', async ({ page }) => {
  await page.goto('https://www.google.com/');

  const searchBox = page.getByRole('combobox', {
    name: 'Search'
  });

  await searchBox.fill('Playwright');

  await searchBox.press('Control+A');
  await searchBox.press('Control+C');

  await searchBox.press('End');
  await searchBox.press('Control+V');

  await expect(searchBox).toHaveValue('PlaywrightPlaywright');
});

test('Shift and ArrowRight practice', async ({ page }) => {
  await page.goto('https://www.google.com/');

  const searchBox = page.getByRole('combobox', {
    name: 'Search'
  });

  await searchBox.fill('Playwright');

  await searchBox.press('Home');

  await searchBox.press('Shift+ArrowRight');
  await searchBox.press('Shift+ArrowRight');
  await searchBox.press('Shift+ArrowRight');
  const selectedText = await searchBox.evaluate(
  el => (el as HTMLInputElement).value.substring(
    (el as HTMLInputElement).selectionStart!,
    (el as HTMLInputElement).selectionEnd!
  )
);

expect(selectedText).toBe('Pla');
  await expect(searchBox).toHaveValue('Playwright');

});

test('Shift and ArrowLeft practice', async ({ page }) => {
  await page.goto('https://www.google.com/');

  const searchBox = page.getByRole('combobox', { name: 'Search' });

  await searchBox.fill('Playwright');
  await searchBox.press('End');

  await searchBox.press('Shift+ArrowLeft');

  const selectedText = await searchBox.evaluate(
    el => (el as HTMLInputElement).value.substring(
      (el as HTMLInputElement).selectionStart!,
      (el as HTMLInputElement).selectionEnd!
    )
  );

  expect(selectedText).toBe('t');
});

test('Delete key practice', async ({ page }) => {
  await page.goto('https://www.google.com/');

  const searchBox = page.getByRole('combobox', { name: 'Search' });

  await searchBox.fill('Playwright');
  await searchBox.press('Home');
  await searchBox.press('Delete');

  await expect(searchBox).toHaveValue('laywright');
});


test('Combined keyboard actions practice', async ({ page }) => {
  await page.goto('https://www.google.com/');

  const searchBox = page.getByRole('combobox', {
    name: 'Search'
  });

  // 1. Type text
  await searchBox.fill('Playwright Automation Testing');

  // 2. Move cursor to beginning
  await searchBox.press('Home');

  // 3. Select first three characters
  await searchBox.press('Shift+ArrowRight');
  await searchBox.press('Shift+ArrowRight');
  await searchBox.press('Shift+ArrowRight');

  // 4. Verify selected text
  const selectedText = await searchBox.evaluate(
    el => (el as HTMLInputElement).value.substring(
      (el as HTMLInputElement).selectionStart!,
      (el as HTMLInputElement).selectionEnd!
    )
  );

  expect(selectedText).toBe('Pla');

  // 5. Select all and delete
  await searchBox.press('Control+A');
  await searchBox.press('Backspace');

  await expect(searchBox).toHaveValue('');

  // 6. Type new text using keyboard
  await page.keyboard.type('Playwright');

  // 7. Move to end and delete last character
  await searchBox.press('End');
  await searchBox.press('Backspace');

  await expect(searchBox).toHaveValue('Playwrigh');
});
