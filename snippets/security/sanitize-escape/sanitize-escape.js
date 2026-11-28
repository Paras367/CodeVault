// CVX-SEC-003 (ESM)
const MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;' };
export const escapeHtml = (s) => String(s ?? '').replace(/[&<>"'`]/g, (c) => MAP[c]);

export function safeUrl(input, { allowed = ['http:', 'https:', 'mailto:'], fallback = '#' } = {}) {
  try {
    const u = new URL(String(input), 'https://placeholder.invalid');
    return allowed.includes(u.protocol) ? String(input) : fallback;
  } catch { return fallback; }
}
