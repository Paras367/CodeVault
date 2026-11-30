// CVX-SEC-001 | Argon2id Password Hashing
// Install: npm install argon2

import argon2 from 'argon2';

const HASH_OPTIONS = Object.freeze({
  type: argon2.argon2id,
  memoryCost: 19456, // 19 MiB
  timeCost: 2,      // 2 iterations
  parallelism: 1,
});

const MAX_PASSWORD_LENGTH = 1024;

/**
 * Hash a password using Argon2id.
 * Never store plaintext passwords.
 */
export async function hashPassword(plain) {
  if (typeof plain !== 'string' || plain.length === 0) {
    throw new TypeError('Password must be a non-empty string.');
  }

  if (plain.length > MAX_PASSWORD_LENGTH) {
    throw new RangeError('Password exceeds the maximum supported length.');
  }

  return argon2.hash(plain, HASH_OPTIONS);
}

/**
 * Verify a password against its stored Argon2 hash.
 * Returns false for malformed hashes or verification errors.
 */
export async function verifyPassword(hash, plain) {
  if (
    typeof hash !== 'string' ||
    typeof plain !== 'string' ||
    !hash.startsWith('$argon2id$') ||
    plain.length > MAX_PASSWORD_LENGTH
  ) {
    return false;
  }

  try {
    return await argon2.verify(hash, plain);
  } catch {
    return false;
  }
}

/**
 * Check whether an existing hash should be upgraded
 * to the current hashing parameters.
 */
export function needsRehash(hash) {
  if (typeof hash !== 'string' || !hash.startsWith('$argon2id$')) {
    return true;
  }

  try {
    return argon2.needsRehash(hash, HASH_OPTIONS);
  } catch {
    return true;
  }
}
