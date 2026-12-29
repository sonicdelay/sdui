import { expect, test } from "@playwright/test";

test("SdDummy renders formatted values and reacts to eventIn actions", async ({
  page
}) => {
  await page.goto("/");
  const panel = page.getByTestId("panel-SdDummy");

  await expect(panel.getByRole("heading", { name: "Message" })).toBeVisible();
  await expect(panel.getByText('{"status":"ready","count":3}')).toBeVisible();

  await panel.getByRole("button", { name: "Send ping" }).click();
  await expect(page.getByTestId("event-log")).toContainText("dummy-action");
  await expect(page.getByTestId("event-log")).toContainText("ping");
});
