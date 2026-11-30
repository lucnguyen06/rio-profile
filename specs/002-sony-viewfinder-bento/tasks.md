# Tasks: Sony Viewfinder × Dark Bento Redesign & Birthday Decryption

**Input**: `specs/002-sony-viewfinder-bento/spec.md`, `specs/002-sony-viewfinder-bento/plan.md`

- [x] T001 Build redesigned `index.html` with CMD boot screen, Viewfinder telemetry HUD, Bento Grid (Hero + Badges, Lanyard Presence, Birthday Decryption card, Interactive Hobbies, About, Contact), and Unity Rich Text Colorizer modal.
- [x] T002 Build redesigned `styles.css` implementing Sony Viewfinder × Dark Bento palette (`#090b0e`, `#11141b`, `#ff6b2b`, `#2ce5d5`), `Be Vietnam Pro` + `JetBrains Mono`, viewfinder brackets, Bento grid responsive rules, Birthday game states, and themed browser surfaces (`::selection`, `:focus-visible`, scrollbars).
- [x] T003 Rewrite `script.js` cleanly with modular sections: CMD terminal (with `birthday` command), Lanyard Discord/Spotify sync (decoupled clock vs sync status pill), decoration cycling + manual picker, interactive Hobby switcher, Birthday Decryption mini-game + realtime Dec 29 countdown + `localStorage` + confetti burst, Contact copy-email helper, and HTML-escaped Unity Rich Text Colorizer modal.
- [x] T004 Update `README.md` to document the new Sony Viewfinder × Dark Bento design and Birthday Decryption feature.
- [x] T005 Run `node --check script.js`, DOM/asset verification script, `impeccable detect --json`, two-axis `code-review`, and generate `DESIGN.md`.
