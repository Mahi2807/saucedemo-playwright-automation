const { test, expect } = require('@playwright/test');

test('valid user can log in, add an item to the cart and start checkout', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory/);

    await page.locator('[data-test="inventory-item-name"]').first().click();
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/cart/);

    await page.locator('#checkout').click();
    await expect(page).toHaveURL(/checkout-step-one/);
});
