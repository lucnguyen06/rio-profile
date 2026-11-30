# Implementation Plan & Tasks: Remove Windows CMD Intro Screen

**Branch**: `003-remove-cmd` | **Date**: 2026-12-01 | **Spec**: [spec.md](file:///c:/Users/Administrator/rio-profile/specs/003-remove-cmd/spec.md)

## Plan
Remove the CMD terminal boot overlay across `index.html`, `styles.css`, `script.js`, `DESIGN.md`, and `README.md` so visitors land directly on the Viewfinder Bento profile.

## Tasks
- [x] T001 Remove `#terminal-screen`, `terminal-active`, and `#open-cmd-btn` from `index.html`.
- [x] T002 Remove `.cmd-*` styles and simplify `.screen` in `styles.css`.
- [x] T003 Remove Section 1 (CMD terminal & screen switcher) from `script.js`.
- [x] T004 Update `README.md` and `DESIGN.md` to remove CMD mentions.
- [x] T005 Verify `node --check script.js`, `verify_dom.mjs`, `verify_logic.mjs`, `impeccable detect --json`, and zero stale CMD references.
