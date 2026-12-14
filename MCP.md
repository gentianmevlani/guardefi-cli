# GuardeFi MCP Server

The official **zero-dependency Model Context Protocol (MCP)** server for **GuardeFi**. Give Claude Code, Cursor, Antigravity, Windsurf, and Codex direct, read-only access to GuardeFi's smart-contract security verification tools.

## Quick Setup

### Zero-install via `@guardefi/cli` (Recommended)

Add this to your MCP client config (`.mcp.json` for Claude Code, `.cursor/mcp.json` for Cursor, or Antigravity `mcp_config.json`):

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

Or if `@guardefi/cli` is installed globally (`npm install -g @guardefi/cli`):

```json
{
  "mcpServers": {
    "guardefi": {
      "command": "guardefi",
      "args": ["mcp"]
    }
  }
}
```

You can also print the live config & tool inventory at any time with:

```bash
guardefi mcp config --pretty
```

## Exposed Tools (Strictly Read-Only)

| Tool | Purpose |
|---|---|
| `guardefi_status` | Inspect Foundry or Hardhat workspace contracts, policies, and inbox integrity |
| `guardefi_doctor` | Check Forge, Cast, Anvil, Halmos, Solc, Z3, and project readiness |
| `guardefi_storage` | Inspect 32-byte storage slot packing or diff two versions for collisions |
| `guardefi_check` | Run storage diff + behavioral diff + ISL symbolic verification |
| `guardefi_triage` | Rank changed Solidity functions with 6-engine Hunter2 semantic diff (`OBSERVED`) |
| `guardefi_upgrade` | Verify live ERC-1967 proxy upgrades (exact solc recompile, initializers, storage) |
| `guardefi_fork_proof` | Offline EIP-712 Safe tx hash or live pinned Anvil fork execution proof (`BOUNDED`) |
| `guardefi_authority` | Build/diff on-chain protocol authority graphs & scan for privilege escalations |
| `guardefi_safe_preflight` | Audit Safe multisig threshold, guard, untrusted modules, and attester separation |
| `guardefi_verify_standalone` | Offline Release Receipt & Safe Transaction Builder bundle verification |
| `guardefi_hardhat_inspect` | Inspect Hardhat 2/3 config, custom paths, artifacts, and `node_modules` remappings |
| `guardefi_lock_verify` | Inspect, cryptographically verify, or diff ISL security lockfiles |

## Resources & Prompts

- **Resources:** `guardefi://capabilities`, `guardefi://epistemic-model`, `guardefi://workflows`
- **Prompts:** `review-upgrade`, `audit-safe-proposal`, `verify-release-receipt`

## Security Guarantees

- **Strictly read-only:** Never signs, broadcasts, or executes on-chain transactions.
- **Epistemic honesty:** Always distinguishes `PROVEN`, `BOUNDED`, `OBSERVED`, and `UNKNOWN`; never upgrades triage or fork simulation into formal `SHIP` proof.
- **Pure stdio transport:** Zero external npm dependencies; all incidental diagnostics are isolated to `stderr`.
