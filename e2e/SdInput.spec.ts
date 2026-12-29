import { expect, test } from "@playwright/test";

test("SdInput emits change and submit events", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdInput");

  const search = panel.getByPlaceholder("Type and press Enter");
  await search.fill("playwright");
  await expect(page.getByTestId("event-log")).toContainText(
    'change {"value":"playwright"}'
  );
  await search.press("Enter");
  await expect(page.getByTestId("event-log")).toContainText(
    'submit {"value":"playwright"}'
  );
  await expect(panel.getByText("Invalid")).toBeVisible();
});
