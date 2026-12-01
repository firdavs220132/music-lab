# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## Unreleased

### Added
- Keyboard shortcuts for playback (`Space` to play/pause, `M` to mute/unmute, `Option/Alt + Left/Right` to skip tracks)

### Improved
- Playback and history management: added one-click "Clear history" and "Clear queue" actions

## [0.2.0] - 2026-12-01

### Improved
- Persistent collections: added export/import functionality to backup and restore liked songs, playlists, and listening history as JSON files
- Persistent collections: added storage usage indicator showing how much localStorage space is used
- Typed music catalog: added genre, mood, and sort filter types (`AudiusGenre`, `AudiusMood`, `SearchFilters`) for more precise audio search
- Typed music catalog: `audio.search` and `audio.trending` now accept genre, mood, and sort parameters
- API documentation: added search filters reference table for v0.2.0 filter options
- API documentation: added error codes reference with HTTP status meanings and recommended actions
- API documentation: added rate limiting details per provider (MusicBrainz, Audius, Cover Art Archive)

## [0.1.0] - 2026-11-24

### Added
- Spotify-inspired Music Lab UI with local demo catalog
- Live music search via Deezer API
- Audio player with queue management
- Persistent collections using localStorage
- Typed music catalog and audio clients
- API documentation
- Architecture and project documentation
- CI/CD pipeline with GitHub Actions
- Issue and PR templates
- CODEOWNERS for automated review assignments
- Branch protection rules on main
- Unit tests and Playwright E2E tests

[Unreleased]: https://github.com/firdavs220132/music-lab/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/firdavs220132/music-lab/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/firdavs220132/music-lab/releases/tag/v0.1.0
