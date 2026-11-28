"""Example: dry-run the file organizer and write a JSON report. Run from repo root:
    python3 examples/python/organize_and_log.py <folder>
"""
import importlib.util, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2] / "snippets" / "python"

def load(slug: str, filename: str):
    spec = importlib.util.spec_from_file_location(slug.replace("-", "_"), ROOT / slug / filename)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod

organizer = load("file-organizer", "file-organizer.py")
jsonutil = load("json-csv-utils", "json_csv_utils.py")

folder = Path(sys.argv[1] if len(sys.argv) > 1 else ".").expanduser().resolve()
moves = organizer.organize(folder, apply=False)          # dry run, nothing moves
report = [{"file": s.name, "would_go_to": d.parent.name} for s, d in moves]
jsonutil.write_json_atomic(Path("organize-report.json"), report)
print(f"{len(report)} files analysed -> organize-report.json")
