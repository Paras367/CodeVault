"""CVX-TEST-002 | shared fixtures."""
import pytest

@pytest.fixture
def workdir(tmp_path):
    (tmp_path / "a.txt").write_text("hello", encoding="utf-8")
    return tmp_path

@pytest.fixture
def fake_env(monkeypatch):
    monkeypatch.setenv("APP_ENV", "test")
    monkeypatch.delenv("SECRET_KEY", raising=False)
    return monkeypatch
