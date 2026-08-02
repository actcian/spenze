"use client";

import { AppShell } from "@/components/app-shell";
import { PageTitle } from "@/components/page-title";
import { useExpenses } from "@/components/expense-provider";

const money = new Intl.NumberFormat("en-TH", {
  style: "currency",
  currency: "THB",
  maximumFractionDigits: 0,
});

function beginning(kind: "day" | "week" | "month") {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  if (kind === "week") date.setDate(date.getDate() - ((date.getDay() + 6) % 7));
  if (kind === "month") date.setDate(1);
  return date;
}

export default function Insights() {
  const { expenses, loading } = useExpenses();
  const total = (start: Date) =>
    expenses
      .filter((expense) => new Date(expense.expenseDate) >= start)
      .reduce((sum, expense) => sum + expense.amount, 0);

  const monthStart = beginning("month");
  const monthly = expenses.filter((expense) => new Date(expense.expenseDate) >= monthStart);
  const categories = [
    ...monthly.reduce(
      (map, expense) => map.set(expense.category, (map.get(expense.category) ?? 0) + expense.amount),
      new Map<string, number>(),
    ),
  ].sort((a, b) => b[1] - a[1]);
  const monthTotal = categories.reduce((sum, [, amount]) => sum + amount, 0);

  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));
    const next = new Date(date);
    next.setDate(next.getDate() + 1);
    return {
      label: date.toLocaleDateString([], { weekday: "narrow" }),
      amount: expenses
        .filter((expense) => {
          const value = new Date(expense.expenseDate);
          return value >= date && value < next;
        })
        .reduce((sum, expense) => sum + expense.amount, 0),
    };
  });
  const maximum = Math.max(...days.map((day) => day.amount), 1);

  return (
    <AppShell>
      <PageTitle title="Insights" description="Totals for today, this week, and this month." />

      <div className="stack">
        <div className="grid stats">
          <div className="card stat">
            <small>Today</small>
            <strong>{money.format(total(beginning("day")))}</strong>
          </div>
          <div className="card stat">
            <small>This week</small>
            <strong>{money.format(total(beginning("week")))}</strong>
          </div>
          <div className="card stat">
            <small>This month</small>
            <strong>{money.format(total(monthStart))}</strong>
          </div>
        </div>

        <div className="grid lower">
          <div className="card">
            <div className="sectionhead">
              <h2>Last seven days</h2>
              <span className="muted">
                {money.format(days.reduce((sum, day) => sum + day.amount, 0))}
              </span>
            </div>
            <div className="bars">
              {days.map((day, index) => (
                <div className="barwrap" key={index}>
                  <div
                    className={`bar ${index === 6 ? "today" : ""}`}
                    style={{
                      height: Math.max(5, (day.amount / maximum) * 110),
                      animationDelay: `${index * 45}ms`,
                    }}
                  />
                  {day.label}
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <div className="sectionhead">
              <h2>By category</h2>
            </div>
            {loading && <p className="muted">Loading…</p>}
            {!loading && categories.length === 0 && (
              <p className="muted">Add an expense to see category totals.</p>
            )}
            {categories.map(([category, amount]) => (
              <div className="share-row" key={category}>
                <div className="share-meta">
                  <strong>{category}</strong>
                  <span>{money.format(amount)}</span>
                </div>
                <div className="progress">
                  <div style={{ width: `${monthTotal ? (amount / monthTotal) * 100 : 0}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
