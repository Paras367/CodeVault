// CVX-REACT-004
import { useEffect, useRef, useState } from 'react';

export function useInView<T extends Element>({ once = false, ...opts }: IntersectionObserverInit & { once?: boolean } = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el || typeof IntersectionObserver === 'undefined') { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => { setInView(e.isIntersecting); if (e.isIntersecting && once) io.disconnect(); }, opts);
    io.observe(el); return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [once, opts.root, opts.rootMargin, JSON.stringify(opts.threshold)]);
  return [ref, inView] as const;
}
