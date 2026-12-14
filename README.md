# GuardeFi CLI & MCP Server

**Review Solidity upgrades before signing.** Compare 32-byte storage layouts, run bounded Halmos symbolic checks on Foundry and Hardhat 2/3 projects, run live Anvil fork-proofs and Safe preflight audits, and expose 12 strictly read-only security tools to Claude Code, Cursor, Windsurf, and Antigravity over MCP.

[MCP Server Guide](MCP.md) · [Open-Source Harness](https://github.com/gentianmevlani/guardefi-harness) · [Changelog](CHANGELOG.md) · [Website](https://guardefi.net/) · [npm package](https://www.npmjs.com/package/@guardefi/cli) · [Releases & Checksums](https://guardefi.net/releases) · [Known limitations](https://guardefi.net/known-limitations.html) · [Security policy](SECURITY.md)

This is GuardeFi's official public repository for CLI & MCP server documentation, registry manifests (`server.json`, `glama.json`, `smithery.yaml`), release checksums, an independent checksum verifier, and issue tracking. The CLI and zero-dependency MCP server ship together on npm as [`@guardefi/cli`](https://www.npmjs.com/package/@guardefi/cli).

## Official MCP Server (Claude Code, Cursor, Antigravity, Windsurf)

Add GuardeFi's zero-dependency, strictly read-only Model Context Protocol server to `.mcp.json`, `.cursor/mcp.json`, or your client's MCP config:

```json
{
  "mcpServers": {
    "guardefi": {
      "command": "npx",
      "args": ["-y", "@guardefi/cli", "mcp"]
    }
  }
}
```

Or print your ready-to-paste client config and live tool inventory anytime:

```sh
npx -y @guardefi/cli mcp config --pretty
```

### Exposed MCP Tools (12 Strictly Read-Only Tools, 3 Resources, 3 Prompts)

Every tool carries explicit `readOnlyHint: true` and `destructiveHint: false` annotations. GuardeFi holds zero private keys and never signs or broadcasts transactions.

| Tool | What it checks |
| --- | --- |
| `guardefi_status` | Foundry or Hardhat workspace contracts, ISL policies, and inbox integrity |
| `guardefi_doctor` | Forge, Cast, Anvil, Halmos, Solc, Z3, and project readiness diagnostics |
| `guardefi_storage` | 32-byte storage slot packing & ERC-1967/ERC-7201 upgrade collision diffs |
| `guardefi_check` | Storage diff + behavioral liveness diff + Halmos bounded ISL verification |
| `guardefi_triage` | Hunter2 6-engine semantic diff ranking (`OBSERVED` prioritization only) |
| `guardefi_upgrade` | Live ERC-1967 proxy upgrade verifier (exact solc recompile, initializers, storage) |
| `guardefi_fork_proof` | Offline EIP-712 Safe tx hash or live pinned Anvil fork execution proof + re-init probes |
| `guardefi_authority` | Protocol authority graph (timelocks, Safes, roles) & privilege escalation scan |
| `guardefi_safe_preflight` | Safe multisig threshold, TransactionGuard, untrusted modules, and attester separation |
| `guardefi_verify_standalone` | Offline Release Receipt & Safe Transaction Builder bundle verification |
| `guardefi_hardhat_inspect` | Hardhat 2/3 config, custom `paths.sources`, artifacts, and `node_modules` remappings |
| `guardefi_lock_verify` | Inspect, cryptographically verify, or diff ISL security lockfiles |

See [MCP.md](MCP.md) for resources (`guardefi://capabilities`, `guardefi://epistemic-model`, `guardefi://workflows`) and guided prompts (`review-upgrade`, `audit-safe-proposal`, `verify-release-receipt`).

## Try a Local Review in 15 Seconds (Foundry or Hardhat 2/3)

Requires Node.js 22.12+ and [Foundry](https://getfoundry.sh/) (plus [Halmos](https://github.com/a16z/halmos) for symbolic checks). Set `GUARDEFI_TELEMETRY=0` to opt out of anonymous [usage counts](https://guardefi.net/privacy.html).

```sh
npm install -g @guardefi/cli
guardefi new my-vault --framework hardhat   # or foundry
cd my-vault
guardefi storage . VaultV1 VaultV2
guardefi check . VaultV2Backdoor VaultV1 --isl policies/vault.isl
```

| Exit | Result | Next step |
| --- | --- | --- |
| 0 | `SHIP` | Review which checks ran and what they covered. |
| 1 | `NO_SHIP` | Investigate the failed check and decoded counterexample before proceeding. |
| 2 | Error | Fix the input or environment and rerun. |
| 3 | `REVIEW` | Resolve missing evidence or unsupported behavior. |

A verdict never replaces an independent audit, and `OBSERVED`/`BOUNDED` checks never authorize `SHIP` alone. Read the [known limitations](https://guardefi.net/known-limitations.html) and reproduce our benchmarks in the [open-source verification harness](https://github.com/gentianmevlani/guardefi-harness).

## Check the npm Archive

```sh
npm pack @guardefi/cli@0.2.7 --ignore-scripts
node verify.mjs guardefi-cli-0.2.7.tgz
```

Compare the digest against [releases/SHA256SUMS](releases/SHA256SUMS) and [guardefi.net/releases](https://guardefi.net/releases).

## Feedback & Support

Use [GitHub Issues](https://github.com/gentianmevlani/guardefi-cli/issues) for public questions and reproducible bugs, or contact `support@guardefi.net`. Report suspected security vulnerabilities [privately](SECURITY.md).

Run `node --test` to test the checksum utility. Repository materials are licensed under [Apache-2.0](LICENSE).
