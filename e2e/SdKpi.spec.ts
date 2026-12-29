import { expect, test } from "@playwright/test";

test("SdKpi renders label and value", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdKpi");
  await expect(panel.locator(".sd-kpi__label")).toHaveText("Requests");
  await expect(panel.locator(".sd-kpi__value")).toHaveText("128");
});
