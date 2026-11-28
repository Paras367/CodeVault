// CVX-PERF-003 (ESM)
export function runInWorker(fn, arg, { timeout = 15000 } = {}) {
  const src = `self.onmessage = async (e) => { try { const f = (${fn.toString()}); self.postMessage({ ok: true, v: await f(e.data) }); } catch (err) { self.postMessage({ ok: false, e: String(err) }); } };`;
  const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
  const worker = new Worker(url);
  return new Promise((resolve, reject) => {
    const done = () => { clearTimeout(t); worker.terminate(); URL.revokeObjectURL(url); };
    const t = setTimeout(() => { done(); reject(new Error('Worker timed out')); }, timeout);
    worker.onmessage = (e) => { done(); e.data.ok ? resolve(e.data.v) : reject(new Error(e.data.e)); };
    worker.onerror = (e) => { done(); reject(new Error(e.message)); };
    worker.postMessage(arg);
  });
}
