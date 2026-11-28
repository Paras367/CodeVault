// CVX-ANIM-003 | magnetic hover (ESM)
export function magnetic(el, { strength = 0.3, radius = 80 } = {}) {
  if (matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return () => {};
  el.style.transition = 'transform .25s cubic-bezier(.2,.8,.2,1)'; el.style.willChange = 'transform';
  const move = e => {
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const dx = e.clientX - cx, dy = e.clientY - cy;
    if (Math.hypot(dx, dy) < Math.max(r.width, r.height) / 2 + radius) el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
    else el.style.transform = '';
  };
  const reset = () => { el.style.transform = ''; };
  window.addEventListener('pointermove', move, { passive: true }); el.addEventListener('pointerleave', reset);
  return () => { window.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', reset); el.style.transform = ''; };
}
