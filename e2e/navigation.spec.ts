import { test, expect } from "@playwright/test";

test.describe("Sidebar navigation", () => {
  test("switches between games using the sidebar", async ({ page }) => {
    await page.goto("/games/snake");
    await expect(
      page.getByRole("application", { name: /snake game/i }),
    ).toBeVisible();

    await page.getByRole("link", { name: /minesweeper/i }).click();
    await expect(page).toHaveURL(/\/games\/minesweeper$/);
    await expect(
      page.getByRole("application", { name: /minesweeper game/i }),
    ).toBeVisible();
  });

  test("back link returns to the games list", async ({ page }) => {
    await page.goto("/games/minesweeper");

    await page.getByRole("link", { name: /back/i }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(
      page.getByRole("heading", { name: "MINI GAMES" }),
    ).toBeVisible();
  });
});
