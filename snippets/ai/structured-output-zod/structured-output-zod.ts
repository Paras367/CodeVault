// CVX-AI-003 | needs: npm i zod
import { z } from 'zod';

export type Msg = { role: 'user' | 'assistant'; content: string };
export type LlmFn = (messages: Msg[]) => Promise<string>;

export function extractJson(text: string): unknown {
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(text)?.[1];
  const candidate = (fenced ?? text).trim();
  try { return JSON.parse(candidate); } catch { /* try slicing */ }
  const s = candidate.indexOf('{'), e = candidate.lastIndexOf('}');
  if (s !== -1 && e > s) return JSON.parse(candidate.slice(s, e + 1));
  throw new Error('No JSON object found in model output');
}

export async function getStructured<S extends z.ZodTypeAny>(schema: S, llm: LlmFn, prompt: string, maxRepairs = 1): Promise<z.infer<S>> {
  const messages: Msg[] = [{ role: 'user', content: `${prompt}\n\nRespond with ONLY a JSON object. No prose.` }];
  let lastErr = '';
  for (let i = 0; i <= maxRepairs; i++) {
    const text = await llm(messages);
    try {
      const parsed = schema.safeParse(extractJson(text));
      if (parsed.success) return parsed.data;
      lastErr = parsed.error.issues.map((x) => `${x.path.join('.')}: ${x.message}`).join('; ');
    } catch (e) { lastErr = e instanceof Error ? e.message : String(e); }
    messages.push({ role: 'assistant', content: text }, { role: 'user', content: `That was invalid (${lastErr}). Return corrected JSON only.` });
  }
  throw new Error(`Structured output failed: ${lastErr}`);
}
