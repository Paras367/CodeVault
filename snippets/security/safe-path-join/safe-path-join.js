// CVX-SEC-002 (ESM)
import path from 'node:path';
import fs from 'node:fs/promises';

export async function safeJoin(baseDir, userPath) {
  if (typeof userPath !== 'string' || userPath.includes('\0')) throw new Error('Invalid path');
  const base = await fs.realpath(baseDir);
  const target = path.resolve(base, userPath);
  if (target !== base && !target.startsWith(base + path.sep)) throw new Error('Path escapes base directory');
  try {
    const real = await fs.realpath(target);                    // resolves symlinks if file exists
    if (real !== base && !real.startsWith(base + path.sep)) throw new Error('Path escapes base directory');
    return real;
  } catch (e) { if (e.code === 'ENOENT') return target; throw e; }
}
