# DESIGN.md — Sony Viewfinder × Dark Bento

## Visual World
- **Concept**: Sony Alpha camera viewfinder telemetry combined with a dark matte Bento grid.
- **Visitor Mode**: Experience / Interactive Showcase.

## Color Tokens
- `--bg`: `#07090d` (obsidian canvas scrim over `data/background/`)
- `--surface`: `#0e1118` (primary Bento surface)
- `--surface-elevated`: `#141822` (interactive cards & controls)
- `--surface-inset`: `#090c12` (telemetry cells, inputs, code output)
- `--sony-orange`: `#ff6b2b` (primary shutter/action accent)
- `--focus-cyan`: `#2ce5d5` (focus-peaking indicator & focus ring)
- `--text`: `#f3f5f8` | `--muted`: `#98a4bc` | `--subtle`: `#76829b`
- Semantic feedback: `--green` (`#34d399`), `--amber` (`#fbbf24`), `--red` (`#f87171`)

## Typography
- **UI & Display**: `"Be Vietnam Pro"` (`400`–`800`), crisp solid display headings without gradient-text masks or eyebrow kickers.
- **Telemetry, Code & Cipher**: `"JetBrains Mono"` (`400`–`700`) with `font-variant-numeric: tabular-nums`.

## Layout & Components
- **Viewfinder Telemetry HUD (`.vf-hud`)**: `REC` badge, `SONY α · HCMC`, decoupled Vietnam clock (`#vn-clock`) and Lanyard sync badge (`#sync-pill`), plus quick actions (`Unity Colorizer`, `Liên hệ`).
- **12-Column Responsive Bento Grid**:
  - `.card-hero` (`span 7`): Viewfinder corner brackets, EXIF banner, avatar + decoration switcher (`data/decoration/`), status orb, and Discord badges (`data/badges/`).
  - `.card-presence` (`span 5`): Live Lanyard status, custom status, resting/active activity block, Spotify & lifestyle telemetry.
  - `.card-birthday` (`span 6`): 6-attempt Birthday Decryption mini-game with Higher/Lower closeness feedback, 3 hints, confetti celebration, and realtime Dec 29 countdown unlock.
  - `.card-hobbies` (`span 6`): 4-tab interactive switcher with custom SVG icons (`Cầu lông`, `Nghe nhạc`, `Đi bộ`, `Nhiếp ảnh`).
  - `.card-about` (`span 7`) + `.card-contact` (`span 5`): Personal bio and direct social/email/phone links.
- **Unity Rich Text Colorizer Modal**: Accessible dialog with HTML-escaped preview.
