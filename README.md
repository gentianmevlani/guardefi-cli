<p align="center">
  <a href="https://guardefi.net">
    <img src="./assets/guardefi-banner.svg" alt="GuardeFi CLI & MCP Server — Smart contract security before and after launch" width="100%" />
  </a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@guardefi/cli"><img src="https://img.shields.io/npm/v/%40guardefi%2Fcli?style=for-the-badge&color=10b981&labelColor=07100f&logo=npm&logoColor=a6f0cc&label=%40guardefi%2Fcli" alt="npm version" /></a>
  <a href="https://github.com/gentianmevlani/guardefi-cli/blob/main/MCP.md"><img src="https://img.shields.io/badge/MCP-12_Read--Only_Tools-0f766e?style=for-the-badge&labelColor=07100f" alt="MCP Server" /></a>
  <a href="https://github.com/gentianmevlani/guardefi-harness"><img src="https://img.shields.io/badge/Harness-Open--Source_Apache--2.0-10b981?style=for-the-badge&labelColor=07100f&logo=github&logoColor=a6f0cc" alt="Open-Source Harness" /></a>
  <a href="https://guardefi.net/releases"><img src="https://img.shields.io/badge/Checksums-SHA--256_Verified-1f2937?style=for-the-badge&labelColor=07100f" alt="SHA-256 Checksums" /></a>
  <a href="https://www.producthunt.com/products/guardefi/reviews/new?utm_source=badge-product_review&utm_medium=badge&utm_source=badge-guardefi"><img src="https://img.shields.io/badge/Product_Hunt-Review-da552f?style=for-the-badge&labelColor=07100f&logo=producthunt&logoColor=ffffff" alt="Product Hunt" /></a>
