// Syntax-only TypeScript check (parse diagnostics). Usage: node _ts_syntax.mjs <path-to-typescript-module> files...
import { createRequire } from 'node:module';
import fs from 'node:fs';
const [,, tsPath, ...files] = process.argv;
const ts = createRequire(import.meta.url)(tsPath);
let bad = 0;
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  const kind = f.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const out = ts.transpileModule(src, { reportDiagnostics: true, fileName: f, compilerOptions: { jsx: ts.JsxEmit.Preserve, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } });
  for (const d of out.diagnostics ?? []) { bad++; console.log(`${f}: ${ts.flattenDiagnosticMessageText(d.messageText, '\n')}`); }
}
process.exit(bad ? 1 : 0);
