// CVX-PERF-001 (ESM)
export function lazyMedia(selector = '[data-src]', { rootMargin = '300px 0px' } = {}) {
  const els = [...document.querySelectorAll(selector)];
  const load = (el) => {
    if (el.dataset.srcset) el.srcset = el.dataset.srcset;
    if (el.dataset.src) el.src = el.dataset.src;
    el.addEventListener('load', () => el.classList.add('is-loaded'), { once: true });
    el.removeAttribute('data-src'); el.removeAttribute('data-srcset');
  };
  if (!('IntersectionObserver' in window)) { els.forEach(load); return () => {}; }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { load(e.target); io.unobserve(e.target); } }), { rootMargin });
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}
