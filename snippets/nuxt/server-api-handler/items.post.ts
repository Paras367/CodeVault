// CVX-NUXT-001 | server/api/items.post.ts
import { z } from 'zod';

const schema = z.object({ name: z.string().trim().min(1).max(100), qty: z.number().int().positive().default(1) });

export default defineEventHandler(async (event) => {
  const body = await readValidatedBody(event, (b) => schema.safeParse(b));
  if (!body.success) throw createError({ statusCode: 422, statusMessage: 'Validation failed', data: body.error.flatten() });
  // persist body.data here
  setResponseStatus(event, 201);
  return { data: body.data };
});
