import { test, expect } from "@playwright/test";

test("页面标题", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/群兴供应商金融系统/);
});
