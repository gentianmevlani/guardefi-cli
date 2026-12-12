import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../verify.mjs', import.meta.url));
const run = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });

test('rejects missing or unknown archive names', () => {
  assert.equal(run().status, 1);
  assert.match(run('other.tgz').stderr, /published checksum/);
});

test('rejects modified contents even with a known filename', t => {
  const dir = mkdtempSync(join(tmpdir(), 'guardefi-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const path = join(dir, 'guardefi-cli-0.2.3.tgz');
  writeFileSync(path, 'different bytes');
  const result = run(path);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /SHA-256 mismatch/);
});
