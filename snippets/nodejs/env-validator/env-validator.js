// CVX-NODE-003 | env validator (ESM)
export function loadEnv(spec, source = process.env) {
  const out = {}, problems = [];
  for (const [key, rule] of Object.entries(spec)) {
    let raw = source[key];
    if (raw === undefined || raw === '') {
      if (rule.default !== undefined) { out[key] = rule.default; continue; }
      if (rule.required) { problems.push(`${key} is required`); continue; }
      out[key] = undefined; continue;
    }
    switch (rule.type ?? 'string') {
      case 'number': { const n = Number(raw); if (Number.isNaN(n)) problems.push(`${key} must be a number`); else out[key] = n; break; }
      case 'boolean': out[key] = ['1', 'true', 'yes', 'on'].includes(String(raw).toLowerCase()); break;
      case 'url': try { new URL(raw); out[key] = raw; } catch { problems.push(`${key} must be a valid URL`); } break;
      case 'enum': if (rule.values.includes(raw)) out[key] = raw; else problems.push(`${key} must be one of ${rule.values.join(', ')}`); break;
      default: out[key] = raw;
    }
  }
  if (problems.length) throw new Error('Invalid environment:\n - ' + problems.join('\n - '));
  return Object.freeze(out);
}
