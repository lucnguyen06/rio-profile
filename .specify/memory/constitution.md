# rio-profile Constitution

## Core Principles

### I. Zero-Build Static Simplicity
`rio-profile` is a static personal profile application built with vanilla HTML5, CSS3, and ES6+ JavaScript (`index.html`, `styles.css`, `script.js`). Avoid introducing frameworks, build steps, or unnecessary runtime dependencies unless explicitly requested.

### II. Feature Integrity & Clean Removals
When adding, modifying, or removing a feature, keep all core features intact (Discord Lanyard presence, avatar decorations, Birthday Decryption, Unity Rich Text Colorizer, interactive hobbies, and personal profile content) and eliminate all dead DOM references, unused CSS rules, orphaned scripts, and stale documentation.

### III. Runtime & Layout Safety
Every UI or logic change must leave the application free of uncaught runtime errors, broken asset requests (404s on removed files), and layout regressions across desktop and mobile viewports.

### IV. Spec-Driven Traceability
Non-trivial changes follow the Spec Kit workflow (`constitution` → `spec` → `plan` → `tasks` → `implement & verify`) under `.specify/` and `specs/`, followed by verification and code review before completion.

## Technical Constraints
- Target platform: Modern evergreen browsers (desktop & mobile).
- External runtime integration: Discord presence via Lanyard REST API (`https://api.lanyard.rest/v1/users/...`).
- Local static assets live under `data/`.

## Governance
This constitution governs all changes in `rio-profile`. Spec artifacts and implementation must remain aligned before work is marked complete.

**Version**: 1.0.0 | **Ratified**: 2026-12-01 | **Last Amended**: 2026-12-01
