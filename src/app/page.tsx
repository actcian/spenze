"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { useExpenses } from "@/components/expense-provider";
import { parseQuickEntry } from "@/lib/domain";

const categories = ["Food & Drink", "Transport", "Shopping", "Other"];
const categoryIcons: Record<string, string> = { "Food & Drink": "☕", Transport: "🚕", Shopping: "🛍", Health: "✚", Other: "◇" };
const money = new Intl.NumberFormat("en-TH", { style: "currency", currency: "THB", maximumFractionDigits: 0 });

function startOfDay(date = new Date()) { const value = new Date(date); value.setHours(0, 0, 0, 0); return value; }
function totalSince(expenses: { amount: number; expenseDate: string }[], date: Date) { return expenses.filter((expense) => new Date(expense.expenseDate) >= date).reduce((sum, expense) => sum + expense.amount, 0); }

export default function Dashboard() {
  const { expenses, createExpense, deleteExpense } = useExpenses();
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Food & Drink");
  const [quick, setQuick] = useState("");
  const [addedId, setAddedId] = useState<string>();
  const amountRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    amountRef.current?.focus();
    const draft = localStorage.getItem("spendtrace-draft");
    if (draft) { const value = JSON.parse(draft) as { amount?: string; description?: string }; setAmount(value.amount ?? ""); setDescription(value.description ?? ""); }
    setCategory(localStorage.getItem("spendtrace-category") ?? "Food & Drink");
  }, []);
  useEffect(() => { localStorage.setItem("spendtrace-draft", JSON.stringify({ amount, description })); }, [amount, description]);

  async function save(event: FormEvent) {
    event.preventDefault();
    const numericAmount = Number(amount);
    if (!(numericAmount > 0) || !description.trim()) return;
    const expense = await createExpense({ amount: numericAmount, description: description.trim(), category, expenseDate: new Date().toISOString(), tags: [] });
    setAddedId(expense.id); setAmount(""); setDescription("");
    localStorage.removeItem("spendtrace-draft"); localStorage.setItem("spendtrace-category", category);
    window.setTimeout(() => setAddedId(undefined), 5000);
  }
  function parse() { const value = parseQuickEntry(quick); if (value.amount) setAmount(String(value.amount)); setDescription(value.description); setQuick(""); }
  async function undo() { if (addedId) await deleteExpense(addedId); setAddedId(undefined); }

  const today = startOfDay();
  const week = startOfDay(); week.setDate(week.getDate() - ((week.getDay() + 6) % 7));
  const month = startOfDay(); month.setDate(1);
  const recent = expenses.slice(0, 4);

  return <AppShell>
    <div className="eyebrow">Your expense journal</div><h1 className="title">Good morning.</h1><p className="subtitle">Capture a moment, then get on with your day.</p>
    <div className="hero" style={{ marginTop: 24 }}>
      <form className="card entry" onSubmit={save}>
        <h2>What did you spend?</h2><p>It only takes a few seconds.</p>
        <div className="amountrow"><span className="currency">฿</span><input ref={amountRef} value={amount} onChange={(event) => setAmount(event.target.value)} className="amount" inputMode="decimal" placeholder="0" aria-label="Amount" /></div>
        <div className="formgrid"><input className="field" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="What was it for?" aria-label="Description" /><div className="chips" aria-label="Category">{categories.map((value) => <button type="button" onClick={() => setCategory(value)} className={`chip ${category === value ? "active" : ""}`} key={value}>{value}</button>)}</div><button className="button">Add expense　→</button></div>
      </form>
      <div className="grid"><div className="card"><div className="eyebrow">Write it naturally</div><div className="sectionhead"><h2>Quick capture</h2></div><p className="muted">Try “120 lunch” or “85 coffee yesterday #work”</p><div style={{ display: "flex", gap: 8 }}><input className="field" value={quick} onChange={(event) => setQuick(event.target.value)} placeholder="350 grab to airport #work" /><button className="button" onClick={parse}>Parse</button></div></div><div className="grid stats"><div className="card stat"><small>Spent today</small><strong>{money.format(totalSince(expenses, today))}</strong></div><div className="card stat"><small>This week</small><strong>{money.format(totalSince(expenses, week))}</strong></div><div className="card stat"><small>This month</small><strong>{money.format(totalSince(expenses, month))}</strong></div></div></div>
    </div>
    <div className="grid lower"><div className="card"><div className="sectionhead"><h2>Recent expenses</h2><a className="link" href="/history">See history →</a></div>{recent.length === 0 && <p className="muted">Your first expense will appear here.</p>}{recent.map((expense) => <div className="expense" key={expense.id}><div className="icon">{categoryIcons[expense.category] ?? "◇"}</div><div className="expensebody"><strong>{expense.description}</strong><small>{expense.category} · {new Date(expense.expenseDate).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</small></div><div className="price">{money.format(expense.amount)}</div></div>)}</div><div className="card"><div className="sectionhead"><h2>A local-first start</h2></div><p className="muted">Your expenses are stored in this browser for now. The repository adapter can be replaced by a production API later without changing these screens.</p></div></div>
    {addedId && <div className="toast"><span>Expense added</span><button className="link" onClick={undo}>Undo</button></div>}
  </AppShell>;
}
