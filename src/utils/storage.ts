export function loadData<T>(key: string, initialValue: T): T {
  try {
    const saved = localStorage.getItem(key);

    if (saved) {
      return JSON.parse(saved) as T;
    }
  } catch {
    console.error(`Tietojen lataaminen epäonnistui: ${key}`);
  }

  return initialValue;
}

export function saveData<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}
