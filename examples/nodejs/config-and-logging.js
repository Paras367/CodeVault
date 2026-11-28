// Example: env validation + structured logging, zero dependencies.
// Run from repo root:  PORT=4000 LOG_LEVEL=debug node examples/nodejs/config-and-logging.js
import { loadEnv } from '../../snippets/nodejs/env-validator/env-validator.js';
import { createLogger } from '../../snippets/nodejs/logger/logger.js';

const env = loadEnv({
  PORT: { type: 'number', default: 3000 },
  LOG_LEVEL: { type: 'enum', values: ['debug', 'info', 'warn', 'error'], default: 'info' },
});
const log = createLogger({ level: env.LOG_LEVEL, name: 'example' });
log.info('configuration loaded', { port: env.PORT });
log.debug('debug is on');
log.warn('password is redacted below', { user: 'paras', password: 'hunter2' });
