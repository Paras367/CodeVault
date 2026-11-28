// CVX-REACT-005
import { useCallback, useEffect, useRef, useState } from 'react';

export function useFetch<T>(url: string | null, init?: RequestInit) {
  const [state, setState] = useState<{ data: T | null; error: Error | null; loading: boolean }>({ data: null, error: null, loading: !!url });
  const [tick, setTick] = useState(0);
  const initRef = useRef(init); initRef.current = init;
  useEffect(() => {
    if (!url) return;
    const ctrl = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));
    fetch(url, { ...initRef.current, signal: ctrl.signal })
      .then(async (r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return (await r.json()) as T; })
      .then((data) => setState({ data, error: null, loading: false }))
      .catch((e: unknown) => { if ((e as Error).name !== 'AbortError') setState({ data: null, error: e as Error, loading: false }); });
    return () => ctrl.abort();
  }, [url, tick]);
  const refetch = useCallback(() => setTick((t) => t + 1), []);
  return { ...state, refetch };
}
