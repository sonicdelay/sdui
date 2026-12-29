import { expect, test } from "@playwright/test";

test("SdText renders tones and emits click events", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdText");

  await expect(panel.getByText("Default paragraph")).toHaveClass(/sd-text--default/);
  await expect(panel.getByText("Muted text")).toHaveClass(/sd-text--muted/);
  await expect(panel.getByRole("heading", { name: "Subheading" })).toBeVisible();

  await panel.getByText("Success text").click();
  await expect(page.getByTestId("event-log")).toContainText(
    'click {"value":"Success text"}'
  );
});
