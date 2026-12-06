import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('logs in with valid credentials and shows the product inventory', async ({
  page,
}) => {
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
});

test('shows an error when logging in with invalid credentials', async ({
  page,
}) => {
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('invalid_password');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(
    page.getByText(
      'Epic sadface: Username and password do not match any user in this service',
    ),
  ).toBeVisible();
});

test('adds a product to the cart', async ({ page }) => {
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Products', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.getByRole('button', { name: 'Cart, 1' }).click();

  await expect(page.getByText('Your Cart', { exact: true })).toBeVisible();
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
});
