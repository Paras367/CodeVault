// CVX-NODE-002 | graceful shutdown (ESM)
export function gracefulShutdown(server, { timeout = 10000, hooks = [], signals = ['SIGINT', 'SIGTERM'], log = console } = {}) {
  let shuttingDown = false;
  const run = async (sig) => {
    if (shuttingDown) return; shuttingDown = true;
    log.info?.(`${sig} received: shutting down`);
    const force = setTimeout(() => { log.error?.('forced exit after timeout'); process.exit(1); }, timeout);
    force.unref();
    try {
      await new Promise((res, rej) => server.close(e => (e ? rej(e) : res())));
      server.closeIdleConnections?.();
      for (const h of hooks) await h();
      clearTimeout(force); process.exit(0);
    } catch (e) { log.error?.('shutdown error', e); process.exit(1); }
  };
  for (const s of signals) process.once(s, () => run(s));
  process.on('unhandledRejection', e => { log.error?.('unhandledRejection', e); run('unhandledRejection'); });
  return () => signals.forEach(s => process.removeAllListeners(s));
}
