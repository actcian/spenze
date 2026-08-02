"use client";

import { useEffect, useState } from "react";
import { Button, Input, toast } from "@heroui/react";
import { AppShell } from "@/components/app-shell";
import { PageTitle } from "@/components/page-title";
import { useExpenses } from "@/components/expense-provider";
import { CategoryGlyph } from "@/components/icons";
import {
  DEFAULT_CATEGORIES,
  loadCategories,
  saveCategories,
  type Category,
} from "@/lib/categories";

export default function Categories() {
  const { expenses, replaceExpenses } = useExpenses();
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  useEffect(() => {
    setCategories(loadCategories());
  }, []);

  function persist(values: Category[]) {
    setCategories(values);
    saveCategories(values);
  }

  function add() {
    const name = draft.trim();
    if (!name) return;
    if (categories.some((category) => category.name.toLowerCase() === name.toLowerCase())) {
      setError("That category already exists.");
      return;
    }
    persist([
      ...categories,
      { id: crypto.randomUUID(), name, icon: "other", color: "#67a994", isDefault: false },
    ]);
    setDraft("");
    setError("");
    toast.success("Category added");
  }

  async function saveRename(category: Category) {
    const name = editName.trim();
    if (!name) return;
    if (
      categories.some(
        (item) => item.id !== category.id && item.name.toLowerCase() === name.toLowerCase(),
      )
    ) {
      setError("That category already exists.");
      return;
    }
    const previous = category.name;
    persist(categories.map((item) => (item.id === category.id ? { ...item, name } : item)));
    if (previous !== name) {
      const next = expenses.map((expense) =>
        expense.category === previous ? { ...expense, category: name } : expense,
      );
      await replaceExpenses(next);
    }
    setEditingId(null);
    setError("");
  }

  function remove(category: Category) {
    const used = expenses.some((expense) => expense.category === category.name);
    if (category.isDefault) {
      setError("Default categories can be renamed but not deleted.");
      return;
    }
    if (used) {
      setError("Reassign this category’s expenses before deleting it.");
      return;
    }
    if (window.confirm(`Delete ${category.name}?`)) {
      persist(categories.filter((item) => item.id !== category.id));
      setError("");
      toast("Category deleted");
    }
  }

  return (
    <AppShell>
      <PageTitle title="Categories" description="Used when you add or edit expenses." />

      <div className="stack">
      <div className="card">
        <div className="sectionhead">
          <h2>Add category</h2>
        </div>
        <div className="quickrow">
          <Input
            fullWidth
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Category name"
            aria-label="New category name"
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                add();
              }
            }}
          />
          <Button type="button" variant="primary" onPress={add}>
            Add
          </Button>
        </div>
        {error && <p className="muted warning">{error}</p>}
      </div>

      <div className="categorygrid">
        {categories.map((category) => (
          <div className="card row" key={category.id}>
            <div
              className="icon"
              style={{ background: `${category.color}22`, color: category.color }}
            >
              <CategoryGlyph name={category.icon} size={20} />
            </div>
            <div className="expensebody">
              {editingId === category.id ? (
                <Input
                  fullWidth
                  value={editName}
                  onChange={(event) => setEditName(event.target.value)}
                  aria-label={`Rename ${category.name}`}
                />
              ) : (
                <strong>{category.name}</strong>
              )}
              <small>
                {expenses.filter((expense) => expense.category === category.name).length} expenses
                {category.isDefault ? " · Default" : ""}
              </small>
            </div>
            <div className="actions">
              {editingId === category.id ? (
                <>
                  <Button size="sm" variant="primary" onPress={() => void saveRename(category)}>
                    Save
                  </Button>
                  <Button size="sm" variant="secondary" onPress={() => setEditingId(null)}>
                    Cancel
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    size="sm"
                    variant="secondary"
                    onPress={() => {
                      setEditingId(category.id);
                      setEditName(category.name);
                      setError("");
                    }}
                  >
                    Rename
                  </Button>
                  {!category.isDefault && (
                    <Button size="sm" variant="danger-soft" onPress={() => remove(category)}>
                      Delete
                    </Button>
                  )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>
      </div>
    </AppShell>
  );
}
