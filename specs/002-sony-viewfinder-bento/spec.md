# Feature Specification: Sony Viewfinder × Dark Bento Redesign & Birthday Decryption

**Feature Branch**: `002-sony-viewfinder-bento`

**Created**: 2026-12-01

**Status**: Approved (Concept A selected by user)

**Input**: Complete redesign of `rio-profile` following Concept A ("Sony Viewfinder × Cyber Bento") plus an interactive Birthday Guessing mini-game ("Đoán Ngày Sinh Nhật").

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Viewfinder Boot & Bento Profile Experience (Priority: P1)

A visitor starts on the Windows 11 CMD boot terminal (or enters immediately), then lands on an asymmetric **Sony Viewfinder × Dark Bento** grid displaying Rio's identity, avatar + decoration + Discord badges, live Lanyard Discord/Spotify presence, hobbies, bio, and contact links without any audio/music player.

**Independent Test**: Load `index.html`, advance from `#terminal-screen` to `#profile-screen`, verify Bento modules adapt cleanly across desktop (multi-column) and mobile (single-column), and verify zero `music-player` elements or audio requests.

**Acceptance Scenarios**:

1. **Given** the CMD boot screen is active, **When** the user clicks `Enter Viewfinder` or presses `Enter` outside the CMD input, **Then** `#profile-screen` becomes active with the Viewfinder HUD telemetry bar and Bento grid.
2. **Given** Lanyard API returns data (or fails/times out), **When** `fetchDiscordPresence()` completes, **Then** the sync pill accurately retains error/stale state (`lỗi kết nối` / `chậm phản hồi`) instead of being overwritten every second by `updateVietnamClock()`.
3. **Given** the user clicks `Unity Rich Text` vs `Liên hệ`, **When** interacting with navigation, **Then** `Unity Rich Text` opens the Rich Text Colorizer modal/panel and `Liên hệ` scrolls/focuses the dedicated Contact Bento card (fixing the old mislabeled link).

---

### User Story 2 - Birthday Decryption Mini-Game & Countdown Unlock (Priority: P1)

A visitor plays the **Đoán Ngày Sinh Nhật** mini-game inside its Bento card without seeing `29 - 12 - 2006` spoiled anywhere in the initial DOM.

**Independent Test**: Enter incorrect dates, request progressive hints, observe per-field (`Ngày`, `Tháng`, `Năm`) Higher/Lower + closeness feedback, then submit `29 - 12 - 2006` and verify unlock state, realtime countdown to next Dec 29, age calculation, celebration effect, decoration picker, and `localStorage` persistence.

**Acceptance Scenarios**:

1. **Given** the Birthday card is locked, **When** inspecting the initial page, **Then** `29 - 12 - 2006` does not appear in visible UI text.
2. **Given** an incorrect guess (e.g. `15 - 11 - 2005`), **When** clicking `Kiểm tra`, **Then** a guess row renders per-field badges (`✓` exact, close `±2d / ±1m / ±1y`, or far with `↑`/`↓` direction) and decrements remaining attempts (6 max).
3. **Given** the user requests hints, **When** clicking `Gợi ý`, **Then** up to 3 progressive clues reveal one at a time (zodiac, late-December/post-Noel, 2k6 generation).
4. **Given** the user guesses `29 - 12 - 2006`, **When** submitted, **Then** the card transitions to **Birthday Unlocked** state showing `29 · 12 · 2006`, calculated age, live countdown to the next Dec 29 (`Asia/Ho_Chi_Minh`), secret message, badge unlock, and decoration selector, persisted in `localStorage` with a `Chơi lại` reset button.
5. **Given** all 6 attempts fail without guessing correctly, **When** attempts reach 0, **Then** inputs disable and a `Thử lại` button resets the round cleanly.

---

### User Story 3 - Interactive Hobbies, Badges & Safe Unity Rich Text Colorizer (Priority: P2)

A visitor explores Rio's 4 hobbies interactively, views Discord badges from `data/badges/`, switches avatar decorations from `data/decoration/`, and uses the Unity Rich Text Colorizer safely.

**Independent Test**: Click each hobby tab (`Cầu lông`, `Nghe nhạc`, `Đi bộ`, `Nhiếp ảnh`), cycle/select a decoration, open Unity Rich Text Colorizer, enter `<script>alert(1)</script>`, and verify preview escapes HTML rather than executing or injecting tags.

## Requirements *(mandatory)*

- **FR-001**: Redesign `index.html`, `styles.css`, and `script.js` into the **Sony Viewfinder × Dark Bento** aesthetic with `Be Vietnam Pro` and `JetBrains Mono`, matte obsidian surfaces, viewfinder corner brackets, Sony orange-amber (`#ff6b2b`) + focus-peaking cyan (`#2ce5d5`) palette, and custom inline SVG icons (no emoji icon placeholders, no gradient text, no eyebrow kickers above headings).
- **FR-002**: Preserve CMD multi-tab terminal (`cmd` + interactive `cmd 2`), including a `birthday` command hint, and allow returning to CMD from the Viewfinder HUD.
- **FR-003**: Render real SVG badges from `data/badges/` and keep Discord Lanyard API polling + decoration fallback (`data/decoration/`).
- **FR-004**: Implement Birthday Decryption mini-game (`29 - 12 - 2006`) with 6 attempts, per-field Higher/Lower closeness feedback, 3 progressive hints, live countdown to next Dec 29 on unlock, age display, confetti/glow celebration (respecting `prefers-reduced-motion`), decoration selector, and `localStorage` persistence.
- **FR-005**: Fix legacy bugs: separate Vietnam clock display from Lanyard sync status pill; fix Contact link vs Unity Rich Text Colorizer button; escape HTML in Unity Rich Text preview (`escapeHtml`) and sanitize/validate inputs.
- **FR-006**: Keep `Nghe nhạc` as a hobby only; zero audio/music player elements or scripts.

## Success Criteria *(mandatory)*

- **SC-001**: All 44+ DOM IDs bound in `script.js` exist in `index.html` and all referenced local assets in `data/` exist on disk.
- **SC-002**: `node --check script.js` passes with zero syntax errors, and `impeccable detect` reports zero critical structural/craft-floor issues.
- **SC-003**: `29 - 12 - 2006` is absent from static HTML/CSS and only revealed dynamically upon solving the Birthday Decryption game.
