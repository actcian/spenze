"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { PageTitle } from "@/components/page-title";
import { useExpenses } from "@/components/expense-provider";

const money = new Intl.NumberFormat("en-TH", { style: "currency", currency: "THB", maximumFractionDigits: 0 });

export default function History() {
  const { expenses, deleteExpense, duplicateExpense, updateExpense } = useExpenses();
  const [search, setSearch] = useState(""); const [category, setCategory] = useState(""); const [sort, setSort] = useState("newest");
  const categories = [...new Set(expenses.map((expense) => expense.category))].toSorted();
  const filtered = useMemo(() => expenses.filter((expense) => !category || expense.category === category).filter((expense) => `${expense.description} ${expense.merchant ?? ""} ${expense.tags.join(" ")}`.toLowerCase().includes(search.toLowerCase())).toSorted((a, b) => sort === "oldest" ? a.expenseDate.localeCompare(b.expenseDate) : sort === "highest" ? b.amount - a.amount : sort === "lowest" ? a.amount - b.amount : b.expenseDate.localeCompare(a.expenseDate)), [expenses, search, category, sort]);
  const groups = filtered.reduce((result, expense) => { const day = new Date(expense.expenseDate).toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }); const items = result.get(day) ?? []; items.push(expense); result.set(day, items); return result; }, new Map<string, typeof filtered>());
  async function edit(id: string, description: string) { const value = window.prompt("Update description", description)?.trim(); if (value) await updateExpense(id, { description: value }); }
  async function remove(id: string) { if (window.confirm("Delete this expense? This cannot be undone.")) await deleteExpense(id); }
  return <AppShell><PageTitle eyebrow="Your journal" title="Spending history" description="Find any expense, without digging through accounts."/><div className="card" style={{ marginTop: 24 }}><div className="filtergrid"><input className="field" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search descriptions, merchants, or tags…" aria-label="Search expenses"/><select className="field" value={category} onChange={(event) => setCategory(event.target.value)}><option value="">All categories</option>{categories.map((value) => <option key={value}>{value}</option>)}</select><select className="field" value={sort} onChange={(event) => setSort(event.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="highest">Highest first</option><option value="lowest">Lowest first</option></select></div></div>{filtered.length === 0 && <div className="card empty"><div className="icon">⌕</div><h2>No expenses found</h2><p className="muted">Try a different search or category.</p></div>}{[...groups].map(([day, items]) => <section key={day} style={{ marginTop: 26 }}><div className="sectionhead"><h2>{day}</h2><span className="muted">{money.format(items.reduce((sum, expense) => sum + expense.amount, 0))}</span></div><div className="card">{items.map((expense) => <div className="expense" key={expense.id}><div className="icon">◇</div><div className="expensebody"><strong>{expense.description}</strong><small>{expense.category} · {new Date(expense.expenseDate).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</small></div><div className="price">{money.format(expense.amount)}</div><div className="actions"><button onClick={() => edit(expense.id, expense.description)}>Edit</button><button onClick={() => duplicateExpense(expense.id)}>Duplicate</button><button className="danger" onClick={() => remove(expense.id)}>Delete</button></div></div>)}</div></section>)}</AppShell>;
}
