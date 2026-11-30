# Feature Specification: Remove Music Player and Local Music Assets

**Feature Branch**: `001-remove-music-player`

**Created**: 2026-12-01

**Status**: Approved

**Input**: User request: "tôi muốn xoá phần âm nhạc đi" — remove the music player feature, music generation scripts, and `data/music/` (~2.56 GB) while preserving the personal hobby "Nghe nhạc" in profile text.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Clean Profile Experience Without Music Player (Priority: P1)

A visitor boots through the CMD intro screen and enters the profile console without seeing any floating music player, playlist drawer, audio controls, or console errors/404s related to `tracks.json` or audio playback.

**Why this priority**: Removing the UI and JS runtime hooks ensures the main user-facing application remains clean, balanced, and error-free.

**Independent Test**: Load `index.html` via local HTTP server, transition from `#terminal-screen` to `#profile-screen`, open and close inner pages (`#bot-page`, `#color-page`), and verify zero console errors and zero requests to `tracks.json` or `data/music/`.

**Acceptance Scenarios**:

1. **Given** the user is on `#terminal-screen`, **When** the boot sequence runs, **Then** `[OK] Mounting local music file...` does not appear in `introLines`, and entering the profile screen does not attempt to load or autoplay audio.
2. **Given** the user is on `#profile-screen`, **When** inspecting the viewport on desktop or mobile, **Then** `#music-player` and `<audio>` do not exist in the DOM, and no oversized bottom padding reserved for the floating player distorts layout spacing.
3. **Given** the user navigates to `#bot-page` ("Sở thích") or `#color-page` ("Rich Text Colorizer") and returns home, **When** `showInnerPage` and `hideInnerPage` run, **Then** no `TypeError` occurs from missing `player` references.

---

### User Story 2 - Remove Local Music Assets, Scripts, and Docs (Priority: P1)

The repository no longer stores `data/music/` (~2.56 GB of audio files and `tracks.json`), music manifest generation scripts, or npm scripts/documentation referencing local music playback.

**Why this priority**: Explicitly requested by the user to reclaim disk space and keep repository tooling/docs accurate.

**Independent Test**: Inspect filesystem, `package.json`, and `README.md` to confirm `data/music/`, `scripts/generate-music.js`, `generate_tracks.js`, and `tracks_output.js` are deleted and no music-player scripts or setup docs remain.

**Acceptance Scenarios**:

1. **Given** the workspace root, **When** checking files on disk, **Then** `data/music/`, `scripts/generate-music.js`, `generate_tracks.js`, and `tracks_output.js` do not exist.
2. **Given** `package.json` and `README.md`, **When** reading scripts and documentation, **Then** `music:generate`, `build:music`, and Music Player feature/instructions are removed, while personal hobby `"Nghe nhạc"` remains intact.

---

### User Story 3 - Preserve Personal Hobby "Nghe nhạc" and Discord Spotify Presence (Priority: P2)

Personal profile information ("Nghe nhạc" in `about-card` tags, `introLines` Passion, and `bot-page` hobby card) and Discord Lanyard Spotify status remain untouched.

**Why this priority**: User explicitly asked to keep the "Nghe nhạc" hobby in the personal profile; Spotify status comes from Discord Lanyard presence, not the local music player.

**Independent Test**: Verify `"Nghe nhạc"` appears in `index.html` (`about-card` and `bot-page`) and `script.js` (`introLines`), and Lanyard Spotify rendering remains functional.

**Acceptance Scenarios**:

1. **Given** the profile page and Sở thích inner page, **When** viewing personal bio/hobbies, **Then** `"Nghe nhạc"` is still displayed.

### Edge Cases

- Clicking `#page-one-link` ("Về tôi") still calls `preventDefault()` cleanly (was previously grouped near the bottom of the music player section in `script.js`).
- Opening and closing `#color-page` or `#bot-page` multiple times must not reference `player`.
- Empty `scripts/` directory after removing `scripts/generate-music.js` should be removed if no other scripts remain.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: `index.html` MUST NOT contain `#music-player`, `#playlist-panel`, `#volume-control`, or `#audio-player`.
- **FR-002**: `script.js` MUST NOT contain `MUSIC_MANIFEST_PATH`, music DOM queries, playlist/audio/volume handlers, `startMusic()`, or `player` references in `showScreen`, `enterConsole`, `showInnerPage`, `hideInnerPage`, or `introLines`.
- **FR-003**: `script.js` MUST preserve the `#page-one-link` click `preventDefault()` handler, CMD terminal logic, Discord Lanyard presence, avatar decorations, inner pages, and pointer tilt/ripple effects.
- **FR-004**: `styles.css` MUST remove `.music-player`, `.playlist-*`, `.play-btn`, `.next-btn`, `.player-art`, `.track-*`, `.progress`, `.volume-*`, `.visualizer`, `@keyframes bars`, and adjust `.screen` bottom padding no longer needed for the floating player.
- **FR-005**: `data/music/`, `scripts/generate-music.js` (and empty `scripts/`), `generate_tracks.js`, and `tracks_output.js` MUST be deleted from disk.
- **FR-006**: `package.json` MUST remove `music:generate` and `build:music` scripts, and `README.md` MUST remove Music Player feature/usage/tech references while preserving `"Nghe nhạc"` in Sở thích.
- **FR-007**: Personal hobby `"Nghe nhạc"` in `index.html` and `script.js` MUST be preserved.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Zero references to `music-player`, `tracks.json`, `audio-player`, `startMusic`, `generate-music`, or `MUSIC_TRACKS` exist in `index.html`, `styles.css`, `script.js`, `package.json`, and `README.md`.
- **SC-002**: `data/music/`, `scripts/generate-music.js`, `generate_tracks.js`, and `tracks_output.js` no longer exist on disk.
- **SC-003**: Serving the site locally and running through CMD boot -> Profile -> Sở thích (`#bot-page`) -> Rich Text Colorizer (`#color-page`) produces 0 runtime console errors and 0 failed local asset requests.
