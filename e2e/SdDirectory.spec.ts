import { expect, test } from "@playwright/test";

test("SdDirectory loads from its injected service and handles commands", async ({
  page
}) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdDirectory");

  await expect(panel.getByRole("button", { name: "Alpha" })).toBeVisible();
  await expect(panel.getByText("First entry")).toBeVisible();
  await expect(page.getByTestId("event-log")).toContainText("loaded");

  await panel.getByRole("button", { name: "Beta" }).click();
  await expect(page.getByTestId("event-log")).toContainText("select");

  await panel.getByRole("button", { name: "Command reload" }).click();
  await expect(page.getByTestId("event-log")).toContainText("reload");
});
