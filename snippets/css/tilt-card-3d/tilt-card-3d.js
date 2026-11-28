/* CVX-CSS-007 tilt helper: sets --rx/--ry/--gx/--gy on pointer move */
(() => {
  const MAX = 10; // degrees
  document.querySelectorAll('.cvx-tilt').forEach(host => {
    const el = host.querySelector('.cvx-tilt__in'); if (!el) return;
    host.addEventListener('pointermove', e => {
      const r = host.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', ((px - .5) * 2 * MAX).toFixed(2) + 'deg');
      el.style.setProperty('--rx', ((.5 - py) * 2 * MAX).toFixed(2) + 'deg');
      el.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
      el.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
    });
    host.addEventListener('pointerleave', () => {
      ['--rx','--ry'].forEach(v => el.style.setProperty(v, '0deg'));
    });
  });
})();
