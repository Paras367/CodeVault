// CVX-JS-006 | safe storage (ESM)
export function createStore(ns = 'cvx', { session = false } = {}) {
  const mem = new Map();
  let backend = null;
  try { backend = session ? window.sessionStorage : window.localStorage; backend.setItem('__t', '1'); backend.removeItem('__t'); } catch { backend = null; }
  const k = key => `${ns}:${key}`;
  return {
    set(key, value, { ttl } = {}) {
      const rec = JSON.stringify({ v: value, e: ttl ? Date.now() + ttl : null });
      try { if (backend) backend.setItem(k(key), rec); else mem.set(k(key), rec); return true; }
      catch { mem.set(k(key), rec); return false; }     // quota exceeded -> memory fallback
    },
    get(key, fallback = null) {
      let r = null;
      try { r = backend ? backend.getItem(k(key)) : null; } catch { r = null; }
      r = r ?? mem.get(k(key)); if (!r) return fallback;
      try { const o = JSON.parse(r); if (o.e && o.e < Date.now()) { this.remove(key); return fallback; } return o.v; } catch { return fallback; }
    },
    remove(key) { try { backend?.removeItem(k(key)); } catch {} mem.delete(k(key)); },
    clear() { const del = []; try { for (let i = 0; backend && i < backend.length; i++) { const x = backend.key(i); if (x.startsWith(ns + ':')) del.push(x); } del.forEach(x => backend.removeItem(x)); } catch {} mem.clear(); },
  };
}
