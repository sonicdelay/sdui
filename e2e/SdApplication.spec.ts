import { expect, test } from "@playwright/test";

test("SdApplication emits theme, navigate and logout events", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdApplication");
  await expect(panel.getByText("sdUI")).toBeVisible();
  await expect(panel.getByRole("button", { name: /Dashboard/ })).toHaveClass(
    /sd-application__nav-item--active/
  );
  await panel.getByRole("button", { name: "Toggle theme" }).click();
  await expect(page.getByTestId("event-log")).toContainText("toggle-theme");
  await panel.getByRole("button", { name: /Admin/ }).click();
  await expect(page.getByTestId("event-log")).toContainText(
    'navigate {"href":"/admin"}'
  );
  await panel.getByRole("button", { name: "Logout" }).click();
  await expect(page.getByTestId("event-log")).toContainText("logout");
});
