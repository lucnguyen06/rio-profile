# Implementation Plan: Remove Music Player and Local Music Assets

**Branch**: `001-remove-music-player` | **Date**: 2026-12-01 | **Spec**: [spec.md](file:///c:/Users/Administrator/rio-profile/specs/001-remove-music-player/spec.md)

**Input**: Feature specification from `/specs/001-remove-music-player/spec.md`

## Summary

Remove the entire local music player subsystem from `rio-profile` across markup (`index.html`), styling (`styles.css`), client logic (`script.js`), npm scripts (`package.json`), documentation (`README.md`), generator scripts (`scripts/generate-music.js`, `generate_tracks.js`, `tracks_output.js`), and audio assets (`data/music/`), while keeping personal hobby `"Nghe nhạc"` and Discord Lanyard Spotify presence intact.

## Technical Context

**Language/Version**: HTML5, CSS3, Vanilla ES6+ JavaScript (browser), Node.js (tooling removal)  
**Primary Dependencies**: None (`devDependencies: {}`)  
**Storage**: Static files under `data/` (`background/`, `decoration/`, `badges/`)  
**Testing**: Local HTTP smoke verification (PowerShell/Node or browser/DOM + JS syntax check)  
**Target Platform**: Modern desktop and mobile web browsers  
**Project Type**: Static single-page web application  
**Performance Goals**: Zero failed network requests for removed assets; ~2.56 GB disk reclaimed  
**Constraints**: Preserve all non-music profile features and `"Nghe nhạc"` hobby content  

## Constitution Check

- **I. Zero-Build Static Simplicity**: Passes — maintains vanilla static architecture with even fewer scripts.
- **II. Feature Integrity & Clean Removals**: Passes — removes all music DOM/CSS/JS/scripts/docs without leaving dead references or touching unrelated features.
- **III. Runtime & Layout Safety**: Passes — updates `showScreen`, `enterConsole`, `showInnerPage`, `hideInnerPage`, and `.screen` bottom padding so no runtime `TypeError` or awkward bottom spacing occurs.
- **IV. Spec-Driven Traceability**: Passes — `.specify/` initialized and spec/plan/tasks documented prior to code edits.

## Project Structure

### Documentation (this feature)

```text
specs/001-remove-music-player/
├── spec.md
├── plan.md
└── tasks.md
```

### Source Code (repository root)

```text
rio-profile/
├── index.html          # Modify: remove #music-player aside
├── styles.css          # Modify: remove music player & visualizer styles, adjust .screen padding
├── script.js           # Modify: remove music player state/handlers/DOM refs & boot line
├── package.json        # Modify: remove music:generate and build:music scripts
├── README.md           # Modify: remove Music Player docs & data/music references
└── data/
    ├── background/     # Keep
    ├── badges/         # Keep
    └── decoration/     # Keep
```

Files/directories to delete:
- `data/music/`
- `scripts/generate-music.js` (and `scripts/` directory)
- `generate_tracks.js`
- `tracks_output.js`

**Structure Decision**: Flat root static web app; edit root files in place and delete obsolete music scripts and `data/music/`.
