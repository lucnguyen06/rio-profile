# Tasks: Remove Music Player and Local Music Assets

**Input**: Design documents from `/specs/001-remove-music-player/`
**Prerequisites**: `plan.md`, `spec.md`

## Phase 1: Remove Music Player UI & Logic (US1, US3)

- [x] T001 [US1] Remove `#music-player` `<aside>` block from `index.html` while keeping `"Nghe nhạc"` hobby tags/cards intact.
- [x] T002 [US1] Remove music player, playlist, volume, visualizer, `@keyframes bars` CSS rules and adjust `.screen` bottom padding in `styles.css`.
- [x] T003 [US1] [US3] Remove `MUSIC_MANIFEST_PATH`, music DOM constants, music player state/functions/listeners, `[OK] Mounting local music file...` boot line, and `player`/`startMusic` calls in `showScreen`, `enterConsole`, `showInnerPage`, and `hideInnerPage` in `script.js` while preserving `#page-one-link` handler and `"Nghe nhạc"` in `introLines`.

## Phase 2: Remove Music Assets, Scripts & Docs (US2)

- [x] T004 [P] [US2] Remove `music:generate` and `build:music` from `package.json`.
- [x] T005 [P] [US2] Remove Music Player feature, `data/music/` tree entry, `Thêm nhạc mới` section, and `Web Audio API (Music Player)` entry from `README.md` while keeping `"Nghe nhạc"` hobby.
- [x] T006 [US2] Delete `data/music/`, `scripts/generate-music.js` (and empty `scripts/`), `generate_tracks.js`, and `tracks_output.js` from disk.

## Phase 3: Verification & Code Review

- [x] T007 Verify JavaScript syntax (`node --check script.js`), search for stale music player references across codebase, and verify DOM IDs & local assets (`verify_dom.mjs`).
- [x] T008 Run two-axis `code-review` (Standards + Spec) on the diff against the baseline and confirm zero findings.
