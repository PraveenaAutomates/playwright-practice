import { test, expect } from '@playwright/test';
test('Mouse hover practice', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  const getStarted = page.getByRole('link', {
    name: 'Get started'
  });

  await getStarted.hover();

  await expect(getStarted).toBeVisible();
});

test('Right click practice', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  await page.getByRole('link', { name: 'Get started' })
    .click({ button: 'right' });
});
test('Double click practice', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  const getStarted = page.getByRole('link', {
    name: 'Get started'
  });

  await getStarted.dblclick();
});

test('Drag and drop practice', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/drag-and-drop');

 const source = page.locator('#column-a');
const target = page.locator('#column-b');

// Verify initial content
await expect(source).toContainText('A');
await expect(target).toContainText('B');

// Perform drag and drop
await source.dragTo(target);

// Verify swapped content
await expect(source).toContainText('B');
await expect(target).toContainText('A');
});
                