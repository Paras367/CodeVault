#!/usr/bin/env python3
"""CVX-PY-001 | File organizer. Dry-run unless --apply is given."""
from __future__ import annotations
import argparse, shutil
from pathlib import Path

CATEGORIES: dict[str, set[str]] = {
    "Images": {".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg", ".heic"},
    "Videos": {".mp4", ".mkv", ".mov", ".avi", ".webm"},
    "Audio": {".mp3", ".wav", ".flac", ".m4a"},
    "Docs": {".pdf", ".doc", ".docx", ".txt", ".md", ".xls", ".xlsx", ".ppt", ".pptx", ".csv"},
    "Archives": {".zip", ".tar", ".gz", ".rar", ".7z"},
    "Code": {".py", ".js", ".ts", ".html", ".css", ".json", ".java", ".go", ".rs", ".cpp"},
}

def category_for(path: Path) -> str:
    ext = path.suffix.lower()
    return next((name for name, exts in CATEGORIES.items() if ext in exts), "Other")

def unique_target(target: Path) -> Path:
    if not target.exists():
        return target
    i = 1
    while (cand := target.with_name(f"{target.stem}_{i}{target.suffix}")).exists():
        i += 1
    return cand

def organize(folder: Path, apply: bool = False) -> list[tuple[Path, Path]]:
    if not folder.is_dir():
        raise NotADirectoryError(folder)
    moves: list[tuple[Path, Path]] = []
    for item in sorted(folder.iterdir()):
        if not item.is_file() or item.name.startswith("."):
            continue
        dest = unique_target(folder / category_for(item) / item.name)
        moves.append((item, dest))
        if apply:
            dest.parent.mkdir(exist_ok=True)
            shutil.move(str(item), str(dest))
    return moves

def main() -> int:
    ap = argparse.ArgumentParser(description="Organize files by type.")
    ap.add_argument("folder", type=Path)
    ap.add_argument("--apply", action="store_true", help="perform the moves (default is dry-run)")
    args = ap.parse_args()
    try:
        moves = organize(args.folder.expanduser().resolve(), args.apply)
    except (OSError, NotADirectoryError) as e:
        print(f"error: {e}")
        return 1
    for src, dst in moves:
        print(f"{'MOVED' if args.apply else 'WOULD MOVE'}: {src.name} -> {dst.parent.name}/{dst.name}")
    print(f"{len(moves)} file(s) {'moved' if args.apply else 'would be moved (use --apply)'}")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
