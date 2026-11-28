// CVX-TS-006 | typed API client (needs: npm i zod)
import { z } from 'zod';

export type ApiError =
  | { kind: 'network'; message: string }
  | { kind: 'http'; status: number; body: unknown }
  | { kind: 'validation'; issues: z.ZodIssue[] };
export type ApiResult<T> = { ok: true; value: T } | { ok: false; error: ApiError };

export function createApi(baseUrl: string, defaultHeaders: Record<string, string> = {}) {
  async function request<S extends z.ZodTypeAny>(method: string, path: string, schema: S, body?: unknown): Promise<ApiResult<z.infer<S>>> {
    let res: Response;
    try {
      res = await fetch(new URL(path, baseUrl), {
        method,
        headers: { Accept: 'application/json', ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...defaultHeaders },
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });
    } catch (e) {
      return { ok: false, error: { kind: 'network', message: e instanceof Error ? e.message : String(e) } };
    }
    const text = await res.text();
    let json: unknown = null;
    try { json = text ? JSON.parse(text) : null; } catch { json = text; }
    if (!res.ok) return { ok: false, error: { kind: 'http', status: res.status, body: json } };
    const parsed = schema.safeParse(json);
    return parsed.success ? { ok: true, value: parsed.data } : { ok: false, error: { kind: 'validation', issues: parsed.error.issues } };
  }
  return {
    get: <S extends z.ZodTypeAny>(p: string, s: S) => request('GET', p, s),
    post: <S extends z.ZodTypeAny>(p: string, s: S, b: unknown) => request('POST', p, s, b),
    put: <S extends z.ZodTypeAny>(p: string, s: S, b: unknown) => request('PUT', p, s, b),
    del: <S extends z.ZodTypeAny>(p: string, s: S) => request('DELETE', p, s),
  };
}
