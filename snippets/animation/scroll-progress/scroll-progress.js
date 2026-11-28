// CVX-ANIM-004 | JS fallback only when CSS scroll-timeline is unsupported
(() => {
  if (CSS.supports('animation-timeline: scroll()')) return;
  const bar = document.querySelector('.cvx-progress'); if (!bar) return;
  let queued = false;
  const update = () => { queued = false; const max = document.documentElement.scrollHeight - innerHeight; bar.style.setProperty('--cvx-p', max > 0 ? (scrollY / max).toFixed(4) : 0); };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();
