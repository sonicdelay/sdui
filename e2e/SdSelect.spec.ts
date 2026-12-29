import { expect, test } from "@playwright/test";

test("SdSelect emits change events", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdSelect");
  await panel.getByRole("combobox", { name: "Source" }).selectOption("cos");
  await expect(page.getByTestId("event-log")).toContainText(
    'change {"value":"cos"}'
  );
});
