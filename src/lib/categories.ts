export type Category = {
  id: string;
  name: string;
  icon: string;
  color: string;
  isDefault: boolean;
};

export const CATEGORIES_KEY = "spendtrace.categories.v1";

export const DEFAULT_CATEGORIES: Category[] = [
  { id: "food", name: "Food & Drink", icon: "🍜", color: "#e99054", isDefault: true },
  { id: "transport", name: "Transport", icon: "🚕", color: "#67a994", isDefault: true },
  { id: "shopping", name: "Shopping", icon: "🛍", color: "#d4a65f", isDefault: true },
  { id: "bills", name: "Bills", icon: "▤", color: "#7792bd", isDefault: true },
  { id: "health", name: "Health", icon: "✚", color: "#d57878", isDefault: true },
  { id: "other", name: "Other", icon: "◈", color: "#84958f", isDefault: true },
];

export function loadCategories(): Category[] {
  if (typeof localStorage === "undefined") return DEFAULT_CATEGORIES;
  const stored = localStorage.getItem(CATEGORIES_KEY);
  if (!stored) return DEFAULT_CATEGORIES;
  try {
    const value: unknown = JSON.parse(stored);
    if (!Array.isArray(value) || value.length === 0) return DEFAULT_CATEGORIES;
    return value as Category[];
  } catch {
    return DEFAULT_CATEGORIES;
  }
}

export function saveCategories(categories: Category[]) {
  localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
}

export function categoryIcon(name: string, categories = loadCategories()) {
  return categories.find((category) => category.name === name)?.icon ?? "◇";
}
