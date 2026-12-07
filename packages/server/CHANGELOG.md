# Changelog — @mnemo-ai/server

All notable changes are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and the project uses [Semantic Versioning](https://semver.org/).

## [0.1.1] — 2026-12-07

### Fixed

- Federation routes mount at boot again. The server wired federation after building its router,
  so the nine federation paths were missing from the router and from `/openapi.json` even though
  the log said `federation.ready`.
- Scoped API keys (`MNEMO_SCOPED_AUTH=1`) verify the secret before anything else, so a wrong
  secret can no longer tell a revoked, expired or unknown key apart: every failure answers
  `Invalid API key`.

### Changed

- Dependencies: `@opentelemetry/api` 1.10.0, `@opentelemetry/exporter-trace-otlp-http` 0.301.2
  and `@vitest/coverage-v8` 5.1.1 (development only).

## [0.1.0] — 2026-11-22

First public release of `@mnemo-ai/server`. Versioning starts here: the earlier internal
`3.x` line is not continued, and its history is not part of this repository.
