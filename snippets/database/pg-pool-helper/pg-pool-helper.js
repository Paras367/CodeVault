// CVX-DB-002 | pg helper (ESM). npm i pg ; env DATABASE_URL
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 10, idleTimeoutMillis: 30000, connectionTimeoutMillis: 5000 });
pool.on('error', (e) => console.error('pg idle client error', e));

export const query = (text, params) => pool.query(text, params);

export async function withTransaction(fn) {
  const client = await pool.connect();
  try { await client.query('BEGIN'); const out = await fn(client); await client.query('COMMIT'); return out; }
  catch (e) { try { await client.query('ROLLBACK'); } catch { /* ignore */ } throw e; }
  finally { client.release(); }
}
export const closePool = () => pool.end();
