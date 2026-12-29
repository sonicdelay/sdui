import { expect, test } from "@playwright/test";

test("SdPageHeader renders title and subtitle", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdPageHeader");
  await expect(panel.getByRole("heading", { name: "Signal overview" })).toBeVisible();
  await expect(panel.locator(".sd-page-header__subtitle")).toHaveText(
    "Reusable components"
  );
});
