# Feature Specification: Replace GitHub Live Card with Facebook Pinned Card

**Feature Branch**: `006-facebook-pinned-card`

**Created**: 2026-12-01

**Status**: Approved

**Input**: User request: "tôi nhớ là muốn ở face mà nên bỏ cái github này đi" — remove the GitHub Live Stats card and GitHub API polling, and replace that Bento slot with a Gen Z Facebook Pinned Card linking to `https://www.facebook.com/lucnguyen2912` using truthful bio content (no fake API claims or fabricated follower counts).

## Requirements

- **FR-001**: Remove `#github-card` from `index.html`, `.card-github` / `.gh-*` styles from `styles.css`, and `fetchGitHubStats` / GitHub caching / `sanitizeHttpsUrl` from `script.js` (keeping the GitHub social link in `#contact-card`).
- **FR-002**: Add `#facebook-card` (`span 7`) featuring `Nguyễn Tấn Lực` (`fb.com/lucnguyen2912`), pinned status quote, real interest highlight chips, direct `"Mở Facebook"` CTA, and `"Copy link"` button (`#copy-fb-btn`).
- **FR-003**: Update `DESIGN.md` and `README.md` to remove GitHub Live Stats and document the Facebook Pinned Card.
- **FR-004**: Pass `impeccable detect --json`, `node --check script.js`, DOM/asset checks, and unit tests.
