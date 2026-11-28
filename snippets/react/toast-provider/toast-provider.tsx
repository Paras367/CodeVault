// CVX-REACT-007
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';

type Kind = 'info' | 'success' | 'error';
interface Toast { id: number; message: string; kind: Kind }
const Ctx = createContext<{ toast: (m: string, k?: Kind, ms?: number) => void } | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Toast[]>([]);
  const id = useRef(0);
  const toast = useCallback((message: string, kind: Kind = 'info', ms = 3500) => {
    const n = ++id.current; setItems((s) => [...s, { id: n, message, kind }]);
    setTimeout(() => setItems((s) => s.filter((t) => t.id !== n)), ms);
  }, []);
  const value = useMemo(() => ({ toast }), [toast]);
  const color: Record<Kind, string> = { info: '#7c8cff', success: '#22c55e', error: '#ef4444' };
  return (
    <Ctx.Provider value={value}>
      {children}
      <div aria-live="polite" style={{ position: 'fixed', right: 16, bottom: 16, display: 'grid', gap: 8, zIndex: 9999 }}>
        {items.map((t) => (
          <div key={t.id} role={t.kind === 'error' ? 'alert' : 'status'}
            style={{ background: '#131722', color: '#e8ebf5', padding: '10px 14px', borderRadius: 10, borderLeft: `4px solid ${color[t.kind]}` }}>
            {t.message}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
export function useToast() {
  const c = useContext(Ctx); if (!c) throw new Error('useToast must be used inside <ToastProvider>');
  return c;
}
