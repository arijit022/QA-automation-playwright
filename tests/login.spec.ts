//Test Login
import { test, expect } from '@playwright/test';

test('user can login successfully', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await
  page.getByPlaceholder('Username').fill('standard_user');

  await
  page.getByPlaceholder('Password').fill('secret_sauce');

  await page.getByRole('button',{name:'Login'}).click();
  await expect(page).toHaveURL(/inventory/);
});
//Test Wrong Password
test('User cnanot login with wrong Password', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('wrong_password');
  await page.locator('#login-button').click();
  await expect(page.locator('[data-test="error"]')).toBeVisible();
});
//Test Empty login
test('user cannot login with empty fields',async({page})=>{
  await page.goto('https://www.saucedemo.com/');
  await page.locator('#login-button').click();
  await expect(page.locator('[data-test="error"]')).toBeVisible();
})
