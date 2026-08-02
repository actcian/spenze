import {
  Expense,
  ExpenseInput,
  ExpenseNotFoundError,
  ExpenseQuery,
  ExpenseRepository,
} from "./expense-repository";

const STORAGE_KEY = "spendtrace.expenses.v1";

function createSeedExpenses(now = new Date()): Expense[] {
  const at = (daysAgo: number, hour: number, minute: number) => {
    const date = new Date(now);
    date.setDate(date.getDate() - daysAgo);
    date.setHours(hour, minute, 0, 0);
    return date.toISOString();
  };
  const rows: Array<[number, string, string, number, number, string?]> = [
    [85, "Morning coffee", "Food & Drink", 0, 8, "Roots Coffee"],
    [180, "Lunch with Pim", "Food & Drink", 0, 12, "Somsak Noodle"],
    [880, "Phone case", "Shopping", 0, 15],
    [240, "Grab to office", "Transport", 1, 8, "Grab"],
    [1290, "Groceries", "Shopping", 1, 18, "Tops"],
    [430, "Pharmacy", "Health", 3, 17, "Boots"],
  ];
  return rows.map(([amount, description, category, days, hour, merchant], index) => {
    const timestamp = at(days, hour, index * 7);
    return {
      id: `sample-${index + 1}`,
      amount,
      description,
      category,
      expenseDate: timestamp,
      merchant,
      tags: index === 3 ? ["work"] : [],
      paymentMethod: index % 2 ? "Card" : "Cash",
      createdAt: timestamp,
      updatedAt: timestamp,
    };
  });
}

export class LocalExpenseRepository implements ExpenseRepository {
  private read(): Expense[] {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      const seed = createSeedExpenses();
      this.write(seed);
      return seed;
    }
    try {
      const value: unknown = JSON.parse(stored);
      return Array.isArray(value) ? (value as Expense[]) : [];
    } catch {
      return [];
    }
  }

  private write(expenses: Expense[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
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
