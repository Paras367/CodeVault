#!/usr/bin/env python3
"""Builds SNIPPET-CATALOG.json, INDEX.md and demos/catalog-data.js from snippets/**/snippet.json."""
from __future__ import annotations
import json
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

def load() -> list[dict]:
    items = [json.loads(p.read_text(encoding="utf-8")) for p in sorted((ROOT / "snippets").rglob("snippet.json"))]
    return sorted(items, key=lambda m: m["id"])

def main() -> int:
    items = load()
    ids = [m["id"] for m in items]
    dupes = {i for i in ids if ids.count(i) > 1}
    if dupes:
        print("duplicate IDs:", sorted(dupes)); return 1
    cats: dict[str, list[dict]] = defaultdict(list)
    for m in items:
        cats[m["category"]].append(m)
    catalog = {"name": "CyberVex CodeVault", "tagline": "Build Once. Reuse Anywhere.", "version": (ROOT / "VERSION").read_text().strip(),
               "count": len(items), "categories": {k: len(v) for k, v in sorted(cats.items())}, "snippets": items}
    (ROOT / "SNIPPET-CATALOG.json").write_text(json.dumps(catalog, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    lines = ["# CyberVex CodeVault - Index", "", f"**{len(items)} snippets** across {len(cats)} categories. _Build Once. Reuse Anywhere._", ""]
    for cat, ms in sorted(cats.items()):
        lines += [f"## {cat} ({len(ms)})", "", "| ID | Name | Language | Framework | Difficulty |", "|---|---|---|---|---|"]
        for m in ms:
            lines.append(f"| `{m['id']}` | [{m['name']}]({m['path']}/README.md) | {m['language']} | {m['framework']} | {m['difficulty']} |")
        lines.append("")
    (ROOT / "INDEX.md").write_text("\n".join(lines), encoding="utf-8")

    # demo catalog (loaded via <script> so demos work from file:// without fetch)
    slim = [{k: m[k] for k in ("id", "name", "category", "language", "framework", "difficulty", "description", "files", "path")} for m in items]
    (ROOT / "demos" / "catalog-data.js").write_text("window.CVX_CATALOG = " + json.dumps(slim, ensure_ascii=False) + ";\n", encoding="utf-8")
    print(f"catalog: {len(items)} snippets, {len(cats)} categories")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
