// CVX-JS-004 | keyboard shortcuts (ESM)
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const isEditable = t => t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

export class Shortcuts {
  constructor(target = document, { sequenceTimeout = 900 } = {}) {
    this.map = new Map(); this.buf = []; this.timer = null; this.seqTimeout = sequenceTimeout; this.target = target;
    this._h = e => this.#handle(e); target.addEventListener('keydown', this._h);
  }
  on(combo, fn, { allowInInput = false, preventDefault = true } = {}) {
    this.map.set(combo.toLowerCase().trim(), { fn, allowInInput, preventDefault });
    return () => this.map.delete(combo.toLowerCase().trim());
  }
  destroy() { this.target.removeEventListener('keydown', this._h); clearTimeout(this.timer); this.map.clear(); }
  #token(e) {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key.toLowerCase().replace('arrow', '').replace('escape', 'esc');
    const mods = [];
    if (e.metaKey || e.ctrlKey) mods.push((isMac ? e.metaKey : e.ctrlKey) ? 'mod' : (e.metaKey ? 'meta' : 'ctrl'));
    if (e.altKey) mods.push('alt'); if (e.shiftKey && e.key.length > 1) mods.push('shift');
    if (['control', 'meta', 'alt', 'shift'].includes(k)) return null;
    return [...mods, k].join('+');
  }
  #handle(e) {
    const tok = this.#token(e); if (!tok) return;
    const typing = isEditable(e.target);
    const single = this.map.get(tok);
    if (single && (!typing || single.allowInInput)) { if (single.preventDefault) e.preventDefault(); single.fn(e); this.buf = []; return; }
    if (typing) return;
    this.buf.push(tok); clearTimeout(this.timer); this.timer = setTimeout(() => (this.buf = []), this.seqTimeout);
    const seq = this.map.get(this.buf.join(' '));
    if (seq) { e.preventDefault(); seq.fn(e); this.buf = []; }
  }
}
