import { expect, test } from "@playwright/test";

test("SdWaveValue renders formatted value", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdWave");
  await expect(panel.locator(".sd-wavevalue__value")).toHaveText("0.5000");
  await panel.getByRole("slider", { name: "Wave value" }).fill("1");
  await expect(panel.locator(".sd-wavevalue__value")).toHaveText("1.0000");
});
