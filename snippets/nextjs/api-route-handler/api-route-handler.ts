// CVX-NEXT-003 | needs: npm i zod
import { NextResponse } from 'next/server';
import { z, ZodError } from 'zod';

export class HttpError extends Error { constructor(public status: number, message: string, public code = 'ERROR') { super(message); } }

export function handler<B extends z.ZodTypeAny = z.ZodUndefined, R = unknown>(
  opts: { body?: B },
  fn: (ctx: { req: Request; body: z.infer<B> }) => Promise<R> | R,
) {
  return async (req: Request): Promise<Response> => {
    try {
      let body: unknown;
      if (opts.body) { body = opts.body.parse(await req.json().catch(() => { throw new HttpError(400, 'Invalid JSON', 'BAD_JSON'); })); }
      const out = await fn({ req, body: body as z.infer<B> });
      return out instanceof Response ? out : NextResponse.json({ data: out });
    } catch (e) {
      if (e instanceof ZodError) return NextResponse.json({ error: { code: 'VALIDATION', issues: e.issues } }, { status: 422 });
      if (e instanceof HttpError) return NextResponse.json({ error: { code: e.code, message: e.message } }, { status: e.status });
      console.error(e);
      return NextResponse.json({ error: { code: 'INTERNAL', message: 'Internal Server Error' } }, { status: 500 });
    }
  };
}
