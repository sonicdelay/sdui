import { expect, test } from "@playwright/test";

test("SdWaveBar computes fill width from value", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdWave");
  const fill = panel.locator(".sd-wavebar__fill");
  await expect(fill).toHaveAttribute("style", /width: 75%/);
  await panel.getByRole("slider", { name: "Wave value" }).fill("-1");
  await expect(fill).toHaveAttribute("style", /width: 0%/);
});
