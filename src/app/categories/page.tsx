"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { PageTitle } from "@/components/page-title";
import { useExpenses } from "@/components/expense-provider";

type Category = { id: string; name: string; icon: string; color: string; isDefault: boolean };
const initial: Category[] = [
  { id: "food", name: "Food & Drink", icon: "🍜", color: "#e99054", isDefault: true },
  { id: "transport", name: "Transport", icon: "🚕", color: "#67a994", isDefault: true },
  { id: "shopping", name: "Shopping", icon: "🛍", color: "#d4a65f", isDefault: true },
  { id: "bills", name: "Bills", icon: "▤", color: "#7792bd", isDefault: true },
  { id: "health", name: "Health", icon: "✚", color: "#d57878", isDefault: true },
  { id: "other", name: "Other", icon: "◈", color: "#84958f", isDefault: true },
];
const KEY = "spendtrace.categories.v1";

export default function Categories() {
  const { expenses } = useExpenses(); const [categories, setCategories] = useState<Category[]>(initial);
  useEffect(() => { const stored = localStorage.getItem(KEY); if (stored) setCategories(JSON.parse(stored) as Category[]); }, []);
  function persist(values: Category[]) { setCategories(values); localStorage.setItem(KEY, JSON.stringify(values)); }
  function add() { const name = window.prompt("Category name")?.trim(); if (!name || categories.some((category) => category.name.toLowerCase() === name.toLowerCase())) return; persist([...categories, { id: crypto.randomUUID(), name, icon: "◇", color: "#67a994", isDefault: false }]); }
  function edit(category: Category) { const name = window.prompt("Category name", category.name)?.trim(); if (name) persist(categories.map((value) => value.id === category.id ? { ...value, name } : value)); }
  function remove(category: Category) { const used = expenses.some((expense) => expense.category === category.name); if (category.isDefault) return window.alert("Default categories can be renamed but not deleted."); if (used) return window.alert("Reassign this category’s expenses before deleting it."); if (window.confirm(`Delete ${category.name}?`)) persist(categories.filter((value) => value.id !== category.id)); }
  return <AppShell><PageTitle eyebrow="Make it yours" title="Categories" description="Organize expenses in a way that feels natural to you."/><div className="sectionhead" style={{ marginTop: 28 }}><h2>Your categories</h2><button className="button" onClick={add}>＋ New category</button></div><div className="categorygrid">{categories.map((category) => <div className="card expense" key={category.id}><div className="icon" style={{ background: `${category.color}22` }}>{category.icon}</div><div className="expensebody"><strong>{category.name}</strong><small>{expenses.filter((expense) => expense.category === category.name).length} expenses{category.isDefault ? " · Default" : ""}</small></div><div className="actions"><button onClick={() => edit(category)}>Edit</button>{!category.isDefault && <button className="danger" onClick={() => remove(category)}>Delete</button>}</div></div>)}</div></AppShell>;
}
