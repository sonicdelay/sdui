import { expect, test } from "@playwright/test";

test("SdCounter updates on clicks and eventIn commands", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdCounter");
  const value = panel.locator(".sd-counter__value");

  await expect(value).toHaveText("0");
  await panel.getByRole("button", { name: "Increment" }).click();
  await expect(value).toHaveText("2");
  await expect(page.getByTestId("event-log")).toContainText(
    'increment {"value":2}'
  );

  await panel.getByRole("button", { name: "Command +" }).click();
  await expect(value).toHaveText("4");
  await expect(page.getByTestId("event-log")).toContainText("increment");

  await panel.getByRole("button", { name: "Command reset" }).click();
  await expect(value).toHaveText("0");
});
