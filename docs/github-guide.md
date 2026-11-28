# GitHub guide

1. Create a repo (e.g. `CyberVex-CodeVault`) and push this folder.
2. **GitHub Pages** (live demos): Settings > Pages > deploy from branch `main`, folder `/ (root)`. Demos live at `https://USERNAME.github.io/REPOSITORY/demos/`.
3. **Releases**: `git tag 1.0.0 && git push --tags`, then create a release and attach the ZIP.
4. **CI**: `.github/workflows/validate.yml` runs the validator and tests on every push/PR.
5. Update `package.json` and `pyproject.toml` `repository` fields with your real URL.
