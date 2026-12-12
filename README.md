# GuardeFi CLI

**Review Solidity upgrades before signing.** Compare storage layouts, check project-specific rules and share evidence with reviewers.

[Changelog](CHANGELOG.md) · [Report a bug](https://github.com/gentianmevlani/guardefi-cli/issues/new/choose) · [Website](https://guardefi.net/) · [npm package](https://www.npmjs.com/package/@guardefi/cli) · [Sample report](https://guardefi.net/sample-review.html) · [Recorded results](https://guardefi.net/dashboard.html) · [Security policy](SECURITY.md)

This is GuardeFi’s official public repository for CLI documentation, release checksums, an independent checksum utility and issue tracking. The CLI itself ships through npm. This repository does not contain the full product source.

## Help verify the results

[Run the three-case evaluation](evaluation/) on a local machine or in your own GitHub fork. Compare the published CLI with Solidity compiler output and [report what you observe](https://github.com/gentianmevlani/guardefi-cli/issues/new?template=reproduction.md), including any failures. No wallet or RPC endpoint is needed.

[Network scope for Ethereum and L2s](NETWORKS.md) · [Maintainer results](evaluation/maintainer-run.json) · [Public test runs](https://github.com/gentianmevlani/guardefi-cli/actions/workflows/evaluation.yml)

## Try a local review

Use Node.js 22.12 or newer and [Foundry](https://getfoundry.sh/). Install [Halmos](https://github.com/a16z/halmos) for symbolic checks. Set `GUARDEFI_TELEMETRY=0` to opt out of [usage counts](https://guardefi.net/privacy.html).

```sh
npx @guardefi/cli@0.2.3 doctor
npx @guardefi/cli@0.2.3 new my-vault
cd my-vault
npx @guardefi/cli@0.2.3 storage . VaultV1 VaultV2
```

The last command compares the original vault with its proposed upgrade. Inspect the layout changes alongside the assumptions in your project’s policy. A compatible layout alone cannot establish correct contract behavior.

| Exit | Result | Next step |
| --- | --- | --- |
| 0 | SHIP | Review which checks ran and what they covered. |
| 1 | NO_SHIP | Investigate the failed check before proceeding. |
| 2 | Error | Fix the input or environment and rerun. |
| 3 | REVIEW | Resolve missing evidence or unsupported behavior. |

A verdict cannot authorize a transaction or replace an independent audit. The [benchmark explorer](https://guardefi.net/dashboard.html?outcome=false-ship#cases) includes a defective case that received SHIP. Read the [known limitations](https://guardefi.net/known-limitations.html) before using results in a release process.

## Check the npm archive

From a clone of this repository, download the archive without running package scripts. The verifier uses only Node.js built-ins.

```sh
npm pack @guardefi/cli@0.2.3 --ignore-scripts
node verify.mjs guardefi-cli-0.2.3.tgz
```

Compare the digest with [guardefi.net/releases](https://guardefi.net/releases). A match confirms identical bytes for the listed checksum. Publisher identity and build provenance require separate evidence.

## Feedback

Use [GitHub Issues](https://github.com/gentianmevlani/guardefi-cli/issues) for public questions, documentation fixes and reproducible bugs. Report suspected vulnerabilities [privately](SECURITY.md).

Run `node --test` to test the checksum utility. Repository materials are licensed under [Apache-2.0](LICENSE).
