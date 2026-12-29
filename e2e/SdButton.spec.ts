import { expect, test } from "@playwright/test";

test("SdButton emits click events for its variant buttons", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdButton");

  await expect(panel.getByRole("button", { name: "Primary" })).toHaveClass(
    /sd-button--primary/
  );
  await panel.getByRole("button", { name: "Danger" }).click();
  await expect(page.getByTestId("event-log")).toContainText(
    'click {"value":"Danger"}'
  );

  await expect(panel.getByRole("button", { name: "Disabled" })).toBeDisabled();
});
