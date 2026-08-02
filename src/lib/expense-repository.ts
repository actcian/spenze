export type Expense = {
  id: string;
  amount: number;
  description: string;
  category: string;
  expenseDate: string;
  merchant?: string;
  note?: string;
  tags: string[];
  paymentMethod?: string;
  createdAt: string;
  updatedAt: string;
};

export type ExpenseInput = Omit<Expense, "id" | "createdAt" | "updatedAt">;

export type ExpenseQuery = {
  search?: string;
  category?: string;
  minimum?: number;
  maximum?: number;
  sort?: "newest" | "oldest" | "highest" | "lowest";
};

export interface ExpenseRepository {
  list(query?: ExpenseQuery): Promise<Expense[]>;
  create(input: ExpenseInput): Promise<Expense>;
  update(id: string, input: Partial<ExpenseInput>): Promise<Expense>;
  remove(id: string): Promise<void>;
  replaceAll(expenses: Expense[]): Promise<void>;
}

export class ExpenseNotFoundError extends Error {
  constructor(id: string) {
    super(`Expense ${id} was not found`);
    this.name = "ExpenseNotFoundError";
  }
}
