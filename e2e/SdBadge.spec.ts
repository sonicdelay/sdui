import { expect, test } from "@playwright/test";

test("SdBadge renders its tone variants", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdBadge");

  await expect(panel.getByText("Neutral")).toHaveClass(/sd-badge--neutral/);
  await expect(panel.getByText("Success")).toHaveClass(/sd-badge--success/);
  await expect(panel.getByText("Warning")).toHaveClass(/sd-badge--warning/);
  await expect(panel.getByText("Danger")).toHaveClass(/sd-badge--danger/);
});
