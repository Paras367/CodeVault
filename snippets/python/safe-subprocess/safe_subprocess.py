"""CVX-PY-005 | safe subprocess helper."""
from __future__ import annotations
import subprocess
from dataclasses import dataclass
from pathlib import Path
from typing import Sequence

@dataclass(frozen=True)
class RunResult:
    args: tuple[str, ...]
    returncode: int
    stdout: str
    stderr: str
    timed_out: bool = False
    @property
    def ok(self) -> bool:
        return self.returncode == 0 and not self.timed_out

def run(args: Sequence[str], *, timeout: float = 30, cwd: str | Path | None = None, env: dict[str, str] | None = None) -> RunResult:
    if isinstance(args, str):
        raise TypeError("pass a list of arguments, not a shell string")
    try:
        p = subprocess.run(list(args), capture_output=True, text=True, timeout=timeout, cwd=cwd, env=env, check=False, shell=False)
        return RunResult(tuple(args), p.returncode, p.stdout, p.stderr)
    except subprocess.TimeoutExpired as e:
        return RunResult(tuple(args), -1, (e.stdout or b"").decode() if isinstance(e.stdout, bytes) else (e.stdout or ""), "timeout", True)
    except FileNotFoundError:
        return RunResult(tuple(args), 127, "", f"command not found: {args[0]}")
