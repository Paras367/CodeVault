// CVX-ANIM-001 | particle network (ESM)
export function particleNetwork(canvas, { count = 70, color = '124,140,255', linkDist = 120, speed = 0.4, repel = 90 } = {}) {
  const ctx = canvas.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, raf = 0, running = false; const mouse = { x: -1e4, y: -1e4 };
  let pts = [];
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2); const r = canvas.getBoundingClientRect();
    w = r.width; h = r.height; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts = Array.from({ length: count }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * speed * 2, vy: (Math.random() - .5) * speed * 2 }));
  };
  const frame = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < repel && d > 0) { p.x += (dx / d) * 1.5; p.y += (dy / d) * 1.5; }
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.fillStyle = `rgba(${color},.9)`; ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 6.283); ctx.fill();
    }
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
      if (d < linkDist) { ctx.strokeStyle = `rgba(${color},${(1 - d / linkDist) * .5})`; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); }
    }
    if (running) raf = requestAnimationFrame(frame);
  };
  const start = () => { if (!running && !reduce) { running = true; raf = requestAnimationFrame(frame); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  const onMove = e => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
  const onLeave = () => { mouse.x = mouse.y = -1e4; };
  const onVis = () => (document.hidden ? stop() : start());
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())); io.observe(canvas);
  canvas.addEventListener('pointermove', onMove); canvas.addEventListener('pointerleave', onLeave); document.addEventListener('visibilitychange', onVis);
  resize(); if (reduce) frame(); else start();
  return () => { stop(); ro.disconnect(); io.disconnect(); canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerleave', onLeave); document.removeEventListener('visibilitychange', onVis); };
}
