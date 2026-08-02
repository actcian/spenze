import { z } from "zod";

export const expenseSchema = z.object({
  amount: z.coerce.number().positive("Enter an amount greater than zero"),
  description: z.string().trim().min(1, "What was this for?"),
  category: z.string().min(1),
  expenseDate: z.coerce.date(),
  merchant: z.string().max(120).optional(),
  note: z.string().max(2000).optional(),
  tags: z.array(z.string()).default([]),
  paymentMethod: z.string().optional(),
});

export const storedExpenseSchema = z.object({
  id: z.string().min(1),
  amount: z.coerce.number().positive(),
  description: z.string().trim().min(1),
  category: z.string().min(1),
  expenseDate: z.string().min(1),
  merchant: z.string().max(120).optional(),
  note: z.string().max(2000).optional(),
  tags: z.array(z.string()).default([]),
  paymentMethod: z.string().optional(),
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
});

export type ParsedEntry = {
  amount?: number;
  description: string;
  date: Date;
  tags: string[];
  uncertain: boolean;
};

export function parseQuickEntry(text: string, now = new Date()): ParsedEntry {
  const amount = text.match(/^\s*(\d+(?:\.\d{1,2})?)/);
  let body = text.replace(/^\s*\d+(?:\.\d{1,2})?\s*/, "");
  const tags = [...body.matchAll(/#([\p{L}\d_-]+)/gu)].map((match) => match[1]);
  body = body.replace(/\s*#[\p{L}\d_-]+/gu, "");
  const date = new Date(now);
  let found = false;
  if (/\byesterday\b/i.test(body)) {
    date.setDate(date.getDate() - 1);
    body = body.replace(/\byesterday\b/i, "");
    found = true;
  }
  const description = body.trim();
  return {
    amount: amount ? Number(amount[1]) : undefined,
    description,
    date,
    tags,
    uncertain: !amount || !description || (/\b(last|ago|tomorrow)\b/i.test(body) && !found),
  };
}

export function escapeCsv(value: unknown) {
  let text = String(value ?? "");
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return /[",\n\r]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export function summarize(values: { amount: number; expenseDate: Date }[], start: Date, end: Date) {
  return values
    .filter((value) => value.expenseDate >= start && value.expenseDate <= end)
    .reduce((sum, value) => sum + value.amount, 0);
}

export function toDateInputValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function fromDateInputValue(value: string, fallback = new Date()) {
  if (!value) return fallback;
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return fallback;
  const date = new Date(fallback);
  date.setFullYear(year, month - 1, day);
  return date;
}
