"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Button, Input, buttonVariants } from "@heroui/react";
import { AppShell } from "@/components/app-shell";
import { FieldSelect } from "@/components/field-select";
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

      <div className="stack">
      <div className="card">
        <div className="filtergrid">
          <Input
            fullWidth
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search description or tags…"
            aria-label="Search expenses"
          />
          <FieldSelect
            aria-label="Filter by category"
            value={category || "__all__"}
            onChange={(value) => setCategory(value === "__all__" ? "" : value)}
            options={[
              { id: "__all__", label: "All categories" },
              ...categoryOptions.map((value) => ({ id: value, label: value })),
            ]}
          />
          <FieldSelect
            aria-label="Sort expenses"
            value={sort}
            onChange={setSort}
            options={[
              { id: "newest", label: "Newest first" },
              { id: "oldest", label: "Oldest first" },
              { id: "highest", label: "Highest first" },
              { id: "lowest", label: "Lowest first" },
            ]}
          />
        </div>
      </div>

      {editing && (
        <form className="card" onSubmit={saveEdit}>
          <div className="sectionhead">
            <h2>Edit expense</h2>
            <Button size="sm" variant="ghost" type="button" onPress={() => setEditing(null)}>
              Cancel
            </Button>
          </div>
          <div className="formgrid">
            <label className="fieldlabel">
              <span>Amount</span>
              <Input
                fullWidth
                value={editAmount}
                onChange={(event) => setEditAmount(event.target.value)}
                inputMode="decimal"
                aria-label="Edit amount"
              />
            </label>
            <label className="fieldlabel">
              <span>Description</span>
              <Input
                fullWidth
                value={editDescription}
                onChange={(event) => setEditDescription(event.target.value)}
                aria-label="Edit description"
              />
            </label>
            <label className="fieldlabel">
              <span>Category</span>
              <FieldSelect
                aria-label="Edit category"
                value={editCategory}
                onChange={setEditCategory}
                options={categoryOptions.map((value) => ({ id: value, label: value }))}
              />
            </label>
            <label className="fieldlabel">
              <span>Date</span>
              <Input
                fullWidth
                type="date"
                value={editDate}
                onChange={(event) => setEditDate(event.target.value)}
                aria-label="Edit date"
              />
            </label>
            <label className="fieldlabel">
              <span>Tags</span>
              <Input
                fullWidth
                value={editTags}
                onChange={(event) => setEditTags(event.target.value)}
                placeholder="work travel"
                aria-label="Edit tags"
              />
            </label>
            <Button fullWidth type="submit" variant="primary">
              Save changes
            </Button>
          </div>
        </form>
      )}

      {loading && <p className="muted">Loading…</p>}

      {!loading && filtered.length === 0 && (
        <div className="card empty">
          <h2>{expenses.length === 0 ? "No expenses yet" : "No matches"}</h2>
          <p className="muted">
            {expenses.length === 0
              ? "Add your first expense from Today."
              : "Try a different search or clear filters."}
          </p>
          {expenses.length === 0 ? (
            <Link className={buttonVariants({ variant: "primary" })} href="/">
              Go to Today
            </Link>
          ) : hasFilters ? (
            <Button
              variant="primary"
              onPress={() => {
                setSearch("");
                setCategory("");
              }}
            >
              Clear filters
            </Button>
          ) : null}
        </div>
      )}

      {[...groups].map(([day, items]) => (
        <section className="day-section" key={day}>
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
                  <Button size="sm" variant="secondary" onPress={() => startEdit(expense)}>
                    Edit
                  </Button>
                  <Button size="sm" variant="secondary" onPress={() => void duplicateExpense(expense.id)}>
                    Duplicate
                  </Button>
                  <Button size="sm" variant="danger-soft" onPress={() => void remove(expense.id)}>
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
      </div>
    </AppShell>
  );
}
