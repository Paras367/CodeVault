// CVX-TS-003 | pagination
export interface Page<T> { items: T[]; page: number; pageSize: number; total: number; totalPages: number; hasPrev: boolean; hasNext: boolean }
export interface CursorPage<T> { items: T[]; nextCursor: string | null }

export function paginate<T>(all: readonly T[], opts: { page?: number; pageSize?: number } = {}): Page<T> {
  const pageSize = Math.max(1, Math.floor(opts.pageSize ?? 10));
  const total = all.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(Math.max(1, Math.floor(opts.page ?? 1)), totalPages);
  const start = (page - 1) * pageSize;
  return { items: all.slice(start, start + pageSize), page, pageSize, total, totalPages, hasPrev: page > 1, hasNext: page < totalPages };
}

export function cursorPaginate<T>(all: readonly T[], getId: (t: T) => string, limit = 10, after?: string): CursorPage<T> {
  const startIdx = after ? all.findIndex((x) => getId(x) === after) + 1 : 0;
  const items = all.slice(startIdx, startIdx + limit);
  const hasMore = startIdx + limit < all.length;
  return { items, nextCursor: hasMore && items.length ? getId(items[items.length - 1]) : null };
}

export function pageRange(current: number, total: number, siblings = 1): Array<number | '…'> {
  const out: Array<number | '…'> = [];
  const left = Math.max(2, current - siblings), right = Math.min(total - 1, current + siblings);
  out.push(1);
  if (left > 2) out.push('…');
  for (let i = left; i <= right; i++) out.push(i);
  if (right < total - 1) out.push('…');
  if (total > 1) out.push(total);
  return out;
}
