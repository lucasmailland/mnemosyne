# Changelog — @mnemo-ai/adapter-postgres

All notable changes are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and the project uses [Semantic Versioning](https://semver.org/).

## [0.1.1] — 2026-12-07

### Fixed

- Managed session collapse keeps distinct facts that share a `topicKey`, and an exact repetition
  keeps the supporting messages of every copy.
- The recall query's worth gate reads the raw success and failure evidence, matching core.

### Changed

- Dependencies: `@vitest/coverage-v8` 5.1.1 (development only).

## [0.1.0] — 2026-11-22

First public release of `@mnemo-ai/adapter-postgres`. Versioning starts here: the earlier internal
`3.x` line is not continued, and its history is not part of this repository.
