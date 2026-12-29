import { expect, test } from "@playwright/test";

test("demo toggles dark and light mode", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByTestId("theme-toggle");
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  await expect(toggle).toContainText("Dark mode");

  await toggle.click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(toggle).toContainText("Light mode");
  const darkBackground = await page.locator("body").evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(darkBackground).toBe("rgb(37, 37, 38)");

  await toggle.click();
  await expect(page.locator("html")).not.toHaveClass(/dark/);
});
