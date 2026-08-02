"use client";

import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Expense, ExpenseInput, ExpenseQuery, ExpenseRepository } from "@/lib/expense-repository";
import { LocalExpenseRepository } from "@/lib/local-expense-repository";

type ExpenseContextValue = {
  expenses: Expense[];
  loading: boolean;
  refresh: (query?: ExpenseQuery) => Promise<void>;
  createExpense: (input: ExpenseInput) => Promise<Expense>;
  updateExpense: (id: string, input: Partial<ExpenseInput>) => Promise<Expense>;
  deleteExpense: (id: string) => Promise<void>;
  duplicateExpense: (id: string) => Promise<Expense>;
  replaceExpenses: (expenses: Expense[]) => Promise<void>;
};

const ExpenseContext = createContext<ExpenseContextValue | null>(null);

export function ExpenseProvider({ children, repository }: { children: ReactNode; repository?: ExpenseRepository }) {
  const adapter = useMemo(() => repository ?? new LocalExpenseRepository(), [repository]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const refresh = useCallback(async (query?: ExpenseQuery) => {
    setExpenses(await adapter.list(query));
    setLoading(false);
  }, [adapter]);
  useEffect(() => { void refresh(); }, [refresh]);
  const createExpense = async (input: ExpenseInput) => { const value = await adapter.create(input); await refresh(); return value; };
  const updateExpense = async (id: string, input: Partial<ExpenseInput>) => { const value = await adapter.update(id, input); await refresh(); return value; };
  const deleteExpense = async (id: string) => { await adapter.remove(id); await refresh(); };
  const duplicateExpense = async (id: string) => {
    const source = expenses.find((expense) => expense.id === id);
    if (!source) throw new Error("Expense was not found");
    return createExpense({ amount: source.amount, description: `${source.description} (copy)`, category: source.category, expenseDate: new Date().toISOString(), merchant: source.merchant, note: source.note, tags: [...source.tags], paymentMethod: source.paymentMethod });
  };
  const replaceExpenses = async (values: Expense[]) => { await adapter.replaceAll(values); await refresh(); };
  return <ExpenseContext.Provider value={{ expenses, loading, refresh, createExpense, updateExpense, deleteExpense, duplicateExpense, replaceExpenses }}>{children}</ExpenseContext.Provider>;
}

export function useExpenses() {
  const value = useContext(ExpenseContext);
  if (!value) throw new Error("useExpenses must be used inside ExpenseProvider");
  return value;
}
