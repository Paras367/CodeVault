// CVX-JS-002 | scroll reveal (ESM)
export function initReveal({ root = document, threshold = 0.15, rootMargin = '0px 0px -8% 0px', once = true } = {}) {
  const els = [...root.querySelectorAll('[data-cvx-reveal]')];
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(e => e.classList.add('is-visible')); return () => {};
  }
  els.forEach(e => e.style.setProperty('--cvx-d', (e.dataset.cvxDelay || 0) + 'ms'));
  const io = new IntersectionObserver(entries => {
    for (const en of entries) {
      if (en.isIntersecting) { en.target.classList.add('is-visible'); if (once) io.unobserve(en.target); }
      else if (!once) en.target.classList.remove('is-visible');
    }
  }, { threshold, rootMargin });
  els.forEach(e => io.observe(e));
  return () => io.disconnect();   // call to dispose
}
