import { test, expect } from "@playwright/test";

test.describe("Games list page", () => {
  test("shows the title and game cards", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: "MINI GAMES" }),
    ).toBeVisible();
    await expect(page.getByRole("button", { name: /snake/i })).toBeVisible();
    await expect(
      page.getByRole("button", { name: /minesweeper/i }),
    ).toBeVisible();
  });

  test("opens Snake from a game card", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /snake/i }).click();

    await expect(page).toHaveURL(/\/games\/snake$/);
    await expect(
      page.getByRole("application", { name: /snake game/i }),
    ).toBeVisible();
  });
});
