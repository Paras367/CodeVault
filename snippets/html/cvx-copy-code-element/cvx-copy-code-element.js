// CVX-HTML-002 | <cvx-code>
class CvxCode extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const code = (this.textContent ?? '').replace(/^\n/, '').replace(/\s+$/, '');
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>
      :host{display:block;margin:1rem 0}
      .bar{display:flex;justify-content:space-between;align-items:center;background:#0b0d14;color:#8b92a8;padding:.4rem .75rem;border:1px solid #242a3a;border-bottom:0;border-radius:10px 10px 0 0;font:600 .75rem ui-monospace,monospace}
      button{background:#1a2030;color:#e8ebf5;border:1px solid #2a3042;border-radius:6px;padding:.25rem .6rem;cursor:pointer;font:inherit}
      pre{margin:0;padding:1rem;overflow:auto;background:#0f1320;color:#d6dcf0;border:1px solid #242a3a;border-radius:0 0 10px 10px;font:.85rem/1.55 ui-monospace,monospace}
    </style><div class="bar"><span></span><button type="button">Copy</button></div><pre><code></code></pre>`;
    root.querySelector('span').textContent = this.getAttribute('lang') ?? 'code';
    root.querySelector('code').textContent = code;
    const btn = root.querySelector('button');
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(code); btn.textContent = 'Copied!'; } catch { btn.textContent = 'Press Ctrl+C'; }
      setTimeout(() => (btn.textContent = 'Copy'), 1400);
    });
    this.textContent = '';
  }
}
if (!customElements.get('cvx-code')) customElements.define('cvx-code', CvxCode);
