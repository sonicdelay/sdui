import { expect, test } from "@playwright/test";

test("SdSplitHandle resizes via drag and keyboard and resets on double-click", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdSplitHandle");
  const handle = panel.getByRole("separator", { name: "Resize pane" });
  const pane = panel.locator(".demo__split-pane");

  await handle.scrollIntoViewIfNeeded();
  await expect(pane).toContainText("224px");

  const box = await handle.boundingBox();
  if (!box) throw new Error("Missing separator bounding box");
  const y = box.y + box.height / 2;
  await page.mouse.move(box.x + box.width / 2, y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 + 40, y, { steps: 5 });
  await page.mouse.up();
  await expect(pane).toContainText("264px");

  await handle.focus();
  await page.keyboard.press("ArrowRight");
  await expect(pane).toContainText("280px");
  await handle.dblclick();
  await expect(pane).toContainText("224px");
  await expect(page.getByTestId("event-log")).toContainText("reset");
});
