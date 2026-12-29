import { expect, test } from "@playwright/test";

test("SdGauge reflects the selected wave value", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdWave");
  await expect(panel.locator(".sd-gauge text")).toHaveText("75%");
  await panel.getByRole("slider", { name: "Wave value" }).fill("-1");
  await expect(panel.locator(".sd-gauge text")).toHaveText("0%");
});
