// CVX-DB-001 | SQLite helper (ESM). npm i better-sqlite3
import Database from 'better-sqlite3';

export function openDb(file, migrations = []) {
  const db = new Database(file);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  db.pragma('busy_timeout = 5000');
  const current = db.pragma('user_version', { simple: true });
  for (let v = current; v < migrations.length; v++) {
    db.transaction(() => { db.exec(migrations[v]); db.pragma(`user_version = ${v + 1}`); })();
  }
  db.tx = (fn) => db.transaction(fn);     // db.tx(() => {...})()
  return db;
}
