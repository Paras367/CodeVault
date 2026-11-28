# Installation

There is no installer. Pick your path:

- **Copy/paste**: open the file on GitHub, copy, paste into your project.
- **Clone**: `git clone https://github.com/Paras367/CodeVault.git`
- **Download release**: grab `CyberVex-CodeVault-v1.0.0.zip` from your Releases page. -Not Ready Yet
- **CDN** (browser CSS/JS only): see [cdn-guide.md](cdn-guide.md).



## Dev tooling for this repo (optional)
```bash
python3 -m pip install pytest pyyaml httpx   # tests + YAML check
npm i -D typescript                           # TypeScript checks
python3 tools/build-catalog.py && python3 tools/validate-snippets.py
node --test tests/js/*.test.mjs
python3 -m pytest -q tests/python
bash tests/ts/typecheck.sh
```
