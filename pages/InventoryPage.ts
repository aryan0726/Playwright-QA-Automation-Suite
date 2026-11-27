import { Page } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  get title() {
    return this.page.locator('.title');
  }

  get cartBadge() {
    return this.page.locator('.shopping_cart_badge');
  }

  async addProductToCart() {
    await this.page
      .locator('#add-to-cart-sauce-labs-backpack')
      .click();
  }

  async removeProductFromCart() {
    await this.page
      .locator('#remove-sauce-labs-backpack')
      .click();
  }

  async openCart() {
    await this.page.locator('.shopping_cart_link').click();
  }

  async logout() {
    await this.page.locator('#react-burger-menu-btn').click();
    await this.page.locator('#logout_sidebar_link').click();
  }
}