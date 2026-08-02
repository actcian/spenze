import { describe, expect, it } from "vitest";
import {
  escapeCsv,
  expenseSchema,
  fromDateInputValue,
  parseQuickEntry,
  storedExpenseSchema,
  summarize,
  toDateInputValue,
} from "./domain";

describe("expense validation", () => {
  it("rejects zero and blank descriptions", () =>
    expect(
      expenseSchema.safeParse({
        amount: 0,
        description: "",
        category: "Food",
        expenseDate: new Date(),
      }).success,
    ).toBe(false));

  it("accepts a valid expense", () =>
    expect(
      expenseSchema.safeParse({
        amount: 85,
        description: "coffee",
        category: "Food",
        expenseDate: new Date(),
      }).success,
    ).toBe(true));
});

describe("stored expense backup", () => {
  it("rejects incomplete backup rows", () =>
    expect(
      storedExpenseSchema.safeParse({
        id: "1",
        amount: 10,
      }).success,
    ).toBe(false));
});

describe("quick entry", () =>
  it("parses amount, relative date, and tags", () => {
    const now = new Date("2026-08-02T12:00:00");
    const parsed = parseQuickEntry("350 grab yesterday #work", now);
    expect(parsed.amount).toBe(350);
    expect(parsed.description).toBe("grab");
    expect(parsed.tags).toEqual(["work"]);
    expect(parsed.date.getDate()).toBe(1);
  }));

describe("csv", () =>
  it("escapes commas, quotes, and formula injection", () => {
    expect(escapeCsv('a,"b"')).toBe('"a,""b"""');
    expect(escapeCsv("=cmd")).toBe("'=cmd");
  }));

describe("summary", () =>
  it("filters dates and totals values", () =>
    expect(
      summarize(
        [
          { amount: 10, expenseDate: new Date("2026-08-01") },
          { amount: 50, expenseDate: new Date("2026-07-01") },
        ],
        new Date("2026-08-01"),
        new Date("2026-08-02"),
      ),
    ).toBe(10)));

describe("date inputs", () => {
  it("round-trips local date values", () => {
    const date = fromDateInputValue("2026-08-02", new Date("2026-08-02T15:30:00"));
    expect(toDateInputValue(date)).toBe("2026-08-02");
    expect(date.getHours()).toBe(15);
  });
});
