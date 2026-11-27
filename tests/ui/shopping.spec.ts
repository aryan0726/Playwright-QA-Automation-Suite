import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { users } from '../../test-data/users';

test.describe('Shopping Workflow Tests', () => {

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);

    await login.navigate();

    await login.login(
      users.valid.username,
      users.valid.password
    );

    await expect(page).toHaveURL(/inventory.html/);
  });

  test('TC05 - Add product to shopping cart', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.addProductToCart();

    await expect(inventory.cartBadge).toHaveText('1');

    await inventory.openCart();

    // Verify navigation to the cart page
    await expect(page).toHaveURL(/cart\.html/);

    // Scope the locator to cart items
    const cartItems = page.locator(
      '.cart_item .inventory_item_name'
    );

    await expect(cartItems).toHaveCount(1);

    await expect(cartItems).toHaveText(
      'Sauce Labs Backpack'
    );
  });

  test('TC06 - Remove product from shopping cart', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.addProductToCart();

    await expect(inventory.cartBadge).toHaveText('1');

    await inventory.removeProductFromCart();

    await expect(inventory.cartBadge).toHaveCount(0);
  });

});