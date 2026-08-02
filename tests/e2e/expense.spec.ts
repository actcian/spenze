import { expect, test } from "@playwright/test";

test("creates, finds, edits, duplicates, and deletes an expense", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Amount").fill("120");
  await page.getByLabel("Description").fill("E2E lunch");
  await page.getByRole("button", { name: /Add expense/ }).click();
  await expect(page.getByText("Expense added")).toBeVisible();

  await page.getByRole("link", { name: /History/ }).first().click();
  await page.getByLabel("Search expenses").fill("E2E lunch");
  await expect(page.getByText("E2E lunch", { exact: true })).toBeVisible();

  page.once("dialog", (dialog) => dialog.accept("E2E lunch edited"));
  await page.getByRole("button", { name: "Edit" }).click();
  await expect(page.getByText("E2E lunch edited", { exact: true })).toBeVisible();

  await page.getByLabel("Search expenses").fill("");
  const row = page.locator(".expense").filter({ hasText: "E2E lunch edited" });
  await row.getByRole("button", { name: "Duplicate" }).click();
  await expect(page.getByText("E2E lunch edited (copy)", { exact: true })).toBeVisible();

  page.once("dialog", (dialog) => dialog.accept());
  await row.getByRole("button", { name: "Delete" }).click();
  await expect(page.getByText("E2E lunch edited", { exact: true })).not.toBeVisible();
});
