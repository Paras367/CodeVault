// CVX-SEC-001 | npm i argon2
import argon2 from 'argon2';

const OPTS = { type: argon2.argon2id, memoryCost: 19456, timeCost: 2, parallelism: 1 };   // OWASP minimum-style params

export const hashPassword = (plain) => argon2.hash(plain, OPTS);
export async function verifyPassword(hash, plain) {
  try { return await argon2.verify(hash, plain); } catch { return false; }
}
export const needsRehash = (hash) => argon2.needsRehash(hash, OPTS);
