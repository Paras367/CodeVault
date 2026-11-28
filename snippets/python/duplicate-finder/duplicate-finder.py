#!/usr/bin/env python3
"""CVX-PY-002 | Duplicate finder (report only)."""
from __future__ import annotations
import argparse, hashlib
from collections import defaultdict
from pathlib import Path

def sha256(path: Path, chunk: int = 1 << 20) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        while block := f.read(chunk):
            h.update(block)
    return h.hexdigest()

def find_duplicates(root: Path, min_size: int = 1) -> list[list[Path]]:
    by_size: dict[int, list[Path]] = defaultdict(list)
    for p in root.rglob("*"):
        try:
            if p.is_file() and not p.is_symlink() and (s := p.stat().st_size) >= min_size:
                by_size[s].append(p)
        except OSError:
            continue
    groups: list[list[Path]] = []
    for same_size in by_size.values():
        if len(same_size) < 2:
            continue
        by_hash: dict[str, list[Path]] = defaultdict(list)
        for p in same_size:
            try:
                by_hash[sha256(p)].append(p)
            except OSError:
                continue
        groups.extend(g for g in by_hash.values() if len(g) > 1)
    return groups

def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("root", type=Path)
    ap.add_argument("--min-size", type=int, default=1, help="bytes")
    a = ap.parse_args()
    groups = find_duplicates(a.root.expanduser().resolve(), a.min_size)
    wasted = 0
    for g in groups:
        size = g[0].stat().st_size
        wasted += size * (len(g) - 1)
        print(f"\n{len(g)} copies, {size:,} bytes each:")
        for p in g:
            print(f"  {p}")
    print(f"\n{len(groups)} duplicate group(s); reclaimable ~ {wasted/1e6:.2f} MB")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
