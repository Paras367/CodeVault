// CVX-JS-009 | LRU + memoize (ESM)
export class LRU {
  constructor({ max = 100, ttl = 0 } = {}) { this.max = max; this.ttl = ttl; this.m = new Map(); }
  get(k) {
    const e = this.m.get(k); if (!e) return undefined;
    if (e.exp && e.exp < Date.now()) { this.m.delete(k); return undefined; }
    this.m.delete(k); this.m.set(k, e); return e.v;
  }
  has(k) { return this.get(k) !== undefined; }
  set(k, v) {
    this.m.delete(k); this.m.set(k, { v, exp: this.ttl ? Date.now() + this.ttl : 0 });
    if (this.m.size > this.max) this.m.delete(this.m.keys().next().value);
    return this;
  }
  delete(k) { return this.m.delete(k); }
  clear() { this.m.clear(); }
  get size() { return this.m.size; }
}
export function memoize(fn, { max = 100, ttl = 0, key = (...a) => JSON.stringify(a) } = {}) {
  const cache = new LRU({ max, ttl });
  const wrapped = function (...args) {
    const k = key(...args), hit = cache.get(k);
    if (hit !== undefined) return hit;
    const out = fn.apply(this, args);
    cache.set(k, out);
    if (out && typeof out.then === 'function') out.catch(() => cache.delete(k)); // don't cache failures
    return out;
  };
  wrapped.cache = cache; return wrapped;
}
