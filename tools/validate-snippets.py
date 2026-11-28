#!/usr/bin/env python3
"""CyberVex CodeVault validator. Exits non-zero on any failure.

Checks: structure, unique IDs, non-empty files, valid JSON/YAML, Python/JS/TS syntax (when tools exist),
README sections, catalog consistency, demo references. Tools that are missing are reported as SKIPPED, never as passed.
"""
from __future__ import annotations
import ast, json, re, shutil, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SN = ROOT / "snippets"
REQUIRED_README = ["## Description", "## File list", "## Dependencies", "## Installation", "## Usage", "## Compatibility", "## Limitations", "## CDN availability"]
errors: list[str] = []
skipped: list[str] = []
checked = {"python": 0, "js": 0, "ts": 0, "json": 0, "yaml": 0, "sh": 0}

def err(msg: str) -> None:
    errors.append(msg)

def run(cmd: list[str]) -> tuple[int, str]:
    p = subprocess.run(cmd, capture_output=True, text=True)
    return p.returncode, (p.stdout + p.stderr).strip()

def find_tsc() -> list[str] | None:
    for cand in (ROOT / "node_modules/.bin/tsc", Path("/home/claude/tsenv/node_modules/.bin/tsc")):
        if cand.exists():
            return [str(cand)]
    return [shutil.which("tsc")] if shutil.which("tsc") else None

def main() -> int:
    meta_files = sorted(SN.rglob("snippet.json"))
    if not meta_files:
        err("no snippets found")
    ids: dict[str, Path] = {}
    node = shutil.which("node")
    tsc = find_tsc()
    try:
        import yaml  # type: ignore
    except ImportError:
        yaml = None
    bash = shutil.which("bash")

    for mf in meta_files:
        d = mf.parent
        try:
            m = json.loads(mf.read_text(encoding="utf-8")); checked["json"] += 1
        except json.JSONDecodeError as e:
            err(f"{mf}: invalid JSON ({e})"); continue
        for key in ("id", "name", "category", "language", "framework", "difficulty", "description", "files", "version"):
            if key not in m or m[key] in ("", None, []):
                err(f"{mf}: missing field '{key}'")
        if m.get("id") in ids:
            err(f"duplicate snippet id {m['id']} ({d} and {ids[m['id']]})")
        ids[m.get("id", str(d))] = d
        if d.parent.name != m.get("category"):
            err(f"{d}: category '{m.get('category')}' does not match folder")
        readme = d / "README.md"
        if not readme.exists():
            err(f"{d}: README.md missing")
        else:
            txt = readme.read_text(encoding="utf-8")
            for sec in REQUIRED_README:
                if sec not in txt:
                    err(f"{readme}: missing section '{sec}'")
            if m["id"] not in txt:
                err(f"{readme}: does not mention its ID")
        for fn in m.get("files", []):
            f = d / fn
            if not f.exists():
                err(f"{f}: listed file missing"); continue
            body = f.read_text(encoding="utf-8")
            if not body.strip():
                err(f"{f}: empty file"); continue
            if re.search(r"\bTODO\b|\bFIXME\b|lorem ipsum", body, re.I) and "landing-page-template" not in str(f):
                err(f"{f}: contains TODO/FIXME placeholder")
            if re.search(r"(sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{30,})", body):
                err(f"{f}: looks like a hard-coded secret")
            suf = f.suffix
            if suf == ".py":
                checked["python"] += 1
                try:
                    ast.parse(body, filename=str(f))
                except SyntaxError as e:
                    err(f"{f}: Python syntax error: {e}")
            elif suf == ".js":
                if node:
                    checked["js"] += 1
                    rc, out = run([node, "--check", str(f)])
                    if rc:
                        err(f"{f}: JS syntax error: {out[:200]}")
            elif suf in (".ts", ".tsx"):
                if tsc:
                    checked["ts"] += 1  # syntax-only check below, batched
            elif suf in (".yml", ".yaml"):
                if yaml:
                    checked["yaml"] += 1
                    try:
                        yaml.safe_load(body)
                    except Exception as e:  # noqa: BLE001
                        err(f"{f}: YAML error: {e}")
            elif suf == ".sh":
                if bash:
                    checked["sh"] += 1
                    rc, out = run([bash, "-n", str(f)])
                    if rc:
                        err(f"{f}: bash syntax error: {out[:200]}")
            elif suf == ".json":
                try:
                    json.loads(body)
                except json.JSONDecodeError as e:
                    err(f"{f}: JSON error: {e}")

    if not node: skipped.append("JavaScript syntax (node not found)")
    if not tsc: skipped.append("TypeScript syntax (tsc not found)")
    if not yaml: skipped.append("YAML syntax (PyYAML not installed)")
    if not bash: skipped.append("bash -n (bash not found)")
    if node: pass

    # TypeScript: syntax-only transpile diagnostics for all .ts/.tsx (no type resolution of third-party modules)
    if tsc and node:
        script = ROOT / "tools" / "_ts_syntax.mjs"
        files = [str(p) for p in SN.rglob("*") if p.suffix in (".ts", ".tsx")]
        tsroot = Path(tsc[0]).parent.parent  # .../node_modules
        rc, out = run([node, str(script), str(tsroot / "typescript"), *files])
        if rc:
            err("TypeScript syntax errors:\n" + out[:1500])

    # catalog consistency
    cat = ROOT / "SNIPPET-CATALOG.json"
    if not cat.exists():
        err("SNIPPET-CATALOG.json missing")
    else:
        try:
            data = json.loads(cat.read_text(encoding="utf-8"))
            if data["count"] != len(meta_files) or len(data["snippets"]) != len(meta_files):
                err(f"catalog count {data['count']} != snippets on disk {len(meta_files)} (run tools/build-catalog.py)")
        except (json.JSONDecodeError, KeyError) as e:
            err(f"catalog unreadable: {e}")

    # top-level files + demo references
    for req in ("README.md", "LICENSE", "VERSION", "INDEX.md", "package.json", "pyproject.toml", "CONTRIBUTING.md", "CHANGELOG.md", "demos/index.html"):
        if not (ROOT / req).exists():
            err(f"required file missing: {req}")
    for html in (ROOT / "demos").rglob("*.html"):
        for ref in re.findall(r'(?:src|href)="(\.[^"#?]+)"', html.read_text(encoding="utf-8")):
            if not (html.parent / ref).resolve().exists():
                err(f"{html.relative_to(ROOT)}: broken reference {ref}")
    for html in (ROOT / "demos").rglob("*.html"):
        body = html.read_text(encoding="utf-8")
        for ref in re.findall(r"(?:from|import)\s+['\"](\.[^'\"]+)['\"]", body):
            if not (html.parent / ref).resolve().exists():
                err(f"{html.relative_to(ROOT)}: broken module import {ref}")
    for md in ROOT.rglob("*.md"):
        if "node_modules" in md.parts: continue
        for ref in re.findall(r"\]\(((?!http|#|mailto)[^)\s]+)\)", md.read_text(encoding="utf-8")):
            if not (md.parent / ref.split("#")[0]).resolve().exists():
                err(f"{md.relative_to(ROOT)}: broken link {ref}")

    print(f"snippets: {len(meta_files)} | unique ids: {len(ids)}")
    print("syntax-checked:", ", ".join(f"{k}={v}" for k, v in checked.items()))
    for s in skipped:
        print("SKIPPED:", s)
    if errors:
        print(f"\nFAILED with {len(errors)} problem(s):")
        for e in errors:
            print(" -", e)
        return 1
    print("OK - all checks passed")
    return 0

if __name__ == "__main__":
    sys.exit(main())
