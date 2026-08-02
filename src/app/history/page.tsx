"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { PageTitle } from "@/components/page-title";
import { useExpenses } from "@/components/expense-provider";
import { CategoryGlyph } from "@/components/icons";
import { categoryColor, categoryIconName, loadCategories, type Category } from "@/lib/categories";
import { fromDateInputValue, toDateInputValue } from "@/lib/domain";
import { Expense } from "@/lib/expense-repository";

const money = new Intl.NumberFormat("en-TH", {
  style: "currency",
  currency: "THB",
  maximumFractionDigits: 0,
});

export default function History() {
  const { expenses, deleteExpense, duplicateExpense, updateExpense, loading } = useExpenses();
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("newest");
  const [editing, setEditing] = useState<Expense | null>(null);
  const [editAmount, setEditAmount] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editTags, setEditTags] = useState("");

  useEffect(() => {
    setCategories(loadCategories());
  }, []);

  const categoryOptions = useMemo(() => {
    const names = new Set(categories.map((item) => item.name));
    for (const expense of expenses) names.add(expense.category);
    return [...names].toSorted();
  }, [categories, expenses]);

  const filtered = useMemo(
    () =>
      expenses
        .filter((expense) => !category || expense.category === category)
        .filter((expense) =>
          `${expense.description} ${expense.tags.join(" ")}`
            .toLowerCase()
            .includes(search.toLowerCase()),
        )
        .toSorted((a, b) =>
          sort === "oldest"
            ? a.expenseDate.localeCompare(b.expenseDate)
            : sort === "highest"
              ? b.amount - a.amount
              : sort === "lowest"
                ? a.amount - b.amount
                : b.expenseDate.localeCompare(a.expenseDate),
        ),
    [expenses, search, category, sort],
  );

  const groups = filtered.reduce((result, expense) => {
    const day = new Date(expense.expenseDate).toLocaleDateString([], {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
    const items = result.get(day) ?? [];
    items.push(expense);
    result.set(day, items);
    return result;
  }, new Map<string, typeof filtered>());

  const hasFilters = Boolean(search || category);

  function startEdit(expense: Expense) {
    setEditing(expense);
    setEditAmount(String(expense.amount));
    setEditDescription(expense.description);
    setEditCategory(expense.category);
    setEditDate(toDateInputValue(new Date(expense.expenseDate)));
    setEditTags(expense.tags.join(" "));
  }

  async function saveEdit(event: FormEvent) {
    event.preventDefault();
    if (!editing) return;
    const amount = Number(editAmount);
    if (!(amount > 0) || !editDescription.trim()) return;
    const nextDate = fromDateInputValue(editDate, new Date(editing.expenseDate));
    await updateExpense(editing.id, {
      amount,
      description: editDescription.trim(),
      category: editCategory,
      expenseDate: nextDate.toISOString(),
      tags: editTags
        .split(/[\s,]+/)
        .map((tag) => tag.replace(/^#/, "").trim())
        .filter(Boolean),
    });
    setEditing(null);
  }

  async function remove(id: string) {
    if (window.confirm("Delete this expense?")) await deleteExpense(id);
  }

  return (
    <AppShell>
      <PageTitle title="History" description="Search, edit, and clean up past expenses." />

      <div className="card" style={{ marginTop: 24 }}>
        <div className="filtergrid">
          <input
            className="field"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search description or tags…"
            aria-label="Search expenses"
          />
          <select
            className="field"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter by category"
          >
            <option value="">All categories</option>
            {categoryOptions.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
          <select
            className="field"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            aria-label="Sort expenses"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="highest">Highest first</option>
            <option value="lowest">Lowest first</option>
          </select>
        </div>
      </div>

      {editing && (
        <form className="card" style={{ marginTop: 18 }} onSubmit={saveEdit}>
          <div className="sectionhead">
            <h2>Edit expense</h2>
            <button className="link" type="button" onClick={() => setEditing(null)}>
              Cancel
            </button>
          </div>
          <div className="formgrid">
            <label className="fieldlabel">
              <span>Amount</span>
              <input
                className="field"
                value={editAmount}
                onChange={(event) => setEditAmount(event.target.value)}
                inputMode="decimal"
                aria-label="Edit amount"
              />
            </label>
            <label className="fieldlabel">
              <span>Description</span>
              <input
                className="field"
                value={editDescription}
                onChange={(event) => setEditDescription(event.target.value)}
                aria-label="Edit description"
              />
            </label>
            <label className="fieldlabel">
              <span>Category</span>
              <select
                className="field"
                value={editCategory}
                onChange={(event) => setEditCategory(event.target.value)}
                aria-label="Edit category"
              >
                {categoryOptions.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
            <label className="fieldlabel">
              <span>Date</span>
              <input
                className="field"
                type="date"
                value={editDate}
                onChange={(event) => setEditDate(event.target.value)}
                aria-label="Edit date"
              />
            </label>
            <label className="fieldlabel">
              <span>Tags</span>
              <input
                className="field"
                value={editTags}
                onChange={(event) => setEditTags(event.target.value)}
                placeholder="work travel"
                aria-label="Edit tags"
              />
            </label>
            <button className="button" type="submit">
              Save changes
            </button>
          </div>
        </form>
      )}

      {loading && <p className="muted" style={{ marginTop: 24 }}>Loading…</p>}

      {!loading && filtered.length === 0 && (
        <div className="card empty">
          <h2>{expenses.length === 0 ? "No expenses yet" : "No matches"}</h2>
          <p className="muted">
            {expenses.length === 0
              ? "Add your first expense from Today."
              : "Try a different search or clear filters."}
          </p>
          {expenses.length === 0 ? (
            <Link className="button" href="/" style={{ display: "inline-block", marginTop: 12 }}>
              Go to Today
            </Link>
          ) : hasFilters ? (
            <button
              className="button"
              style={{ marginTop: 12 }}
              onClick={() => {
                setSearch("");
                setCategory("");
              }}
            >
              Clear filters
            </button>
          ) : null}
        </div>
      )}

      {[...groups].map(([day, items]) => (
        <section key={day} style={{ marginTop: 26 }}>
          <div className="sectionhead">
            <h2>{day}</h2>
            <span className="muted">
              {money.format(items.reduce((sum, expense) => sum + expense.amount, 0))}
            </span>
          </div>
          <div className="card">
            {items.map((expense) => (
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
                    {expense.tags.length > 0
                      ? ` · ${expense.tags.map((tag) => `#${tag}`).join(" ")}`
                      : ""}
                    {" · "}
                    {new Date(expense.expenseDate).toLocaleTimeString([], {
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </small>
                </div>
                <div className="price">{money.format(expense.amount)}</div>
                <div className="actions">
                  <button type="button" onClick={() => startEdit(expense)}>
                    Edit
                  </button>
                  <button type="button" onClick={() => duplicateExpense(expense.id)}>
                    Duplicate
                  </button>
                  <button className="danger" type="button" onClick={() => remove(expense.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </AppShell>
  );
}
