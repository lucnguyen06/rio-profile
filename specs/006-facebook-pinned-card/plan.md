# Implementation Plan: Replace GitHub Live Card with Facebook Pinned Card

**Branch**: `006-facebook-pinned-card` | **Date**: 2026-12-01 | **Spec**: [spec.md](file:///c:/Users/Administrator/rio-profile/specs/006-facebook-pinned-card/spec.md)

## Tasks
- [x] T001 Replace `#github-card` with `#facebook-card` in `index.html`.
- [x] T002 Replace `.card-github` / `.gh-*` CSS with `.card-facebook` / `.fb-*` styles in `styles.css`.
- [x] T003 Remove GitHub API fetch/cache code and wire `#copy-fb-btn` in `script.js`.
- [x] T004 Update `DESIGN.md`, `README.md`, and run `impeccable detect --json`, `node --check`, `verify_dom.mjs`, and unit tests.
