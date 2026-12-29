import { expect, test } from "@playwright/test";

test("SdBreadcrumb emits select events", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdPageHeader");
  await panel.getByText("Signals").click();
  await expect(page.getByTestId("event-log")).toContainText("select");
  await expect(page.getByTestId("event-log")).toContainText("Signals");
});
