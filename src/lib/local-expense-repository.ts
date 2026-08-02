import {
  Expense,
  ExpenseInput,
  ExpenseNotFoundError,
  ExpenseQuery,
  ExpenseRepository,
} from "./expense-repository";
import { getStorageItem, setStorageItem } from "./storage";

const STORAGE_KEY = "spenze.expenses.v1";
const LEGACY_STORAGE_KEYS = ["spendtrace.expenses.v1"];

export class LocalExpenseRepository implements ExpenseRepository {
  private read(): Expense[] {
    const stored = getStorageItem(STORAGE_KEY, LEGACY_STORAGE_KEYS);
    if (!stored) return [];
    try {
      const value: unknown = JSON.parse(stored);
      return Array.isArray(value) ? (value as Expense[]) : [];
    } catch {
      return [];
    }
  }

  private write(expenses: Expense[]) {
    setStorageItem(STORAGE_KEY, JSON.stringify(expenses), LEGACY_STORAGE_KEYS);
  }

  async list(query: ExpenseQuery = {}) {
    let expenses = this.read();
    const search = query.search?.trim().toLocaleLowerCase();
    if (search) {
      expenses = expenses.filter((expense) =>
        [expense.description, expense.merchant, expense.note, ...expense.tags]
          .filter(Boolean)
          .some((value) => value?.toLocaleLowerCase().includes(search)),
      );
    }
    if (query.category) expenses = expenses.filter((expense) => expense.category === query.category);
    if (query.minimum !== undefined) expenses = expenses.filter((expense) => expense.amount >= query.minimum!);
    if (query.maximum !== undefined) expenses = expenses.filter((expense) => expense.amount <= query.maximum!);
    return expenses.toSorted((a, b) => {
      if (query.sort === "oldest") return a.expenseDate.localeCompare(b.expenseDate);
      if (query.sort === "highest") return b.amount - a.amount;
      if (query.sort === "lowest") return a.amount - b.amount;
      return b.expenseDate.localeCompare(a.expenseDate);
    });
  }

  async create(input: ExpenseInput) {
    const now = new Date().toISOString();
    const expense: Expense = { ...input, id: crypto.randomUUID(), createdAt: now, updatedAt: now };
    this.write([expense, ...this.read()]);
    return expense;
  }

  async update(id: string, input: Partial<ExpenseInput>) {
    const expenses = this.read();
    const index = expenses.findIndex((expense) => expense.id === id);
    if (index < 0) throw new ExpenseNotFoundError(id);
    expenses[index] = { ...expenses[index], ...input, updatedAt: new Date().toISOString() };
    this.write(expenses);
    return expenses[index];
  }

  async remove(id: string) {
    const expenses = this.read();
    if (!expenses.some((expense) => expense.id === id)) throw new ExpenseNotFoundError(id);
    this.write(expenses.filter((expense) => expense.id !== id));
  }

  async replaceAll(expenses: Expense[]) {
    this.write(expenses);
  }
}
