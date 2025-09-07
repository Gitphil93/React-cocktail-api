const MEM = new Map<string, any>();

export function getCache<T>(key: string): T | null {
  if (MEM.has(key)) return MEM.get(key);
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    MEM.set(key, parsed);
    return parsed as T;
  } catch {
    return null;
  }
}

export function setCache(key: string, value: any) {
  MEM.set(key, value);
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}
