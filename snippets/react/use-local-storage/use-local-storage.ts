// CVX-REACT-002
import { useCallback, useSyncExternalStore } from 'react';

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
if (typeof window !== 'undefined') window.addEventListener('storage', emit);

export function useLocalStorage<T>(key: string, initial: T) {
  const subscribe = useCallback((cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb); }; }, []);
  const getSnapshot = () => { try { return window.localStorage.getItem(key); } catch { return null; } };
  const raw = useSyncExternalStore(subscribe, getSnapshot, () => null);

  let value = initial;
  if (raw !== null) { try { value = JSON.parse(raw) as T; } catch { value = initial; } }

  const set = useCallback((next: T | ((prev: T) => T)) => {
    const prev = (() => { try { const r = window.localStorage.getItem(key); return r === null ? initial : (JSON.parse(r) as T); } catch { return initial; } })();
    const resolved = typeof next === 'function' ? (next as (p: T) => T)(prev) : next;
    try { window.localStorage.setItem(key, JSON.stringify(resolved)); } catch { /* quota / private mode */ }
    emit();
  }, [key, initial]);
  return [value, set] as const;
}
