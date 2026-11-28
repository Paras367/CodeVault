// CVX-OTHER-001 (ESM)
export function createSocket(url, { onMessage, onOpen, onClose, pingMs = 25000, maxDelay = 15000 } = {}) {
  let ws, tries = 0, closed = false, ping, queue = [];
  const connect = () => {
    ws = new WebSocket(url);
    ws.onopen = () => { tries = 0; onOpen?.(); queue.splice(0).forEach((m) => ws.send(m)); ping = setInterval(() => ws.readyState === 1 && ws.send('{"type":"ping"}'), pingMs); };
    ws.onmessage = (e) => { let d = e.data; try { d = JSON.parse(d); } catch { /* raw */ } if (d?.type !== 'pong') onMessage?.(d); };
    ws.onclose = () => {
      clearInterval(ping); onClose?.();
      if (closed) return;
      const delay = Math.min(maxDelay, 500 * 2 ** tries++) + Math.random() * 300;
      setTimeout(connect, delay);
    };
    ws.onerror = () => ws.close();
  };
  connect();
  return {
    send(data) { const m = typeof data === 'string' ? data : JSON.stringify(data); ws?.readyState === 1 ? ws.send(m) : queue.push(m); },
    close() { closed = true; clearInterval(ping); ws?.close(); },
  };
}
