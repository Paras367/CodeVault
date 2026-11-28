# Python guide

- Target: Python 3.10+ (uses `X | Y` type unions and `match`-free syntax; tested on 3.12).
- Standard-library-only snippets: file organizer, duplicate finder, logging config, JSON/CSV utils, async pool, safe subprocess.
- Third-party: httpx (retry client), Typer + Rich (CLI), FastAPI stack.
- Use a virtualenv: `python3 -m venv .venv && source .venv/bin/activate`.
- Run tests: `python3 -m pytest -q tests/python`.
- Metadata for tooling lives in `pyproject.toml`.
