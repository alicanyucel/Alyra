import { expect, test } from "@playwright/test";

test("sayaç artar, azalır ve sıfırlanır", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Reaktif sayaç" })).toBeVisible();
  await expect(page.locator("output")).toHaveText("0");

  await page.getByRole("button", { name: "+" }).click();
  await expect(page.locator("output")).toHaveText("1");

  await page.getByRole("button", { name: "-" }).click();
  await expect(page.locator("output")).toHaveText("0");

  await page.getByRole("button", { name: "+" }).click();
  await page.getByRole("button", { name: "Sıfırla" }).click();
  await expect(page.locator("output")).toHaveText("0");
});
