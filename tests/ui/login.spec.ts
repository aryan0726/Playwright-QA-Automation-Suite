import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { users } from '../../test-data/users';

test.describe('Authentication Tests', () => {

  test('TC01 - Login with valid credentials', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);

    await login.navigate();

    await login.login(
      users.valid.username,
      users.valid.password
    );

    await expect(page).toHaveURL(/inventory.html/);
    await expect(inventory.title).toHaveText('Products');
  });

  test('TC02 - Login with invalid credentials', async ({ page }) => {
    const login = new LoginPage(page);

    await login.navigate();

    await login.login(
      users.invalid.username,
      users.invalid.password
    );

    await expect(login.errorMessage).toContainText(
      'Username and password do not match'
    );
  });

  test('TC03 - Login with locked account', async ({ page }) => {
    const login = new LoginPage(page);

    await login.navigate();

    await login.login(
      users.locked.username,
      users.locked.password
    );

    await expect(login.errorMessage).toContainText(
      'Sorry, this user has been locked out'
    );
  });

  test('TC04 - Login with empty credentials', async ({ page }) => {
    const login = new LoginPage(page);

    await login.navigate();
    await login.login('', '');

    await expect(login.errorMessage).toContainText(
      'Username is required'
    );
  });

});