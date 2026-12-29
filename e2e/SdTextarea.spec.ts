import { expect, test } from "@playwright/test";

test("SdTextarea emits change events", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdSelect");
  await panel.getByRole("textbox", { name: "Notes" }).fill("note");
  await expect(page.getByTestId("event-log")).toContainText(
    'change {"value":"note"}'
  );
});
