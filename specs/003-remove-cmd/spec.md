# Feature Specification: Remove Windows CMD Intro Screen

**Feature Branch**: `003-remove-cmd`

**Created**: 2026-12-01

**Status**: Approved

**Input**: User request: "bỏ hẳn cmd đi" — remove the Windows 11 CMD intro screen and load directly into the Sony Viewfinder × Dark Bento profile page.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Immediate Landing on Viewfinder Profile (Priority: P1)

A visitor opens `index.html` and immediately sees the Sony Viewfinder × Dark Bento profile page without any CMD boot gate or extra click.

**Acceptance Scenarios**:

1. **Given** the page loads, **When** `index.html` renders, **Then** `#profile-screen` is immediately active, `<body>` does not have `terminal-active`, and `#terminal-screen` / `#open-cmd-btn` do not exist.
2. **Given** `styles.css` and `script.js`, **When** inspected, **Then** zero `.cmd-*` styles and zero CMD terminal logic remain, while Discord presence, Birthday Decryption, Hobbies, Contact, and Unity Colorizer modal work cleanly.

## Requirements

- **FR-001**: Remove `#terminal-screen`, `body.terminal-active`, and `#open-cmd-btn` from `index.html`.
- **FR-002**: Remove `.cmd-*` and unused multi-screen switching CSS from `styles.css`.
- **FR-003**: Remove all CMD terminal variables, functions, and event listeners from `script.js`.
- **FR-004**: Update `README.md` and `DESIGN.md` to remove CMD references.
