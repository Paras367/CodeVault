// CVX-ANIM-002 | typewriter (ESM)
export function typewriter(el, phrases, { speed = 70, deleteSpeed = 35, pause = 1200, loop = true } = {}) {
  el.setAttribute('aria-label', phrases.join(', '));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = phrases[0]; return () => {}; }
  let i = 0, j = 0, del = false, t; let alive = true;
  const tick = () => {
    if (!alive) return;
    const full = phrases[i];
    el.textContent = full.slice(0, del ? --j : ++j);
    let d = del ? deleteSpeed : speed;
    if (!del && j === full.length) { if (!loop && i === phrases.length - 1) return; del = true; d = pause; }
    else if (del && j === 0) { del = false; i = (i + 1) % phrases.length; d = 350; }
    t = setTimeout(tick, d);
  };
  tick();
  return () => { alive = false; clearTimeout(t); };
}
