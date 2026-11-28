// CVX-JS-010 | form validator (ESM)
const rules = {
  required: v => (String(v ?? '').trim() ? null : 'This field is required'),
  email: v => (!v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? null : 'Enter a valid email'),
  minLength: (v, n) => (!v || v.length >= n ? null : `Use at least ${n} characters`),
  maxLength: (v, n) => (!v || v.length <= n ? null : `Use at most ${n} characters`),
  pattern: (v, re, msg = 'Invalid format') => (!v || re.test(v) ? null : msg),
  match: (v, other, _m, data) => (v === data[other] ? null : 'Values do not match'),
  phoneIN: v => (!v || /^(?:\+91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/\s|-/g, '')) ? null : 'Enter a valid Indian mobile number'),
};
export function validateForm(form, schema) {
  const data = Object.fromEntries(new FormData(form));
  const errors = {};
  for (const [name, list] of Object.entries(schema)) {
    for (const r of list) {
      const [rule, ...args] = Array.isArray(r) ? r : [r];
      const fn = typeof rule === 'function' ? rule : rules[rule];
      if (!fn) throw new Error(`Unknown rule: ${rule}`);
      const msg = fn(data[name], ...args, data);
      if (msg) { errors[name] = msg; break; }
    }
    const input = form.elements[name]; if (!input) continue;
    let out = form.querySelector(`[data-cvx-error-for="${CSS.escape(name)}"]`);
    if (errors[name]) {
      input.setAttribute('aria-invalid', 'true');
      if (!out) { out = document.createElement('div'); out.dataset.cvxErrorFor = name; out.setAttribute('role', 'alert'); out.className = 'cvx-field-error'; input.insertAdjacentElement('afterend', out); }
      out.textContent = errors[name]; input.setAttribute('aria-describedby', out.id ||= `cvx-err-${name}`);
    } else { input.removeAttribute('aria-invalid'); out?.remove(); }
  }
  return { ok: !Object.keys(errors).length, errors, data };
}
