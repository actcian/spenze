/** Migrate a localStorage key once from an old name to a new name. */
export function migrateStorageKey(nextKey: string, previousKeys: string[]) {
  if (typeof localStorage === "undefined") return;
  if (localStorage.getItem(nextKey) !== null) return;
  for (const previous of previousKeys) {
    const value = localStorage.getItem(previous);
    if (value === null) continue;
    localStorage.setItem(nextKey, value);
    localStorage.removeItem(previous);
    return;
  }
}

export function getStorageItem(key: string, previousKeys: string[] = []) {
  migrateStorageKey(key, previousKeys);
  return localStorage.getItem(key);
}

export function setStorageItem(key: string, value: string, previousKeys: string[] = []) {
  migrateStorageKey(key, previousKeys);
  localStorage.setItem(key, value);
  for (const previous of previousKeys) localStorage.removeItem(previous);
}

export function removeStorageItem(key: string, previousKeys: string[] = []) {
  localStorage.removeItem(key);
  for (const previous of previousKeys) localStorage.removeItem(previous);
}
