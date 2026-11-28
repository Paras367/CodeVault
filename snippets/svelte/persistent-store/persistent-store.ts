// CVX-SVELTE-002
import { writable, type Writable } from 'svelte/store';

export function persistent<T>(key: string, initial: T): Writable<T> {
  const browser = typeof window !== 'undefined';
  let start = initial;
  if (browser) { try { const raw = localStorage.getItem(key); if (raw !== null) start = JSON.parse(raw) as T; } catch { /* ignore */ } }
  const store = writable<T>(start);
  if (browser) {
    store.subscribe((v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* quota */ } });
    window.addEventListener('storage', (e) => {
      if (e.key === key && e.newValue !== null) { try { store.set(JSON.parse(e.newValue) as T); } catch { /* ignore */ } }
    });
  }
  return store;
}
