import { expect, test } from "@playwright/test";

test("creates, finds, edits, duplicates, and deletes an expense", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Amount").fill("120");
  await page.getByLabel("Description").fill("E2E lunch");
  await page.getByRole("button", { name: "Add expense" }).click();
  await expect(page.getByText("Expense added")).toBeVisible();

  await page.getByRole("link", { name: /History/ }).first().click();
  await page.getByLabel("Search expenses").fill("E2E lunch");
  await expect(page.getByText("E2E lunch", { exact: true })).toBeVisible();

  await page.getByRole("button", { name: "Edit" }).click();
  await page.getByLabel("Edit description").fill("E2E lunch edited");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("E2E lunch edited", { exact: true })).toBeVisible();

  await page.getByLabel("Search expenses").fill("");
  const original = page.locator(".expense").filter({
    has: page.getByText("E2E lunch edited", { exact: true }),
  });
  await original.getByRole("button", { name: "Duplicate" }).click();
  await expect(page.getByText("E2E lunch edited (copy)", { exact: true })).toBeVisible();

  page.once("dialog", (dialog) => dialog.accept());
  await original.getByRole("button", { name: "Delete" }).click();
  await expect(page.getByText("E2E lunch edited", { exact: true })).not.toBeVisible();
  await expect(page.getByText("E2E lunch edited (copy)", { exact: true })).toBeVisible();
});

test("quick entry fills amount, date, and tags", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Quick entry").fill("85 coffee yesterday #work");
  await page.getByRole("button", { name: "Fill form" }).click();
  await expect(page.getByLabel("Amount")).toHaveValue("85");
  await expect(page.getByLabel("Description")).toHaveValue("coffee");
  await expect(page.getByText("Tags: #work")).toBeVisible();
  await page.getByRole("button", { name: "Add expense" }).click();
  await expect(page.getByText("Expense added")).toBeVisible();
  await expect(page.getByText("#work")).toBeVisible();
});
