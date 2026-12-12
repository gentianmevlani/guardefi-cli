# Contributing to GuardeFi CLI

This repository accepts issues about the published CLI and pull requests for its documentation and checksum verifier. The full product source is maintained separately.

## Reporting a bug

Use the [bug form](https://github.com/gentianmevlani/guardefi-cli/issues/new/choose). For a potential security issue, follow [SECURITY.md](SECURITY.md) instead.

## Verifying a release

Run `node --test` with Node.js 22.12 or later. Download the matching npm archive with scripts disabled and run the [checksum utility](README.md#check-the-npm-archive). Include the CLI version and the result in any report about a mismatch.

## Maintenance workflow

For a reproducible issue, record affected versions and a minimal test case. When a fix ships, link the version and changelog entry from the issue so reporters can retest. Omit confidential details from public records.
