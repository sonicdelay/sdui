import { expect, test } from "@playwright/test";

test("SdCard captures nested child button events", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdCard");

  await expect(panel.getByRole("heading", { name: /SdCard/ })).toBeVisible();
  await panel.getByRole("button", { name: "Captured action" }).click();
  await expect(page.getByTestId("event-log")).toContainText(
    'click {"value":"Captured action"}'
  );
});
