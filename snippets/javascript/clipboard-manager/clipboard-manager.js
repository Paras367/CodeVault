// CVX-JS-003 | clipboard (ESM)
export async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
  } catch { /* fall through to legacy */ }
  const ta = document.createElement('textarea');
  ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:-9999px;opacity:0';
  document.body.appendChild(ta); ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { ok = false; }
  ta.remove(); return ok;
}
export async function readText() {
  try { return await navigator.clipboard.readText(); } catch { return null; }
}
export function bindCopyButtons(root = document, { doneText = 'Copied!', ms = 1400 } = {}) {
  const h = async e => {
    const btn = e.target.closest('[data-cvx-copy]'); if (!btn) return;
    const sel = btn.dataset.cvxCopy;
    const src = sel.startsWith('#') || sel.startsWith('.') ? root.querySelector(sel) : null;
    const text = src ? (src.value ?? src.textContent) : sel;
    const old = btn.textContent;
    if (await copyText(text)) { btn.textContent = doneText; setTimeout(() => (btn.textContent = old), ms); }
  };
  root.addEventListener('click', h);
  return () => root.removeEventListener('click', h);
}
