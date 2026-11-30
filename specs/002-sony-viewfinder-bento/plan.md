# Implementation Plan: Sony Viewfinder × Dark Bento Redesign & Birthday Decryption

**Branch**: `002-sony-viewfinder-bento` | **Date**: 2026-12-01 | **Spec**: [spec.md](file:///c:/Users/Administrator/rio-profile/specs/002-sony-viewfinder-bento/spec.md)

## Summary

Replace the single-column glassmorphism profile card with a **Sony Viewfinder × Dark Bento** layout featuring a telemetry HUD header, viewfinder-framed hero card with Discord badges (`data/badges/`) and avatar decorations (`data/decoration/`), live Lanyard presence, interactive hobby switcher, dedicated Contact bento card, accessible Unity Rich Text Colorizer modal (HTML-escaped preview), and the **Birthday Decryption** mini-game (`29 - 12 - 2006`) with countdown unlock.

## Technical Context

- **Stack**: Vanilla HTML5, CSS3 (Grid Bento, CSS Custom Properties, `tabular-nums`, `prefers-reduced-motion`), Vanilla ES6+ JS.
- **Fonts**: Google Fonts `Be Vietnam Pro` (display/body) + `JetBrains Mono` (EXIF telemetry, CMD, decryption codes, Unity Rich Text).
- **Storage**: Browser `localStorage` (`rio_birthday_unlocked_v1`) for Birthday Decryption unlock state.
- **Testing**: `node --check script.js`, DOM/asset verification script, and `impeccable detect --json` mechanical audit.

## Constitution Check

- **I. Zero-Build Static Simplicity**: Pass — pure `index.html`, `styles.css`, `script.js`.
- **II. Feature Integrity & Clean Removals**: Pass — all unrelated features upgraded cleanly, no dead code or music player leftovers.
- **III. Runtime & Layout Safety**: Pass — clock/sync bug fixed, HTML preview escaped, responsive Bento Grid across desktop/tablet/mobile.
- **IV. Spec-Driven Traceability**: Pass — `PRODUCT.md` and `specs/002-sony-viewfinder-bento/*` authored before code edits.
