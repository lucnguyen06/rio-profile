# Feature Specification: Gen Z Digicam × Y2K Bento Upgrade

**Feature Branch**: `004-genz-y2k-bento`

**Created**: 2026-12-01

**Status**: Approved

**Input**: User feedback on rendered screenshot: "tôi thấy nó đơn điệu quá không có tính gì gọi là genz" — transform the flat monochrome Bento into an expressive, Gen Z Neo-Tokyo / Y2K Digicam profile, eliminate dead card voids and layout gaps, and surface live Spotify artwork/progress.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Expressive Gen Z Visual Rhythm & Zero Dead Voids (Priority: P1)

A visitor opens the site and immediately feels Gen Z digicam/zine energy: high-contrast Y2K acid-lime/pink/cyan accents across distinct card surfaces, playful tilted sticker tags, an animated zine ticker strip, interactive viewfinder filter/snap toggle, and balanced card heights without awkward dark gaps.

### User Story 2 - Live Spotify Album Art & Progress + Rich Hobby Stage (Priority: P1)

When Discord Lanyard reports active Spotify playback, the Presence card renders the spinning album artwork and live track progress bar (removing the duplicate Spotify cell), and the Hobbies card displays rich structured tags and a POV quote switcher (`Đổi góc nhìn`) so no hollow box remains.

### User Story 3 - Tactile Gen Z Interactions & Fixed Contact Alignment (Priority: P2)

Bento cards respond with subtle desktop hover tilt (disabled under `prefers-reduced-motion`), social buttons glow in each platform's signature color, and the phone row aligns cleanly without stretched empty space.

## Requirements

- **FR-001**: Introduce Y2K/Gen Z palette (`#c8ff2e` acid lime, `#ff5ca8` sakura pop, `#38f2ff` holo cyan, `#ff7834` tangerine) and distinct card surface treatments + expressive display face (`Bricolage Grotesque` + `Be Vietnam Pro` + `JetBrains Mono`).
- **FR-002**: Add interactive Viewfinder `Snap / Filter` toggle (`Normal`, `Y2K Film`, `Cyber Pop`, `Warm Sunset`) in the Hero card + running Gen Z ticker marquee strip (pauses on hover, respects `prefers-reduced-motion`).
- **FR-003**: Render live Spotify album art + progress bar in `.card-presence` when `listening_to_spotify` is active, removing duplicate Spotify telemetry row.
- **FR-004**: Fix dead vertical voids in Hero, Hobbies, and Contact phone row (`justify-content: flex-start`), add rich hobby specs + POV switcher, and add subtle desktop 3D hover tilt.
- **FR-005**: Pass `impeccable detect --json`, `node --check script.js`, DOM/asset checks, and unit assertions.
