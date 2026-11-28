// CVX-HTML-001 | <cvx-modal>
class CvxModal extends HTMLElement {
  static observedAttributes = ['open', 'heading'];
  #dlg;
  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `
      <style>
        dialog{border:1px solid var(--cvx-border,#242a3a);border-radius:14px;background:var(--cvx-surface,#131722);color:var(--cvx-text,#e8ebf5);padding:0;max-width:min(92vw,480px);}
        dialog::backdrop{background:rgba(0,0,0,.55);backdrop-filter:blur(2px)}
        .in{padding:1.25rem} h2{margin:0 0 .75rem;font:700 1.15rem system-ui}
        button{margin-top:1rem;font:inherit;cursor:pointer}
      </style>
      <dialog aria-labelledby="t"><div class="in"><h2 id="t"></h2><slot></slot><button part="close" type="button">Close</button></div></dialog>`;
    this.#dlg = root.querySelector('dialog');
    root.querySelector('button').addEventListener('click', () => (this.open = false));
    this.#dlg.addEventListener('close', () => { this.removeAttribute('open'); this.dispatchEvent(new CustomEvent('cvx-close', { bubbles: true })); });
    this.#dlg.addEventListener('click', e => { if (e.target === this.#dlg) this.open = false; });
  }
  get open() { return this.hasAttribute('open'); }
  set open(v) { v ? this.setAttribute('open', '') : this.removeAttribute('open'); }
  attributeChangedCallback(name) {
    if (name === 'heading') this.shadowRoot.getElementById('t').textContent = this.getAttribute('heading') ?? '';
    if (name === 'open') { if (this.open && !this.#dlg.open) this.#dlg.showModal(); else if (!this.open && this.#dlg.open) this.#dlg.close(); }
  }
}
if (!customElements.get('cvx-modal')) customElements.define('cvx-modal', CvxModal);
