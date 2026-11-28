// CVX-SVELTE-003 | src/routes/contact/+page.server.ts
import { fail } from '@sveltejs/kit';
import { z } from 'zod';
import type { Actions } from './$types';

const schema = z.object({
  name: z.string().trim().min(2, 'Name is too short'),
  email: z.string().trim().email('Enter a valid email'),
  message: z.string().trim().min(10, 'Tell us a bit more').max(2000),
});

export const actions: Actions = {
  default: async ({ request }) => {
    const form = Object.fromEntries(await request.formData());
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      return fail(400, { errors: parsed.error.flatten().fieldErrors, values: { name: String(form.name ?? ''), email: String(form.email ?? '') } });
    }
    // send email / save to DB here with parsed.data
    return { success: true };
  },
};
