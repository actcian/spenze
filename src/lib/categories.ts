import { getStorageItem, setStorageItem } from "./storage";

export type CategoryIconName =
  | "food"
  | "transport"
  | "shopping"
  | "bills"
  | "health"
  | "other";

export type Category = {
  id: string;
  name: string;
  icon: CategoryIconName;
  color: string;
  isDefault: boolean;
};

export const CATEGORIES_KEY = "spenze.categories.v1";
const LEGACY_CATEGORIES_KEYS = ["spendtrace.categories.v1"];

export const DEFAULT_CATEGORIES: Category[] = [
  { id: "food", name: "Food & Drink", icon: "food", color: "#e99054", isDefault: true },
  { id: "transport", name: "Transport", icon: "transport", color: "#67a994", isDefault: true },
  { id: "shopping", name: "Shopping", icon: "shopping", color: "#d4a65f", isDefault: true },
  { id: "bills", name: "Bills", icon: "bills", color: "#7792bd", isDefault: true },
  { id: "health", name: "Health", icon: "health", color: "#d57878", isDefault: true },
  { id: "other", name: "Other", icon: "other", color: "#84958f", isDefault: true },
];

const LEGACY_ICON_MAP: Record<string, CategoryIconName> = {
  "🍜": "food",
  "🚕": "transport",
  "🛍": "shopping",
  "▤": "bills",
  "✚": "health",
  "◈": "other",
  "◇": "other",
  food: "food",
  transport: "transport",
  shopping: "shopping",
  bills: "bills",
  health: "health",
  other: "other",
};

function normalizeCategory(value: Category): Category {
  const mapped =
    LEGACY_ICON_MAP[value.icon] ?? DEFAULT_CATEGORIES.find((item) => item.id === value.id)?.icon;
  return { ...value, icon: mapped ?? "other" };
}

export function loadCategories(): Category[] {
  if (typeof localStorage === "undefined") return DEFAULT_CATEGORIES;
  const stored = getStorageItem(CATEGORIES_KEY, LEGACY_CATEGORIES_KEYS);
  if (!stored) return DEFAULT_CATEGORIES;
  try {
    const value: unknown = JSON.parse(stored);
    if (!Array.isArray(value) || value.length === 0) return DEFAULT_CATEGORIES;
    return (value as Category[]).map(normalizeCategory);
  } catch {
    return DEFAULT_CATEGORIES;
  }
}

export function saveCategories(categories: Category[]) {
  setStorageItem(
    CATEGORIES_KEY,
    JSON.stringify(categories.map(normalizeCategory)),
    LEGACY_CATEGORIES_KEYS,
  );
}

export function categoryIconName(name: string, categories = loadCategories()): CategoryIconName {
  return categories.find((category) => category.name === name)?.icon ?? "other";
}

export function categoryColor(name: string, categories = loadCategories()) {
  return categories.find((category) => category.name === name)?.color ?? "#84958f";
}
