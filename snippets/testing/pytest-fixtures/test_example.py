"""CVX-TEST-002 | parametrized example."""
import re
import pytest

def slugify(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")

@pytest.mark.parametrize("raw,expected", [
    ("Hello World", "hello-world"),
    ("  Chai & Code!  ", "chai-code"),
    ("---", ""),
])
def test_slugify(raw, expected):
    assert slugify(raw) == expected

def test_workdir(workdir):
    assert (workdir / "a.txt").read_text() == "hello"
