// CVX-TS-002 | typed emitter
type Handler<P> = (payload: P) => void;
export class TypedEmitter<E extends Record<string, unknown>> {
  private handlers: { [K in keyof E]?: Set<Handler<E[K]>> } = {};

  on<K extends keyof E>(event: K, fn: Handler<E[K]>): () => void {
    (this.handlers[event] ??= new Set()).add(fn);
    return () => this.off(event, fn);
  }
  once<K extends keyof E>(event: K, fn: Handler<E[K]>): () => void {
    const off = this.on(event, (p) => { off(); fn(p); });
    return off;
  }
  off<K extends keyof E>(event: K, fn: Handler<E[K]>): void { this.handlers[event]?.delete(fn); }
  emit<K extends keyof E>(event: K, ...args: E[K] extends void ? [] : [payload: E[K]]): void {
    const payload = args[0] as E[K];
    this.handlers[event]?.forEach((fn) => fn(payload));
  }
  removeAll(): void { this.handlers = {}; }
}
