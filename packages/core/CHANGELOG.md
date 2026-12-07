# Changelog — @mnemo-ai/core

All notable changes are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and the project uses [Semantic Versioning](https://semver.org/).

## [0.1.1] — 2026-12-07

### Fixed

- Managed session collapse keeps distinct facts that share a `topicKey` instead of letting one
  replace the other, and an exact repetition keeps the supporting messages of every copy.
- Recall's worth gate (cold, hot and pointer tiers) reads the raw success and failure evidence,
  not the decayed prior, so a memory judged useful long ago no longer becomes unservable as it
  decays.

### Changed

- Dependencies: `tinybench` 6.2.4 and `@vitest/coverage-v8` 5.1.1 (development only).

## [0.1.0] — 2026-11-22

First public release of `@mnemo-ai/core`. Versioning starts here: the earlier internal
`3.x` line is not continued, and its history is not part of this repository.