</p>

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-gentianmevlani-guardefi-cli-0d8fef00/badge.svg)](https://www.tensorblock.co/mcp/servers/github-gentianmevlani-guardefi-cli-0d8fef00)

<p align="center">
  <a href="#try-a-local-review-in-15-seconds"><b>15s Quickstart</b></a> &nbsp;·&nbsp;
  <a href="#official-mcp-server-claude-code-cursor-antigravity-windsurf"><b>MCP Server</b></a> &nbsp;·&nbsp;
  <a href="MCP.md"><b>MCP Guide</b></a> &nbsp;·&nbsp;
  <a href="https://github.com/gentianmevlani/guardefi-harness"><b>Open-Source Harness</b></a> &nbsp;·&nbsp;
  <a href="CHANGELOG.md"><b>Changelog</b></a> &nbsp;·&nbsp;
  <a href="https://guardefi.net/known-limitations.html"><b>Known Limitations</b></a> &nbsp;·&nbsp;
  <a href="SECURITY.md"><b>Security</b></a>
</p>

---

**Review Solidity upgrades before any Safe signer touches a hardware wallet.** GuardeFi verifies 32-byte storage layouts, runs bounded Halmos symbolic checks across **Foundry and Hardhat 2/3**, executes pending upgrades on pinned Anvil forks with re-init hijack probes, audits Safe multisig guards/modules, and exposes **12 strictly read-only tools** over MCP for Claude Code, Cursor, Windsurf, and Antigravity.

> This is GuardeFi's official public repository for CLI &amp; MCP server documentation, registry manifests (`server.json`, `glama.json`, `smithery.yaml`, `Dockerfile`), release SHA-256 checksums, an independent checksum verifier, and issue tracking. The CLI and zero-dependency MCP server ship together on npm as [`@guardefi/cli`](https://www.npmjs.com/package/@guardefi/cli).

---

## Try a Local Review in 15 Seconds

Requires Node.js 22.12+ and [Foundry](https://getfoundry.sh/) (plus [Halmos](https://github.com/a16z/halmos) for symbolic checks). Set `GUARDEFI_TELEMETRY=0` to opt out of anonymous [usage counts](https://guardefi.net/privacy.html).

```bash
npm install -g @guardefi/cli
guardefi new my-vault --framework hardhat   # or foundry
cd my-vault
guardefi storage . VaultV1 VaultV2
guardefi check . VaultV2Backdoor VaultV1 --isl policies/vault.isl
```

<table>
  <tr>
    <td width="52%" valign="top">
      <img src="./assets/cli-terminal.png" alt="GuardeFi CLI returning NO_SHIP with decoded counterexamples on Hardhat VaultV2Backdoor" width="100%" />
      <p align="center"><sub><b>Hardhat 2/3 + Foundry:</b> decodes the exact breaking calldata &amp; liveness regression in <code>1.31s</code>.</sub></p>
    </td>
    <td width="48%" valign="top">
      <img src="./assets/vault-report.png" alt="GuardeFi offline watermarked executive HTML report" width="100%" />
      <p align="center"><sub><b>Offline HTML/PDF report:</b> zero external assets, zero scripts, SHA-256 sealed (<code>guardefi report</code>).</sub></p>
    </td>
  </tr>
</table>

---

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

Print your live config snippet and tool inventory at any time:

```bash
npx -y @guardefi/cli mcp config --pretty
```

### Exposed MCP Tools (12 Strictly Read-Only Tools · 3 Resources · 3 Prompts)

Every tool carries explicit `readOnlyHint: true` and `destructiveHint: false` annotations. GuardeFi holds **zero private keys** and never signs or broadcasts transactions.

| Tool | What it checks | Epistemic Class |
| --- | --- | --- |
| `guardefi_status` | Foundry or Hardhat workspace contracts, ISL policies, and inbox integrity | Deterministic |
| `guardefi_doctor` | Forge, Cast, Anvil, Halmos, Solc, Z3, and project readiness diagnostics | Deterministic |
| `guardefi_storage` | 32-byte storage slot packing &amp; ERC-1967 / ERC-7201 upgrade collision diffs | `PROVEN` |
| `guardefi_check` | Storage diff + behavioral liveness diff + Halmos bounded ISL verification | `BOUNDED` |
| `guardefi_triage` | Hunter2 6-engine semantic diff ranking across auth, state, authority &amp; MEV | `OBSERVED` |
| `guardefi_upgrade` | Live ERC-1967 proxy upgrade verifier (exact solc recompile, initializers, storage) | Deterministic |
| `guardefi_fork_proof` | Offline EIP-712 Safe tx hash or live pinned Anvil fork execution proof + re-init probes | `BOUNDED` |
| `guardefi_authority` | Protocol authority graph (timelocks, Safes, roles) &amp; privilege escalation scan | `OBSERVED` |
| `guardefi_safe_preflight` | Safe multisig threshold, TransactionGuard, untrusted modules, and attester separation | Deterministic |
| `guardefi_verify_standalone` | Offline Release Receipt &amp; Safe Transaction Builder bundle verification | `PROVEN` |
| `guardefi_hardhat_inspect` | Hardhat 2/3 config, custom `paths.sources`, artifacts, and `node_modules` remappings | Deterministic |
| `guardefi_lock_verify` | Inspect, cryptographically verify, or diff ISL security lockfiles | `PROVEN` |

See [**MCP.md**](MCP.md) for resources (`guardefi://capabilities`, `guardefi://epistemic-model`, `guardefi://workflows`) and guided prompts (`review-upgrade`, `audit-safe-proposal`, `verify-release-receipt`).

---

## CI Exit Codes &amp; Epistemic Model

| Exit | Verdict | Meaning |
| :---: | :---: | --- |
| `0` | **`SHIP`** | Listed checks passed within stated bounds; review scope before signing. |
| `1` | **`NO_SHIP`** | Concrete violation or counterexample detected — block release and inspect. |
| `2` | **`ERROR`** | Invalid input, stale artifact, or missing local toolchain dependency. |
| `3` | **`REVIEW`** | Fail-closed: unsupported construct, skipped symbolic pass, or missing evidence. |

- `OBSERVED` and `BOUNDED` checks **never authorize `SHIP` alone**.
- A verdict never authorizes a transaction or replaces an independent audit.
- Read the public [**known limitations**](https://guardefi.net/known-limitations.html) and inspect all recorded benchmark results (including false-SHIP cases) in the [**benchmark explorer**](https://guardefi.net/dashboard.html) and [**open-source verification harness**](https://github.com/gentianmevlani/guardefi-harness).

---

## Verify the npm Archive (Zero-Dependency SHA-256 Check)

Download the npm tarball without running package scripts and verify its exact bytes against [`releases/SHA256SUMS`](releases/SHA256SUMS):

```bash
npm pack @guardefi/cli@0.2.7 --ignore-scripts
node verify.mjs guardefi-cli-0.2.7.tgz
```

Compare the digest against [guardefi.net/releases](https://guardefi.net/releases) and run `node --test` to verify the checksum utility itself.

## Help Reproduce &amp; Break It

- Run the [three-case CLI evaluation](evaluation/) locally or in your own fork ([public CI runs](https://github.com/gentianmevlani/guardefi-cli/actions/workflows/evaluation.yml), [network scope](NETWORKS.md)).
- Reproduce our Foundry `SafeReleaseGuard` suite, ERC clear-signing vectors, and Hardhat proofs in [**`gentianmevlani/guardefi-harness`**](https://github.com/gentianmevlani/guardefi-harness).
- Report bugs via [GitHub Issues](https://github.com/gentianmevlani/guardefi-cli/issues) or email [`support@guardefi.net`](mailto:support@guardefi.net). Report security vulnerabilities privately per [SECURITY.md](SECURITY.md).

Repository materials are licensed under [Apache-2.0](LICENSE).
