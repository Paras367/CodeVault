// CVX-JS-011 | toast (ESM)
let host;
function ensureHost() {
  if (host?.isConnected) return host;
  host = document.createElement('div'); host.className = 'cvx-toasts'; host.setAttribute('aria-live', 'polite');
  document.body.appendChild(host); return host;
}
function show(type, message, { duration = 3500, max = 4 } = {}) {
  const h = ensureHost();
  while (h.children.length >= max) h.firstChild.remove();
  const el = document.createElement('div');
  el.className = `cvx-toast cvx-toast--${type}`; el.setAttribute('role', type === 'error' ? 'alert' : 'status');
  const msg = document.createElement('span'); msg.textContent = message;
  const x = document.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', 'Dismiss'); x.textContent = '\u00d7';
  el.append(msg, x); h.appendChild(el);
  let t, left = duration, started = Date.now();
  const close = () => { clearTimeout(t); el.remove(); };
  const arm = () => { started = Date.now(); t = setTimeout(close, left); };
  el.addEventListener('mouseenter', () => { clearTimeout(t); left -= Date.now() - started; });
  el.addEventListener('mouseleave', arm); x.addEventListener('click', close); arm();
  return close;
}
export const toast = {
  success: (m, o) => show('success', m, o), error: (m, o) => show('error', m, o),
  warn: (m, o) => show('warn', m, o), info: (m, o) => show('info', m, o),
};
