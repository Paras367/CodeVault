"""Run: pytest -q tests/python   (loads hyphenated snippet files by path)"""
import importlib.util, json, sys
from pathlib import Path
import pytest

ROOT = Path(__file__).resolve().parents[2] / "snippets" / "python"

def load(slug: str, filename: str):
    spec = importlib.util.spec_from_file_location(slug.replace("-", "_"), ROOT / slug / filename)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = mod
    spec.loader.exec_module(mod)
    return mod

def test_file_organizer_dry_run_and_apply(tmp_path):
    m = load("file-organizer", "file-organizer.py")
    (tmp_path / "a.jpg").write_text("x"); (tmp_path / "b.pdf").write_text("x"); (tmp_path / "c.xyz").write_text("x")
    moves = m.organize(tmp_path, apply=False)
    assert len(moves) == 3 and (tmp_path / "a.jpg").exists()
    m.organize(tmp_path, apply=True)
    assert (tmp_path / "Images" / "a.jpg").exists() and (tmp_path / "Other" / "c.xyz").exists()

def test_file_organizer_never_overwrites(tmp_path):
    m = load("file-organizer", "file-organizer.py")
    (tmp_path / "Images").mkdir(); (tmp_path / "Images" / "a.jpg").write_text("old"); (tmp_path / "a.jpg").write_text("new")
    m.organize(tmp_path, apply=True)
    assert (tmp_path / "Images" / "a.jpg").read_text() == "old" and (tmp_path / "Images" / "a_1.jpg").read_text() == "new"

def test_duplicate_finder(tmp_path):
    m = load("duplicate-finder", "duplicate-finder.py")
    (tmp_path / "a.txt").write_text("same"); (tmp_path / "b.txt").write_text("same"); (tmp_path / "c.txt").write_text("diff!")
    groups = m.find_duplicates(tmp_path)
    assert len(groups) == 1 and {p.name for p in groups[0]} == {"a.txt", "b.txt"}

def test_json_csv_roundtrip(tmp_path):
    m = load("json-csv-utils", "json_csv_utils.py")
    m.write_json_atomic(tmp_path / "d" / "x.json", {"नमस्ते": 1})
    assert m.read_json(tmp_path / "d" / "x.json") == {"नमस्ते": 1}
    assert m.read_json(tmp_path / "nope.json", default=[]) == []
    m.write_csv(tmp_path / "r.csv", [{"a": 1, "b": "x"}, {"a": 2, "b": "y"}])
    assert m.read_csv(tmp_path / "r.csv")[1] == {"a": "2", "b": "y"}

def test_safe_subprocess():
    m = load("safe-subprocess", "safe_subprocess.py")
    r = m.run([sys.executable, "-c", "print('hi')"])
    assert r.ok and r.stdout.strip() == "hi"
    assert m.run(["definitely-not-a-command-xyz"]).returncode == 127
    assert m.run([sys.executable, "-c", "import time; time.sleep(5)"], timeout=0.3).timed_out
    with pytest.raises(TypeError):
        m.run("ls -la")

def test_async_pool():
    import asyncio
    m = load("async-pool", "async_pool.py")
    async def ok(x):
        await asyncio.sleep(0.01); return x
    async def bad():
        raise ValueError("boom")
    out = asyncio.run(m.gather_limited([ok(1), bad(), ok(3)], limit=2))
    assert out[0] == 1 and isinstance(out[1], ValueError) and out[2] == 3
    calls = {"n": 0}
    async def flaky():
        calls["n"] += 1
        if calls["n"] < 3: raise RuntimeError("x")
        return "done"
    assert asyncio.run(m.retry_async(flaky, retries=3, base=0.001)) == "done"

def test_logging_config_json(tmp_path, capsys):
    m = load("logging-config", "logging_config.py")
    log = m.setup_logging("INFO", file=tmp_path / "l.log", json_format=True, name="t")
    log.info("hello")
    line = (tmp_path / "l.log").read_text().strip().splitlines()[0]
    assert json.loads(line)["msg"] == "hello"
