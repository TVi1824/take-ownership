import { test, expect } from '@playwright/test'

test('customer can place an order end to end', async ({ page }) => {
  // Start from home page
  await page.goto('http://localhost:5173')

  // Home page shows products
  await expect(page.locator('[data-testid="product-grid"]')).toBeVisible()
  const cards = page.locator('[data-testid="product-card"]')
  await expect(cards).toHaveCount(10)

  // Click the first in-stock product (MacBook Air M1 - stock 4)
  await cards.first().click()

  // On product page - add to cart
  await expect(page.locator('[data-testid="add-to-cart-btn"]')).toBeVisible()
  await page.locator('[data-testid="add-to-cart-btn"]').click()

  // Header cart count should show 1
  await expect(page.locator('[data-testid="cart-count"]')).toHaveText('1')

  // Go to cart
  await page.locator('[data-testid="cart-link"]').click()
  await expect(page.locator('[data-testid="cart-row"]')).toHaveCount(1)

  // Change quantity to 2
  const qtyInput = page.locator('[data-testid="cart-qty-input"]')
  await qtyInput.fill('2')
  await qtyInput.blur()

  // Go to checkout
  await page.locator('[data-testid="checkout-btn"]').click()

  // Fill in checkout form
  await page.locator('[data-testid="input-name"]').fill('Nguyen Van A')
  await page.locator('[data-testid="input-phone"]').fill('0901234567')
  await page.locator('[data-testid="input-email"]').fill('test@example.com')
  await page.locator('[data-testid="input-address"]').fill('123 Test Street, Hanoi')

  // Place order
  await page.locator('[data-testid="place-order-btn"]').click()

  // Confirmation page shows order code
  await expect(page.locator('[data-testid="order-code"]')).toBeVisible()
  const orderCode = await page.locator('[data-testid="order-code"]').textContent()
  expect(orderCode).toMatch(/^TO-/)

  // Check admin orders shows the new order
  await page.goto('http://localhost:5173/admin/orders')
  await expect(page.locator('[data-testid="order-row"]').first()).toBeVisible()
  const firstRow = page.locator('[data-testid="order-row"]').first()
  await expect(firstRow).toContainText(orderCode!)
})
