import { expect, test } from "@playwright/test";

test("SdCheckbox emits boolean change events", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdKpi");
  const checkbox = panel.getByRole("checkbox", { name: "Enabled" });
  await expect(checkbox).not.toBeChecked();
  await checkbox.check();
  await expect(page.getByTestId("event-log")).toContainText(
    'change {"value":true}'
  );
});
