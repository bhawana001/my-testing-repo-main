// @ts-check
const { test, expect } = require("@playwright/test");

test("account card section matches the baseline", async ({ page }) => {
  await page.goto("/bank-clone-app/open-account");

  await page.getByRole("button", { name: /High-Yield Savings/ }).click();

  // The card grid has no role of its own, so the screenshot targets its container.
  const accountCards = page.locator(".b-options");
  await expect(accountCards).toHaveScreenshot("account-cards-hysa.png");
});
