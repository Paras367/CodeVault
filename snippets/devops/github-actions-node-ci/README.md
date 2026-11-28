# GitHub Actions: Node CI

| Field | Value |
|---|---|
| **ID** | `CVX-DEVOPS-001` |
| **Category** | devops |
| **Language** | YAML |
| **Framework / platform** | GitHub Actions |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
CI workflow: checkout, Node matrix (20/22), cached `npm ci`, lint, test, build. Least-privilege permissions and concurrency cancel.

## File list
- `node-ci.yml`

## Dependencies
- GitHub Actions - https://docs.github.com/actions

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
Copy to `.github/workflows/node-ci.yml`. Adjust scripts in `package.json`.

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
Pin third-party actions to commit SHAs for maximum supply-chain safety.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
