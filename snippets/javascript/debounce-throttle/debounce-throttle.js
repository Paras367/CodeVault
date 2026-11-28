// CVX-JS-001 | debounce & throttle (ESM)
export function debounce(fn, wait = 250, { leading = false, trailing = true } = {}) {
  let t = null, lastArgs, lastThis, result;
  const invoke = () => { const a = lastArgs, c = lastThis; lastArgs = lastThis = undefined; result = fn.apply(c, a); return result; };
  function debounced(...args) {
    lastArgs = args; lastThis = this;
    const callNow = leading && t === null;
    clearTimeout(t);
    t = setTimeout(() => { t = null; if (trailing && lastArgs) invoke(); }, wait);
    if (callNow) invoke();
    return result;
  }
  debounced.cancel = () => { clearTimeout(t); t = null; lastArgs = lastThis = undefined; };
  debounced.flush = () => { if (t !== null) { clearTimeout(t); t = null; if (lastArgs) return invoke(); } return result; };
  return debounced;
}

export function throttle(fn, wait = 100, { leading = true, trailing = true } = {}) {
  let last = 0, t = null, lastArgs, lastThis;
  function throttled(...args) {
    const now = Date.now();
    if (!last && !leading) last = now;
    const remaining = wait - (now - last);
    lastArgs = args; lastThis = this;
    if (remaining <= 0 || remaining > wait) {
      if (t) { clearTimeout(t); t = null; }
      last = now; fn.apply(lastThis, lastArgs); lastArgs = lastThis = undefined;
    } else if (!t && trailing) {
      t = setTimeout(() => { last = leading ? Date.now() : 0; t = null; fn.apply(lastThis, lastArgs); lastArgs = lastThis = undefined; }, remaining);
    }
  }
  throttled.cancel = () => { clearTimeout(t); t = null; last = 0; lastArgs = lastThis = undefined; };
  return throttled;
}
