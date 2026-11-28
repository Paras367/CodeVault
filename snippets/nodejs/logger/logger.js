// CVX-NODE-001 | logger (ESM)
const LEVELS = { debug: 10, info: 20, warn: 30, error: 40, silent: 100 };
const COLORS = { debug: '\x1b[90m', info: '\x1b[36m', warn: '\x1b[33m', error: '\x1b[31m' };
const REDACT = /pass(word)?|secret|token|authorization|api[_-]?key|cookie/i;

const clean = (v, depth = 0) => {
  if (v instanceof Error) return { name: v.name, message: v.message, stack: v.stack };
  if (v && typeof v === 'object' && depth < 5) {
    if (Array.isArray(v)) return v.map(x => clean(x, depth + 1));
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, REDACT.test(k) ? '[REDACTED]' : clean(x, depth + 1)]));
  }
  return v;
};

export function createLogger({ level = process.env.LOG_LEVEL || 'info', name = 'app', pretty = process.env.NODE_ENV !== 'production', base = {} } = {}) {
  const min = LEVELS[level] ?? LEVELS.info;
  const emit = (lvl, msg, data) => {
    if (LEVELS[lvl] < min) return;
    const rec = { time: new Date().toISOString(), level: lvl, name, msg, ...base, ...(data instanceof Error ? { err: clean(data) } : data ? clean(data) : {}) };
    const out = lvl === 'error' || lvl === 'warn' ? process.stderr : process.stdout;
    if (pretty) { const { time, level: l, name: n, msg: m, ...rest } = rec; out.write(`${COLORS[lvl]}${time} ${l.toUpperCase().padEnd(5)}\x1b[0m [${n}] ${m} ${Object.keys(rest).length ? JSON.stringify(rest) : ''}\n`); }
    else out.write(JSON.stringify(rec) + '\n');
  };
  const api = Object.fromEntries(['debug', 'info', 'warn', 'error'].map(l => [l, (m, d) => emit(l, m, d)]));
  api.child = extra => createLogger({ level, name, pretty, base: { ...base, ...extra } });
  return api;
}
