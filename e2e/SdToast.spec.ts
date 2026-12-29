import { expect, test } from "@playwright/test";

test("SdToast renders message and emits dismiss", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdSelect");
  await panel.getByRole("button", { name: "Show toast" }).click();
  const toast = panel.locator(".sd-toast--success");
  await expect(toast).toContainText("Selected sin");
  await toast.click();
  await expect(page.getByTestId("event-log")).toContainText(
    'dismiss {"id":"demo"}'
  );
});
