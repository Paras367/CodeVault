// CVX-DB-004
export interface Entity { id: string }
export interface Repository<T extends Entity> {
  get(id: string): Promise<T | null>;
  list(filter?: (t: T) => boolean): Promise<T[]>;
  create(data: Omit<T, 'id'>): Promise<T>;
  update(id: string, patch: Partial<Omit<T, 'id'>>): Promise<T | null>;
  delete(id: string): Promise<boolean>;
}

export class InMemoryRepository<T extends Entity> implements Repository<T> {
  private rows = new Map<string, T>();
  async get(id: string) { return this.rows.get(id) ?? null; }
  async list(filter?: (t: T) => boolean) { const all = [...this.rows.values()]; return filter ? all.filter(filter) : all; }
  async create(data: Omit<T, 'id'>) { const row = { ...data, id: crypto.randomUUID() } as T; this.rows.set(row.id, row); return row; }
  async update(id: string, patch: Partial<Omit<T, 'id'>>) { const cur = this.rows.get(id); if (!cur) return null; const next = { ...cur, ...patch }; this.rows.set(id, next); return next; }
  async delete(id: string) { return this.rows.delete(id); }
}
