import { expect, test } from "@playwright/test";

test("SdTree renders items and emits select through eventIn", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdTree");
  await expect(panel.getByRole("tree")).toBeVisible();
  await panel.getByText("index.ts").click();
  await expect(page.getByTestId("event-log")).toContainText('select {"item":');
  await panel.getByRole("button", { name: "Command select" }).click();
  await expect(page.getByTestId("event-log")).toContainText(
    'select {"key":"readme"}'
  );
});
