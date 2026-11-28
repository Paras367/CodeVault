// CVX-AI-004
export type Role = 'user' | 'assistant';
export interface Turn { role: Role; content: string }

/** Rough estimate (~4 chars/token). Swap in a real tokenizer for accuracy. */
export const estimateTokens = (s: string): number => Math.ceil(s.length / 4);

export class ConversationHistory {
  private turns: Turn[] = [];
  constructor(private opts: { maxTokens?: number; estimate?: (s: string) => number } = {}) {}
  add(role: Role, content: string): this { this.turns.push({ role, content }); this.trim(); return this; }
  messages(): Turn[] { return this.turns.map((t) => ({ ...t })); }
  clear(): void { this.turns = []; }
  tokens(): number { const est = this.opts.estimate ?? estimateTokens; return this.turns.reduce((n, t) => n + est(t.content) + 4, 0); }
  private trim(): void {
    const max = this.opts.maxTokens ?? 8000;
    while (this.turns.length > 1 && this.tokens() > max) this.turns.shift();
    while (this.turns.length && this.turns[0].role !== 'user') this.turns.shift();   // must start with a user turn
  }
}
