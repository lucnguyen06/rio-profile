# Feature Specification: GitHub Live Stats Bento Card

**Feature Branch**: `005-github-live-stats`

**Created**: 2026-12-01

**Status**: Approved (Option 1 selected by user)

**Input**: User selected Option 1: integrate public GitHub REST API (`lucnguyen06`) to display live developer stats and recent repositories alongside Discord Lanyard presence.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Live GitHub Stats & Recent Repositories (Priority: P1)

A visitor sees Rio's real GitHub profile stats (`Public Repos`, `Followers`, `Following`) and up to 2 recently updated public repositories fetched from GitHub's public REST API (`https://api.github.com/users/lucnguyen06` and `/repos?sort=updated&per_page=2`).

**Acceptance Scenarios**:

1. **Given** the page loads, **When** GitHub API succeeds (or cached data < 5 minutes exists in `sessionStorage`), **Then** `.card-github` renders numeric stats, sync status (`GitHub OK` / `Đã cache`), and clickable repository cards with safe `https://` links, escaped text, language badge, and star count.
2. **Given** GitHub API fails, times out (`8000ms`), or returns `403` rate limit, **When** the fetch rejects, **Then** `.card-github` shows a clear Vietnamese error/fallback state and allows manual retry via `#gh-refresh-btn` without throwing uncaught exceptions.

## Requirements

- **FR-001**: Add `.card-github` (`span 7`) alongside `.card-contact` (`span 5`) and anchor the grid with `.card-about` (`span 12` horizontal close).
- **FR-002**: Fetch `https://api.github.com/users/lucnguyen06` and `https://api.github.com/users/lucnguyen06/repos?sort=updated&per_page=2` with `AbortController` (`8000ms` timeout) and 5-minute `sessionStorage` cache to respect GitHub's 60 req/hr unauthenticated limit.
- **FR-003**: Escape all dynamic text via `escapeHtml()` and validate repository URLs (`^https:\/\/`).
- **FR-004**: Pass `impeccable detect --json`, `node --check script.js`, DOM/asset checks, and unit tests.
