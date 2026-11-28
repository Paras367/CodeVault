// CVX-JS-007 | event bus (ESM)
export function createBus() {
  const map = new Map();
  const get = t => map.get(t) ?? map.set(t, new Set()).get(t);
  const bus = {
    on(type, fn) { get(type).add(fn); return () => bus.off(type, fn); },
    once(type, fn) { const off = bus.on(type, (...a) => { off(); fn(...a); }); return off; },
    off(type, fn) { map.get(type)?.delete(fn); },
    emit(type, payload) {
      for (const fn of [...(map.get(type) ?? []), ...(type !== '*' ? map.get('*') ?? [] : [])]) {
        try { fn(payload, type); } catch (e) { queueMicrotask(() => { throw e; }); }
      }
    },
    clear() { map.clear(); },
  };
  return bus;
}
