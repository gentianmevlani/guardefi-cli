# Reproduce three Solidity storage checks

This is a maintainer-authored test of the published GuardeFi CLI. The [recorded run](maintainer-run.json) and [GitHub Actions runs](https://github.com/gentianmevlani/guardefi-cli/actions/workflows/evaluation.yml) demonstrate reproducibility. Independent user feedback is still needed.

## Try it

Use Node.js 22.12 or later and Foundry 1.7.1. The first build needs internet access for npm and Solidity 0.8.20. No wallet, account, RPC, API key or paid license is needed. The runner disables CLI telemetry.

```sh
git clone https://github.com/gentianmevlani/guardefi-cli.git
cd guardefi-cli/evaluation
git rev-parse HEAD
npm ci --ignore-scripts --no-audit --no-fund
node run.mjs
```

Alternatively, fork the repository and run **Actions → Reproduce layout checks → Run workflow** in your fork. Review the [workflow](../.github/workflows/evaluation.yml) and [runner](run.mjs) first.

## Predictions and scope

[Examples.sol](src/Examples.sol) contains compile-only examples. The first two comparisons import the unmodified [OpenZeppelin ERC20 implementation](https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v4.9.6/contracts/token/ERC20/ERC20.sol) through the pinned npm package. Only the fields added in the example change. OpenZeppelin has not reviewed or endorsed this evaluation.

| Comparison | Prediction | Reason |
| --- | --- | --- |
| Original → Append | SHIP, exit 0 | The two existing fields keep their positions. The extra field starts at slot 7. |
| Original → Reordered | NO_SHIP, exit 1 | The example swaps two fields of different types in slots 5 and 6. |
| NoStorage → StillNoStorage | REVIEW, exit 3 | Neither example has ordinary storage to compare. |

The runner checks actual field names, slots and offsets against compiler artifacts. It also compares the verdict, process exit code and collision slots with the predictions above. A mismatch or setup error makes the runner fail. Read the verdict and exit code together. An empty layout can have zero collisions and still require review.

This checks storage only. It does not test runtime behavior, live deployments, receipt signatures or the safety of OpenZeppelin. Three examples cannot establish a general accuracy rate.

## Share independent results

[Report a reproduction](https://github.com/gentianmevlani/guardefi-cli/issues/new?template=reproduction.md) with your commit, environment, actual output and any differences. We welcome failed attempts, unexpected behavior and corrections. Mention any affiliation with GuardeFi. Run a variant of your own if you can, recording your prediction before running it.

Review `results/summary.json` before sharing it. Keep raw logs and sensitive data private. For suspected security issues, use [private disclosure](../SECURITY.md). We distinguish external reproductions, real project use and audits.
