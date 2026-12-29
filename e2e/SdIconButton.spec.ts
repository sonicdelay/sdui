import { expect, test } from "@playwright/test";

test("SdIconButton emits click events", async ({ page }) => {
  await page.goto("/");
  const button = page.getByTestId("panel-SdKpi").getByTitle("Refresh");
  await expect(button).toHaveClass(/sd-icon-button/);
  await button.click();
  await expect(page.getByTestId("event-log")).toContainText('click {"value":"refresh"}');
});
