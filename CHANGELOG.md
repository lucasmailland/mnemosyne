# Changelog

All notable changes to Mnemosyne are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/). While the version is `0.x`, a minor release (`0.2.0`)
may break compatibility and a patch release (`0.1.1`) does not.

Every package, the SDKs and the agent plugin share one version number. A pull request that
changes what users see adds a line under **Unreleased**; see [CONTRIBUTING.md](CONTRIBUTING.md).

## [Unreleased]

### Changed

- The Python SDK (`mnemo-ai-sdk`) requires Python 3.10 or later. Python 3.9 reached end of life in
  October 2025, and the fixed releases of its dependencies (`anyio`, `pytest`) no longer support it.

### Security

- Dependencies moved past published advisories: `ws` 8.23.1 (the server's WebSocket),
  `cross-spawn` 7.1.2, `minimatch` 11.0.11, and in the Python SDK's lockfile `anyio` 4.16.0
  and `certifi` 2026.11.20.

## [0.1.1] — 2026-12-07

### Fixed

- Federation routes mount at boot again. The server wired federation after building its router,
  so the nine federation paths were missing from the router and from `/openapi.json` even though
  the log said `federation.ready`.
- Scoped API keys (`MNEMO_SCOPED_AUTH=1`) verify the secret before anything else, so a wrong
  secret can no longer tell a revoked, expired or unknown key apart: every failure answers
  `Invalid API key`.
- Managed session collapse keeps distinct facts that share a `topicKey` instead of letting one
  replace the other, and an exact repetition keeps the supporting messages of every copy.
- Recall's worth gate reads the raw success and failure evidence, not the decayed prior, so a
  memory judged useful long ago no longer becomes unservable as it decays.
- The dashboard runs `react-dom` at the same version as `react` (19.3.1).

### Changed

- Dependencies: `@opentelemetry/api` 1.10.0, `@opentelemetry/exporter-trace-otlp-http` 0.301.2,
  `@vitest/coverage-v8` 5.1.1 and `tinybench` 6.2.4.
- `release-please.yml` and `docker-publish.yml` run only when started by hand, so turning GitHub
  Actions back on can no longer publish a release or an image from a push.

## [0.1.0] — 2026-11-22

First public release. Versioning starts here: the earlier internal `3.x` line is not continued,
and its history is not part of this repository.

### Memory

- Ten typed kinds of memory (facts, decisions, episodes, entities, strategies, workflows, skills,
  tasks, events and reasoning), each recalled and forgotten in its own way.
- Bitemporal facts: every fact keeps when it holds in the world and when the system learned it.
  Forgetting closes a period; nothing is deleted, so past beliefs stay queryable.
- Hybrid recall: full-text and vector search in one call, relevance first, with memory-graph
  context, a Redis hot tier and an optional LLM rerank.
- Sessions become memories: stream the turns, collapse the session, and facts, decisions and
  entities are extracted from it.
- Conflict detection and corrections that keep lineage; background consolidation; reminders by
  time or by condition; a typed relation graph with nine relation verbs.

### Security and teams

- Postgres row-level security with `FORCE` on tenant tables; workspace isolation tested under a
  restricted database role.
- Four sensitivity tiers on every memory, enforced as a per-key ceiling (a hidden row answers 404).
- Personal data redacted on write; API keys with scopes and a sensitivity ceiling; approvals for
  sensitive actions; an append-only audit log.

### Ways in

- MCP server with 37 tools (`MNEMO_MCP_TOOLS=core` serves 9), a REST API with OpenAPI, gRPC and
  WebSocket, the `mnemo` CLI, a typed TypeScript client, Python and Go SDKs, and a web dashboard.
- Agent plugin for Claude Code, Codex, Cursor, OpenCode and Gemini; conversation capture is
  opt-in per host (`mnemo install --capture <host>`).
- Bring your own model API: OpenAI, Anthropic, Google, Cohere, Mistral, Voyage, AWS Bedrock, or a
  local Ollama behind `--profile local`. No model or key ships with it.

### Known limits

See [`docs/STATUS.md`](docs/STATUS.md): pinning does not raise a fact in recall, default recall
searches seven of the ten kinds, and the Python and Go SDKs are not on PyPI or tagged yet.

[Unreleased]: https://github.com/lucasmailland/mnemosyne/compare/v0.1.1...HEAD
[0.1.1]: https://github.com/lucasmailland/mnemosyne/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/lucasmailland/mnemosyne/releases/tag/v0.1.0
