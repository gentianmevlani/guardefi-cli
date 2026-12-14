# GuardeFi CLI changelog

Selected public releases of [@guardefi/cli](https://www.npmjs.com/package/@guardefi/cli?activeTab=versions). Dates follow npm publication timestamps in UTC. The npm tarballs contain the CLI. GitHub archives contain the documentation and checksum utility.

## [0.2.7](https://www.npmjs.com/package/@guardefi/cli/v/0.2.7) · 2026-12-14

- Native Hardhat 2 & 3 project bridge (`guardefi hardhat`, `guardefi new --framework hardhat`).
- Official zero-dependency, read-only MCP server (`guardefi mcp [serve|config]`, 12 tools, 3 resources, 3 prompts).
- Wired live Anvil `fork-proof`, `safe-preflight`, `authority`, Hunter2 `triage`, branded offline HTML reports, and Pro GitHub PR review comments (`guardefi report --format pr-comment`).

## [0.2.5](https://www.npmjs.com/package/@guardefi/cli/v/0.2.5) · 2026-12-13

- Uses Halmos bundled Yices solver when Bitwuzla is not installed, preventing false `REVIEW` verdicts on machines without Bitwuzla.

## [0.2.4](https://www.npmjs.com/package/@guardefi/cli/v/0.2.4) · 2026-12-13

- Fixes `doctor --fix`, transaction receipt verification, and local ISLX/TypeScript checks in the published npm tarball.

## [0.2.3](https://www.npmjs.com/package/@guardefi/cli/v/0.2.3) · 2026-12-12

- Validate policies and recheck local projects as files change with `policy` and `watch`.
- Inspect recorded runs with `history` and project status with `dashboard`.
- Export reports for review. The [sample HTML report](https://guardefi.net/sample-review.html) shows an unresolved check from a fast run.
- See [release notes](releases/v0.2.3.md) for the archive checksum and [pricing](https://guardefi.net/#pricing) for plan limits.

## [0.2.2](https://www.npmjs.com/package/@guardefi/cli/v/0.2.2) · 2026-12-12

- Fixed a gap in receipt coverage. The behavioral comparison now passes the full diff into receipt generation alongside the summary. External receipt signatures cover the full diff and Safe nonce.
- Added initializer checks against proxy state at a pinned block.
- Added Safe bundle generation, clear-signing descriptors and external Ed25519 attestation. These features do not establish that a proposed transaction is safe.

## [0.2.1](https://www.npmjs.com/package/@guardefi/cli/v/0.2.1) · 2026-12-10

- Added `guardefi upgrade` for reviewing a proxy upgrade against bytecode identity, initializer state and storage layout.

## [0.2.0](https://www.npmjs.com/package/@guardefi/cli/v/0.2.0) · 2026-12-10

- Introduced a guided terminal menu and revised the CLI quickstart.

## [0.1.0](https://www.npmjs.com/package/@guardefi/cli/v/0.1.0) · 2026-12-03

- First non-prerelease CLI version on npm. The staging version 0.0.0-stage was published earlier that day.

## Reporting and verification

Use the [issue tracker](https://github.com/gentianmevlani/guardefi-cli/issues) for reproducible bugs and [private reporting](SECURITY.md) for security concerns. This tracker opened after the releases above. Earlier fixes are documented retrospectively.

[Verify the npm archives](README.md#check-the-npm-archive) against [SHA256SUMS](releases/SHA256SUMS) and the [website release record](https://guardefi.net/releases).
