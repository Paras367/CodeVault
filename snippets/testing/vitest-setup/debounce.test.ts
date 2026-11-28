// CVX-TEST-001 | example test
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

function debounce<A extends unknown[]>(fn: (...a: A) => void, ms: number) {
  let t: ReturnType<typeof setTimeout>;
  return (...a: A) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}

describe('debounce', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());
  it('calls once after the delay with the last args', () => {
    const spy = vi.fn(); const d = debounce(spy, 200);
    d(1); d(2); d(3);
    vi.advanceTimersByTime(199); expect(spy).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1); expect(spy).toHaveBeenCalledTimes(1); expect(spy).toHaveBeenCalledWith(3);
  });
});
