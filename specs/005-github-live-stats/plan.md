# Implementation Plan: GitHub Live Stats Bento Card

**Branch**: `005-github-live-stats` | **Date**: 2026-12-01 | **Spec**: [spec.md](file:///c:/Users/Administrator/rio-profile/specs/005-github-live-stats/spec.md)

## Tasks
- [x] T001 Add `#github-card` (`span 7`) to `index.html` and adjust `#about-card` (`span 12`) horizontal layout.
- [x] T002 Style `.card-github`, `.gh-stats-row`, `.gh-repo-grid`, `.gh-repo-item`, and two-column `.card-about` in `styles.css`.
- [x] T003 Implement `fetchGitHubStats()` with `AbortController`, `sessionStorage` 5-min cache, safe URL/HTML escaping, and manual refresh in `script.js`.
- [x] T004 Update `DESIGN.md`, `README.md`, and run `impeccable detect --json`, `node --check`, `verify_dom.mjs`, and unit tests.
