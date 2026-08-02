"use client";

import { ChangeEvent, useRef } from "react";
import { Button, toast } from "@heroui/react";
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
    download("spenze.csv", [header.join(","), ...rows].join("\n"), "text/csv;charset=utf-8");
    toast.success("CSV downloaded.");
  }

  function exportJson() {
    download("spenze-backup.json", JSON.stringify(expenses, null, 2), "application/json");
    toast.success("JSON backup downloaded.");
  }

  async function importBackup(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const data: unknown = JSON.parse(await file.text());
      if (!Array.isArray(data)) throw new Error("invalid");
      const parsed = data.map((item) => storedExpenseSchema.parse(item)) as Expense[];
      await replaceExpenses(parsed);
      toast.success(`Imported ${parsed.length} expenses.`);
    } catch {
      toast.danger("That file is not a valid Spenze backup.");
    }
    event.target.value = "";
  }

  async function clearAll() {
    if (!window.confirm("Delete all expenses on this device?")) return;
    await replaceExpenses([]);
    toast("All expenses cleared.");
  }

  return (
    <AppShell>
      <PageTitle title="Settings" description="Export, import, or clear local data." />

      <div className="grid lower stack-sm">
        <div className="card">
          <div className="sectionhead">
            <h2>Backup</h2>
          </div>
          <p className="muted">
            Data stays in this browser. Importing replaces expenses on this device.
          </p>
          <div className="formgrid">
            <Button fullWidth variant="primary" onPress={exportCsv}>
              Download CSV
            </Button>
            <Button fullWidth variant="secondary" onPress={exportJson}>
              Download JSON backup
            </Button>
            <Button fullWidth variant="secondary" onPress={() => input.current?.click()}>
              Import JSON backup
            </Button>
            <input
              ref={input}
              type="file"
              accept="application/json"
              hidden
              onChange={importBackup}
            />
          </div>
        </div>

        <div className="stack-sm">
          <div className="card">
            <h2>Storage</h2>
            <p className="muted">{expenses.length} expenses stored in this browser.</p>
            <Button fullWidth variant="danger-soft" onPress={() => void clearAll()}>
              Clear all expenses
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
