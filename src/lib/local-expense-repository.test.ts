import { beforeEach, describe, expect, it } from "vitest";
import { LocalExpenseRepository } from "./local-expense-repository";

const values = new Map<string, string>();
Object.defineProperty(globalThis, "localStorage", { value: { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => values.set(key, value), removeItem: (key: string) => values.delete(key) } });

describe("LocalExpenseRepository", () => {
  beforeEach(() => values.clear());
  it("persists create, update, query, and delete operations", async () => {
    const repository = new LocalExpenseRepository();
    await repository.replaceAll([]);
    const created = await repository.create({ amount: 120, description: "Lunch", category: "Food & Drink", expenseDate: new Date().toISOString(), tags: ["work"] });
    expect(await repository.list({ search: "work" })).toHaveLength(1);
    await repository.update(created.id, { description: "Team lunch" });
    expect((await repository.list())[0].description).toBe("Team lunch");
    await repository.remove(created.id);
    expect(await repository.list()).toEqual([]);
  });
});
