// CVX-JS-012 | async utils (ESM)
export const sleep = (ms, signal) => new Promise((res, rej) => {
  const t = setTimeout(res, ms);
  signal?.addEventListener('abort', () => { clearTimeout(t); rej(signal.reason ?? new Error('aborted')); }, { once: true });
});
export async function pool(tasks, limit = 4) {
  const results = new Array(tasks.length); let i = 0;
  const worker = async () => { while (i < tasks.length) { const n = i++; try { results[n] = { ok: true, value: await tasks[n]() }; } catch (error) { results[n] = { ok: false, error }; } } };
  await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, worker));
  return results;
}
export async function retry(fn, { retries = 3, delay = 250, factor = 2, shouldRetry = () => true } = {}) {
  let attempt = 0;
  for (;;) {
    try { return await fn(attempt); }
    catch (e) { if (attempt >= retries || !shouldRetry(e)) throw e; await sleep(delay * factor ** attempt + Math.random() * 50); attempt++; }
  }
}
export function withTimeout(promise, ms, msg = 'Timed out') {
  let t; const timeout = new Promise((_, rej) => (t = setTimeout(() => rej(new Error(msg)), ms)));
  return Promise.race([promise, timeout]).finally(() => clearTimeout(t));
}
