"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button, Input, ToggleButton, toast } from "@heroui/react";
import { AppShell } from "@/components/app-shell";
import { useExpenses } from "@/components/expense-provider";
import { CategoryGlyph } from "@/components/icons";
import { categoryColor, categoryIconName, loadCategories, type Category } from "@/lib/categories";
import { fromDateInputValue, parseQuickEntry, toDateInputValue } from "@/lib/domain";
import { getStorageItem, removeStorageItem, setStorageItem } from "@/lib/storage";

const DRAFT_KEY = "spenze-draft";
const CATEGORY_KEY = "spenze-category";
const LEGACY_DRAFT_KEYS = ["spendtrace-draft"];
const LEGACY_CATEGORY_KEYS = ["spendtrace-category"];

const money = new Intl.NumberFormat("en-TH", {
  style: "currency",
  currency: "THB",
  maximumFractionDigits: 0,
});

function startOfDay(date = new Date()) {
  const value = new Date(date);
  value.setHours(0, 0, 0, 0);
  return value;
}

function totalSince(expenses: { amount: number; expenseDate: string }[], date: Date) {
  return expenses
    .filter((expense) => new Date(expense.expenseDate) >= date)
    .reduce((sum, expense) => sum + expense.amount, 0);
}

export default function Dashboard() {
  const { expenses, createExpense, deleteExpense, loading } = useExpenses();
  const [categories, setCategories] = useState<Category[]>([]);
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Food & Drink");
  const [expenseDate, setExpenseDate] = useState(toDateInputValue(new Date()));
  const [tags, setTags] = useState<string[]>([]);
  const [quick, setQuick] = useState("");
  const [quickWarning, setQuickWarning] = useState("");
  const [justSaved, setJustSaved] = useState(false);
  const amountRef = useRef<HTMLInputElement>(null);
  const toastKeyRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    amountRef.current?.focus();
    const storedCategories = loadCategories();
    setCategories(storedCategories);
    const draft = getStorageItem(DRAFT_KEY, LEGACY_DRAFT_KEYS);
    if (draft) {
      const value = JSON.parse(draft) as {
        amount?: string;
        description?: string;
        expenseDate?: string;
        tags?: string[];
      };
      setAmount(value.amount ?? "");
      setDescription(value.description ?? "");
      if (value.expenseDate) setExpenseDate(value.expenseDate);
      if (value.tags) setTags(value.tags);
    }
    const savedCategory = getStorageItem(CATEGORY_KEY, LEGACY_CATEGORY_KEYS);
    if (savedCategory && storedCategories.some((item) => item.name === savedCategory)) {
      setCategory(savedCategory);
    } else {
      setCategory(storedCategories[0]?.name ?? "Other");
    }
  }, []);

  useEffect(() => {
    setStorageItem(
      DRAFT_KEY,
      JSON.stringify({ amount, description, expenseDate, tags }),
      LEGACY_DRAFT_KEYS,
    );
  }, [amount, description, expenseDate, tags]);

  async function save(event: FormEvent) {
    event.preventDefault();
    const numericAmount = Number(amount);
    if (!(numericAmount > 0) || !description.trim()) return;
    const date = fromDateInputValue(expenseDate);
    const expense = await createExpense({
      amount: numericAmount,
      description: description.trim(),
      category,
      expenseDate: date.toISOString(),
      tags,
    });
    setJustSaved(true);
    setAmount("");
    setDescription("");
    setExpenseDate(toDateInputValue(new Date()));
    setTags([]);
    removeStorageItem(DRAFT_KEY, LEGACY_DRAFT_KEYS);
    setStorageItem(CATEGORY_KEY, category, LEGACY_CATEGORY_KEYS);
    window.setTimeout(() => setJustSaved(false), 700);

    if (toastKeyRef.current) toast.close(toastKeyRef.current);
    toastKeyRef.current = toast("Expense added", {
      timeout: 5000,
      variant: "success",
      actionProps: {
        children: "Undo",
        variant: "tertiary",
        onPress: () => {
          void deleteExpense(expense.id);
          if (toastKeyRef.current) toast.close(toastKeyRef.current);
          toastKeyRef.current = undefined;
        },
      },
    });
  }

  function applyQuickEntry() {
    const value = parseQuickEntry(quick);
    if (value.amount) setAmount(String(value.amount));
    setDescription(value.description);
    setExpenseDate(toDateInputValue(value.date));
    setTags(value.tags);
    setQuickWarning(value.uncertain ? "Check amount and description before saving." : "");
    setQuick("");
  }

  const today = startOfDay();
  const week = startOfDay();
  week.setDate(week.getDate() - ((week.getDay() + 6) % 7));
  const month = startOfDay();
  month.setDate(1);
  const recent = expenses.slice(0, 6);

  return (
    <AppShell>
      <header className="pagehead">
        <h1 className="title">Today</h1>
        <p className="subtitle">Add a spend, then keep moving.</p>
      </header>

      <div className="stack">
      <div className="hero">
        <form className={`card entry ${justSaved ? "entry-saved" : ""}`} onSubmit={save}>
          <div className="entry-ink" aria-hidden="true" />
          <h2>New expense</h2>
          <div className="amountrow">
            <span className="currency">฿</span>
            <input
              ref={amountRef}
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              className={`amount ${amount ? "has-value" : ""}`}
              inputMode="decimal"
              placeholder="0"
              aria-label="Amount"
            />
          </div>
          <div className="formgrid">
            <Input
              fullWidth
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="What was it for?"
              aria-label="Description"
            />
            <label className="fieldlabel">
              <span>Date</span>
              <Input
                fullWidth
                type="date"
                value={expenseDate}
                onChange={(event) => setExpenseDate(event.target.value)}
                aria-label="Expense date"
              />
            </label>
            <div className="chips" aria-label="Category">
              {categories.map((value) => (
                <ToggleButton
                  key={value.id}
                  isSelected={category === value.name}
                  onChange={(selected) => {
                    if (selected) setCategory(value.name);
                  }}
                >
                  <CategoryGlyph name={value.icon} size={15} />
                  {value.name}
                </ToggleButton>
              ))}
            </div>
            {tags.length > 0 && (
              <p className="tagline">Tags: {tags.map((tag) => `#${tag}`).join(" ")}</p>
            )}
            <Button fullWidth type="submit" variant="primary">
              Add expense
            </Button>
          </div>
        </form>

        <div className="grid">
          <div className="card">
            <div className="sectionhead">
              <h2>Quick entry</h2>
            </div>
            <p className="muted">Amount first. Optional: yesterday, #tags.</p>
            <div className="quickrow">
              <Input
                fullWidth
                value={quick}
                onChange={(event) => setQuick(event.target.value)}
                placeholder="120 lunch yesterday #work"
                aria-label="Quick entry"
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    applyQuickEntry();
                  }
                }}
              />
              <Button type="button" variant="primary" onPress={applyQuickEntry}>
                Fill form
              </Button>
            </div>
            {quickWarning && <p className="muted warning">{quickWarning}</p>}
          </div>
          <div className="grid stats">
            <div className={`card stat ${justSaved ? "stat-pulse" : ""}`}>
              <small>Today</small>
              <strong key={`today-${expenses.length}`}>{money.format(totalSince(expenses, today))}</strong>
            </div>
            <div className={`card stat ${justSaved ? "stat-pulse" : ""}`} style={{ animationDelay: "40ms" }}>
              <small>This week</small>
              <strong key={`week-${expenses.length}`}>{money.format(totalSince(expenses, week))}</strong>
            </div>
            <div className={`card stat ${justSaved ? "stat-pulse" : ""}`} style={{ animationDelay: "80ms" }}>
              <small>This month</small>
              <strong key={`month-${expenses.length}`}>{money.format(totalSince(expenses, month))}</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="sectionhead">
          <h2>Recent</h2>
          <Link className="link" href="/history">
            History →
          </Link>
        </div>
        {loading && <p className="muted">Loading…</p>}
        {!loading && recent.length === 0 && (
          <p className="muted">No expenses yet. Add one above.</p>
        )}
        {recent.map((expense) => (
          <div className="expense" key={expense.id}>
            <div
              className="icon"
              style={{
                background: `${categoryColor(expense.category, categories)}22`,
                color: categoryColor(expense.category, categories),
              }}
            >
              <CategoryGlyph name={categoryIconName(expense.category, categories)} size={20} />
            </div>
            <div className="expensebody">
              <strong>{expense.description}</strong>
              <small>
                {expense.category}
                {expense.tags.length > 0 ? ` · ${expense.tags.map((tag) => `#${tag}`).join(" ")}` : ""}
                {" · "}
                {new Date(expense.expenseDate).toLocaleString([], {
                  month: "short",
                  day: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </small>
            </div>
            <div className="price">{money.format(expense.amount)}</div>
          </div>
        ))}
      </div>
      </div>
    </AppShell>
  );
}
