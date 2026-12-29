import { expect, test } from "@playwright/test";

test("SdPane renders value and children", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdPane");
  await expect(panel.locator(".sd-pane")).toContainText("Pane content");
  await expect(panel.locator(".sd-pane")).toContainText("Nested child");
});
