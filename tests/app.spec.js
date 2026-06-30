const { test, expect } = require("@playwright/test");

test("shows message when button is clicked", async ({ page }) => {
  await page.goto("/");

  const message = page.locator("#message");
  await expect(message).toBeHidden();

  await page.getByRole("button", { name: "Show message" }).click();

  await expect(message).toBeVisible();
  await expect(message).toHaveText("Hello from CircleCI!");
});
