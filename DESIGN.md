# DESIGN.md — Gen Z Digicam × Y2K Bento

## Visual World
- **Concept**: Gen Z Digicam viewfinder telemetry combined with Neo-Tokyo / Y2K sticker-bento aesthetics.
- **Visitor Mode**: Experience / Interactive Personal Profile.

## Color Tokens
- `--bg`: `#07080d` (deep obsidian over `data/background/`)
- `--surface`: `#0f121b` | `--surface-elevated`: `#161b28` | `--surface-inset`: `#0a0d14`
- `--lime`: `#c8ff2e` (acid highlight, primary CTAs, synced pill, secret date)
- `--pink`: `#ff5ca8` (sakura accent, live badge, POV button, frame cycle)
- `--cyan`: `#38f2ff` (focus ring, handle, active hobby state)
- `--orange`: `#ff7834` (countdown numerals, slow-living quote accent)

## Typography
- **Display**: `"Bricolage Grotesque"` (`600`–`800`)
- **UI & Body**: `"Be Vietnam Pro"` (`400`–`800`)
- **Telemetry & Cipher**: `"JetBrains Mono"` (`400`–`700`) with `tabular-nums`

## Key Features & Surfaces
- **Top Digicam HUD & Zine Strip (`.vf-hud`, `.zine-ticker`)**: Live badge, Vietnam clock, Lanyard sync state, Unity Colorizer & Contact shortcuts, plus wrapped zine strip.
- **Hero Digicam Card (`.card-hero`)**: Interactive Shutter/Filter switcher (`RAW`, `FILM 2K6`, `NEO TOKYO`, `GOLDEN HR`) with flash pulse, tilted Gen Z sticker pills, avatar decoration switcher, and Discord badges.
- **Presence & Spotify Vinyl (`.card-presence`)**: Spinning Spotify album cover + live track progress bar when listening, falling back cleanly to game/app or chill state.
- **Birthday Decryption (`.card-birthday`)**: 6-attempt "Check Var" mini-game with Higher/Lower chips, 3 progressive hints, confetti, realtime Dec 29 countdown, and interactive celebration note switcher.
- **Hobbies & POV Switcher (`.card-hobbies`)**: 4 tabs with spec chips and rotating POV quotes.
- **About & Contact (`.card-about`, `.card-contact`)**: Slow-living bio + pull-quote card (`span 7`) alongside platform-tinted social pills with email & phone copy buttons (`span 5`).
