import { expect, test } from "@playwright/test";

test("SdD3Graph renders points and emits click", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdD3Graph");
  await expect(panel.getByText("Scatter")).toBeVisible();
  await expect(panel.locator(".d3graph-point").first()).toBeVisible();
  await panel.getByRole("img", { name: "Scatter" }).click();
  await expect(page.getByTestId("event-log")).toContainText("click");
});
