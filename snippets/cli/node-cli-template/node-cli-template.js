#!/usr/bin/env node
// CVX-CLI-001 | Node CLI template (ESM)
import { parseArgs } from 'node:util';

const tty = process.stdout.isTTY;
const c = (code) => (s) => (tty ? `\x1b[${code}m${s}\x1b[0m` : s);
const bold = c(1), cyan = c(36), red = c(31);

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { name: { type: 'string', short: 'n', default: 'friend' }, shout: { type: 'boolean', default: false }, help: { type: 'boolean', short: 'h' } },
});

const commands = {
  greet() { const msg = `Namaste, ${values.name}!`; console.log(cyan(values.shout ? msg.toUpperCase() : msg)); },
  time() { console.log(new Date().toISOString()); },
};

if (values.help || !positionals.length) {
  console.log(`${bold('Usage:')} cli <command> [options]\n\nCommands: ${Object.keys(commands).join(', ')}\nOptions:\n  -n, --name <str>  who to greet\n      --shout       uppercase\n  -h, --help`);
  process.exit(values.help ? 0 : 1);
}
const cmd = commands[positionals[0]];
if (!cmd) { console.error(red(`Unknown command: ${positionals[0]}`)); process.exit(1); }
cmd();
