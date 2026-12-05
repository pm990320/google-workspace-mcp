# Changelog

## [2.4.0](https://github.com/pm990320/google-workspace-mcp/compare/v2.3.6...v2.4.0) (2026-12-05)


### Features

* add Google People API (Contacts) support ([#1](https://github.com/pm990320/google-workspace-mcp/issues/1)) ([d27b5c2](https://github.com/pm990320/google-workspace-mcp/commit/d27b5c25d8d98c36c141ea898f4868a6a919a437))
* config-dir env var, relative token paths, all-day events, eventType in listings ([060bdd4](https://github.com/pm990320/google-workspace-mcp/commit/060bdd4f26a58afcd070aa1a0f893786608c0cbf))
* config-dir env var, relative token paths, all-day events, eventType in listings ([ee2de5c](https://github.com/pm990320/google-workspace-mcp/commit/ee2de5c009760d4c184265b55372a0c81828ab57))
* tool allowlist via GOOGLE_MCP_ENABLED_TOOLS registers only matching tools ([e2957a4](https://github.com/pm990320/google-workspace-mcp/commit/e2957a42f8e163921641eb53a8a55d0f20bca130))


### Bug Fixes

* **accounts:** persist token+config before sending OAuth success response ([efae9f7](https://github.com/pm990320/google-workspace-mcp/commit/efae9f74c2b264695828e73d468703bb70a3a466))
* **accounts:** persist token+config before sending OAuth success response ([084c0f0](https://github.com/pm990320/google-workspace-mcp/commit/084c0f0762a72d0943175498808f6664d324427b))
* **accounts:** save token with the addAccount credentials and escape callback errors ([32c092f](https://github.com/pm990320/google-workspace-mcp/commit/32c092f21da6b977da59d2a8f49564243024262c))
* exit on parent disconnect to prevent orphaned zombie processes ([0fce581](https://github.com/pm990320/google-workspace-mcp/commit/0fce581ffb13de5af1fa77d98612085298069234))
* exit on parent disconnect to prevent orphaned zombie processes ([c2dda24](https://github.com/pm990320/google-workspace-mcp/commit/c2dda240f512b67920279c5492bf3ff1d365de49))
* **gmail:** encode non-ASCII Subject headers as RFC 2047 encoded-words ([a611ca8](https://github.com/pm990320/google-workspace-mcp/commit/a611ca89a23458f181fbf78d10f63f5f4a944d68))
* **gmail:** non-ASCII draft subjects are garbled (mojibake) — add RFC 2047 encoded-word support ([23b7085](https://github.com/pm990320/google-workspace-mcp/commit/23b7085b96f99e868ffc6eef903b8a3ab22e3e89))

## [2.3.6](https://github.com/pm990320/google-workspace-mcp/compare/v2.3.5...v2.3.6) (2026-04-03)


### Bug Fixes

* use tag_name for checkout to fix npm publish ([c2af661](https://github.com/pm990320/google-workspace-mcp/commit/c2af6614267b144049eafbda2218b9d5a7ad12a8))
* use tag_name output for checkout instead of github.ref ([c39e1f7](https://github.com/pm990320/google-workspace-mcp/commit/c39e1f7b621b02147887843be0825ded6d99dabe))

## [2.3.5](https://github.com/pm990320/google-workspace-mcp/compare/v2.3.4...v2.3.5) (2026-04-03)


### Bug Fixes

* guard publish job with tag check instead of releases_created condition ([53f251b](https://github.com/pm990320/google-workspace-mcp/commit/53f251b377f43cde680ac09ff06e990e36356783))
* guard publish job with tag existence check ([5085566](https://github.com/pm990320/google-workspace-mcp/commit/5085566e8ab127f18d6c211b32df18d0340c9c38))


### Miscellaneous

* add release-please automation and commitlint ([4bd1676](https://github.com/pm990320/google-workspace-mcp/commit/4bd1676400e50dd8f253ee551c11e1f6cc6ee4a0))
* add release-please automation and commitlint ([dc7e4e1](https://github.com/pm990320/google-workspace-mcp/commit/dc7e4e1eeb7ff6c2ed5c4ffcb92bed270c4c8426))
* integrate npm publish into release-please workflow ([4fee682](https://github.com/pm990320/google-workspace-mcp/commit/4fee68296c7abebff81528dd75f62b05a9cce425))
* integrate npm publish into release-please workflow ([631480c](https://github.com/pm990320/google-workspace-mcp/commit/631480cc994356fe0a862727d2065dfc6532b18f))

## Changelog

All notable changes to this project will be documented in this file.
