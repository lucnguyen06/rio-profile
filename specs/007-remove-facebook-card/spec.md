# Feature Specification: Remove Góc Facebook Card

**Feature Branch**: `007-remove-facebook-card`

**Created**: 2026-12-01

**Status**: Approved

**Input**: User request: "tôi thi dùng ảnh disss và xoá thêm phần này đi" (screenshot of `#facebook-card` "Góc Facebook") — keep Discord Lanyard avatar sync and remove the `#facebook-card` Bento block, restoring Row 3 as `Về Rio` (`span 7`) + `Ping mình ở đây` (`span 5`).

## Requirements
- **FR-001**: Remove `#facebook-card` from `index.html` and place `#about-card` (`span 7`) alongside `#contact-card` (`span 5`).
- **FR-002**: Remove `.card-facebook` and `.fb-*` rules and `.about-split` from `styles.css`; restore `.card-about` to `grid-column: span 7`.
- **FR-003**: Remove `#copy-fb-btn` listener from `script.js` while keeping Discord Lanyard avatar sync and `#facebook-link` in `#contact-card`.
- **FR-004**: Update `DESIGN.md` and `README.md`, and pass `impeccable detect --json`, `node --check script.js`, and DOM/asset checks.
