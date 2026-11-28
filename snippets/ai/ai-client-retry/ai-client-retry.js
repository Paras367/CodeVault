// CVX-AI-001 | provider: Anthropic Messages API (https://docs.anthropic.com)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function createAi({ apiKey = process.env.ANTHROPIC_API_KEY, model = process.env.AI_MODEL, retries = 3 } = {}) {
  if (!apiKey) throw new Error('ANTHROPIC_API_KEY is not set');
  if (!model) throw new Error('AI_MODEL is not set (use a current model id from the provider docs)');
  const totals = { input: 0, output: 0, calls: 0 };

  async function complete({ system, messages, maxTokens = 1024, temperature, signal }) {
    for (let attempt = 0; ; attempt++) {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST', signal,
        headers: { 'content-type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({ model, max_tokens: maxTokens, system, messages, ...(temperature !== undefined ? { temperature } : {}) }),
      });
      if (res.ok) {
        const data = await res.json();
        totals.input += data.usage?.input_tokens ?? 0; totals.output += data.usage?.output_tokens ?? 0; totals.calls++;
        return { text: data.content.filter((b) => b.type === 'text').map((b) => b.text).join(''), usage: data.usage, raw: data };
      }
      const retryable = res.status === 429 || res.status >= 500;
      if (!retryable || attempt >= retries) throw new Error(`AI API error ${res.status}: ${(await res.text()).slice(0, 300)}`);
      const ra = Number(res.headers.get('retry-after'));
      await sleep((Number.isFinite(ra) && ra > 0 ? ra * 1000 : 500 * 2 ** attempt) + Math.random() * 200);
    }
  }
  return { complete, totals: () => ({ ...totals }) };
}
