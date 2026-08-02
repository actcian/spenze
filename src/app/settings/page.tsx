"use client";

import { ChangeEvent, useRef, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { PageTitle } from "@/components/page-title";
import { useExpenses } from "@/components/expense-provider";
import { escapeCsv, storedExpenseSchema } from "@/lib/domain";
import { Expense } from "@/lib/expense-repository";

function download(filename: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export default function Settings() {
  const { expenses, replaceExpenses } = useExpenses();
  const input = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");

  function exportCsv() {
    const header = ["Date", "Time", "Amount", "Currency", "Description", "Category", "Tags"];
    const rows = expenses.map((expense) => {
      const date = new Date(expense.expenseDate);
      return [
        date.toISOString().slice(0, 10),
        date.toTimeString().slice(0, 5),
        expense.amount,
        "THB",
        expense.description,
        expense.category,
        expense.tags.join(";"),
      ]
        .map(escapeCsv)
        .join(",");
    });
    download("spendtrace.csv", [header.join(","), ...rows].join("\n"), "text/csv;charset=utf-8");
    setMessage("CSV downloaded.");
  }

  function exportJson() {
    download("spendtrace-backup.json", JSON.stringify(expenses, null, 2), "application/json");
    setMessage("JSON backup downloaded.");
  }

  async function importBackup(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const data: unknown = JSON.parse(await file.text());
      if (!Array.isArray(data)) throw new Error("invalid");
      const parsed = data.map((item) => storedExpenseSchema.parse(item)) as Expense[];
      await replaceExpenses(parsed);
      setMessage(`Imported ${parsed.length} expenses.`);
    } catch {
      setMessage("That file is not a valid SpendTrace backup.");
    }
    event.target.value = "";
  }

  async function clearAll() {
    if (!window.confirm("Delete all expenses on this device?")) return;
    await replaceExpenses([]);
    setMessage("All expenses cleared.");
  }

  return (
    <AppShell>
      <PageTitle title="Settings" description="Export, import, or clear local data." />

      <div className="grid lower" style={{ marginTop: 24 }}>
        <div className="card">
          <div className="sectionhead">
            <h2>Backup</h2>
          </div>
          <p className="muted">
            Data stays in this browser. Importing replaces expenses on this device.
          </p>
          <div className="formgrid" style={{ marginTop: 16 }}>
            <button className="button" type="button" onClick={exportCsv}>
              Download CSV
            </button>
            <button className="field" type="button" onClick={exportJson}>
              Download JSON backup
            </button>
            <button className="field" type="button" onClick={() => input.current?.click()}>
              Import JSON backup
            </button>
            <input
              ref={input}
              type="file"
              accept="application/json"
              hidden
              onChange={importBackup}
            />
          </div>
        </div>

        <div className="grid">
          <div className="card">
            <h2>Storage</h2>
            <p className="muted">{expenses.length} expenses stored in this browser.</p>
            <button className="field dangerbtn" type="button" onClick={clearAll}>
              Clear all expenses
            </button>
          </div>
          {message && (
            <div className="card">
              <p role="status" className="muted">
                {message}
              </p>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
