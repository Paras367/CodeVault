// CVX-REACT-001
import { useCallback, useEffect, useRef, useState } from 'react';

export function useDebounce<T>(value: T, delay = 300): T {
  const [v, setV] = useState(value);
  useEffect(() => { const t = setTimeout(() => setV(value), delay); return () => clearTimeout(t); }, [value, delay]);
  return v;
}

export function useDebouncedCallback<A extends unknown[]>(fn: (...a: A) => void, delay = 300) {
  const ref = useRef(fn); const t = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => { ref.current = fn; }, [fn]);
  useEffect(() => () => clearTimeout(t.current), []);
  return useCallback((...a: A) => { clearTimeout(t.current); t.current = setTimeout(() => ref.current(...a), delay); }, [delay]);
}
