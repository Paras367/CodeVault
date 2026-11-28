// CVX-SVELTE-001
export function clickOutside(node: HTMLElement, callback: (e: MouseEvent | TouchEvent) => void) {
  let cb = callback;
  const handler = (e: MouseEvent | TouchEvent) => { if (!node.contains(e.target as Node)) cb(e); };
  document.addEventListener('click', handler, true);
  document.addEventListener('touchstart', handler, true);
  return {
    update(next: typeof callback) { cb = next; },
    destroy() { document.removeEventListener('click', handler, true); document.removeEventListener('touchstart', handler, true); },
  };
}
