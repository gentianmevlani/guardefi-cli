# Ethereum and network scope

GuardeFi reviews Solidity contracts compiled for the Ethereum Virtual Machine. The [local evaluation](evaluation/) compares compiler storage layouts offline after dependencies are installed. It does not query a chain or demonstrate live network coverage.

The project setup screen in [CLI package 0.2.3](https://www.npmjs.com/package/@guardefi/cli/v/0.2.3) lists these network presets in `app/renderer/index.html` under `project-input-chain`.

| Scope | Network | Chain ID |
| --- | --- | --- |
| Ethereum | Ethereum mainnet | 1 |
| Ethereum testnet | Sepolia | 11155111 |
| Ethereum L2 | Arbitrum One | 42161 |
| Ethereum L2 | Base | 8453 |
| Ethereum L2 | OP Mainnet | 10 |
| Other EVM network | Polygon PoS | 137 |
| Other EVM network | BNB Smart Chain | 56 |

A preset identifies a network. It does not certify every integration, proxy type or RPC provider. Live review depends on the selected network, available RPC data, project artifacts and the requested check. Sentinel monitoring uses polling. Record the chain ID, block and feature tested when reporting a live result. Exclude private RPC URLs.

[Known limitations](https://guardefi.net/known-limitations.html) · [Recorded benchmark failures](https://guardefi.net/dashboard.html?outcome=false-ship#cases)
