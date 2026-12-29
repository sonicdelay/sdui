import { expect, test } from "@playwright/test";

test("SdWave formats the selected source value", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdWave");
  await expect(panel.locator(".sd-wave__value")).toHaveText("0.5000");
  await panel.getByRole("slider", { name: "Wave value" }).fill("0");
  await expect(panel.locator(".sd-wave__value")).toHaveText("0.0000");
});
