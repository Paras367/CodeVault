// CVX-JS-005 | fetch client (ESM)
export class HttpError extends Error {
  constructor(status, statusText, body) { super(`HTTP ${status} ${statusText}`); this.name = 'HttpError'; this.status = status; this.body = body; }
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

export function createClient({ baseUrl = '', timeout = 10000, retries = 2, retryDelay = 300, headers = {} } = {}) {
  async function request(method, path, { body, headers: h, signal, query } = {}) {
    const url = new URL(path, baseUrl || undefined);
    if (query) for (const [k, v] of Object.entries(query)) if (v != null) url.searchParams.set(k, String(v));
    let attempt = 0;
    for (;;) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(new Error('timeout')), timeout);
      const onAbort = () => ctrl.abort(signal.reason);
      signal?.addEventListener('abort', onAbort, { once: true });
      try {
        const res = await fetch(url, {
          method, signal: ctrl.signal,
          headers: { Accept: 'application/json', ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...headers, ...h },
          body: body !== undefined ? JSON.stringify(body) : undefined,
        });
        const text = await res.text();
        let data = text; try { data = text ? JSON.parse(text) : null; } catch { /* keep raw text */ }
        if (!res.ok) throw new HttpError(res.status, res.statusText, data);
        return data;
      } catch (err) {
        const retryable = (err instanceof HttpError ? (err.status >= 500 || err.status === 429) : !signal?.aborted);
        if (!retryable || attempt >= retries) throw err;
        await sleep(retryDelay * 2 ** attempt + Math.random() * 100); attempt++;
      } finally { clearTimeout(timer); signal?.removeEventListener('abort', onAbort); }
    }
  }
  return {
    get: (p, o) => request('GET', p, o), post: (p, b, o) => request('POST', p, { ...o, body: b }),
    put: (p, b, o) => request('PUT', p, { ...o, body: b }), patch: (p, b, o) => request('PATCH', p, { ...o, body: b }),
    delete: (p, o) => request('DELETE', p, o),
  };
}
