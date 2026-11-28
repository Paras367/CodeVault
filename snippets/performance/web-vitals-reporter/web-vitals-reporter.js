// CVX-PERF-002 (ESM) | simplified LCP / CLS / INP
export function reportVitals(endpoint, extra = {}) {
  const v = { lcp: 0, cls: 0, inp: 0 };
  const obs = (type, cb, opts = {}) => { try { new PerformanceObserver((l) => l.getEntries().forEach(cb)).observe({ type, buffered: true, ...opts }); } catch { /* unsupported */ } };
  obs('largest-contentful-paint', (e) => { v.lcp = e.startTime; });
  obs('layout-shift', (e) => { if (!e.hadRecentInput) v.cls += e.value; });
  obs('event', (e) => { if (e.interactionId && e.duration > v.inp) v.inp = e.duration; }, { durationThreshold: 40 });
  let sent = false;
  const send = () => {
    if (sent) return; sent = true;
    const body = JSON.stringify({ ...v, url: location.pathname, ...extra });
    navigator.sendBeacon?.(endpoint, new Blob([body], { type: 'application/json' })) || fetch(endpoint, { method: 'POST', body, keepalive: true });
  };
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') send(); });
  addEventListener('pagehide', send);
}
