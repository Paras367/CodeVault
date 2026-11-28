// CVX-REACT-008
import { useEffect, useId, useRef, type ReactNode } from 'react';

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null); const titleId = useId();
  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (open && !d.open) d.showModal(); else if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} aria-labelledby={titleId} onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
      style={{ border: '1px solid #242a3a', borderRadius: 14, padding: 0, background: '#131722', color: '#e8ebf5', maxWidth: 'min(92vw, 480px)' }}>
      <div style={{ padding: 20 }}>
        <h2 id={titleId} style={{ marginTop: 0 }}>{title}</h2>
        {children}
        <button type="button" onClick={onClose} style={{ marginTop: 16 }}>Close</button>
      </div>
    </dialog>
  );
}
