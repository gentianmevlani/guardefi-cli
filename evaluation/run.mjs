import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const digest = path => createHash('sha256').update(readFileSync(path)).digest('hex');
const cli = 'node_modules/@guardefi/cli/assurance/guardefi-public.js';
const version = pkg => JSON.parse(readFileSync('node_modules/' + pkg + '/package.json')).version;
function run(command, args, success = true) {
  const result = spawnSync(command, args, {
    encoding: 'utf8', timeout: 120000,
    env: { ...process.env, GUARDEFI_TELEMETRY: '0', NO_COLOR: '1' }
  });
  if (result.error) throw result.error;
  if (result.signal || (success && result.status !== 0)) {
    throw Error(result.stderr || result.stdout || command + ' failed');
  }
  return result;
}

const versions = {
  node: process.version,
  forge: run('forge', ['--version']).stdout.split('\n')[0],
  cli: version('@guardefi/cli'),
  openzeppelin: version('@openzeppelin/contracts')
};
assert.equal(versions.cli, '0.2.3');
assert.equal(versions.openzeppelin, '4.9.6');
run('forge', ['build', '--force']);
const artifact = name => JSON.parse(readFileSync('out/Examples.sol/' + name + '.json'));
versions.solc = artifact('Original').metadata.compiler.version;
assert.match(versions.solc, /^0\.8\.20\+/);
const results = {
  versions, fixtureSha256: digest('src/Examples.sol'), lockSha256: digest('package-lock.json'), cases: []
};
const cases = [
  ['Original', 'Append', 'SHIP', 0, []],
  ['Original', 'Reordered', 'NO_SHIP', 1, ['5', '6']],
  ['NoStorage', 'StillNoStorage', 'REVIEW', 3, []]
];
mkdirSync('results', { recursive: true });
for (const [base, next, verdict, code, slots] of cases) {
  const proc = run(process.execPath, [cli, 'storage', '.', base, next, '--json'], false);
  if (!proc.stdout.trim()) throw Error(proc.stderr || 'Missing CLI output');
  const report = JSON.parse(proc.stdout);
  assert.equal(report.schema, 'guardefi.storage.v1');
  assert.equal(report.baseline, base);
  assert.equal(report.candidate, next);
  const layout = name => artifact(name).storageLayout.storage.map(v => [v.label, v.slot, v.offset]);
  for (const [name, result] of [[base, report.baselineLayout], [next, report.candidateLayout]]) {
    assert.deepEqual(result.entries.map(v => [v.label, v.slot, v.offset]), layout(name));
  }
  const actual = [report.verdict, proc.status, report.collisions.map(c => c.slot).sort()];
  const expected = [verdict, code, slots];
  const match = JSON.stringify(actual) === JSON.stringify(expected);
  results.cases.push({ base, next, expected, actual, match });
  if (!match) process.exitCode = 1;
  console.log(next, JSON.stringify(actual), match ? 'matched' : 'DIFFERED');
  writeFileSync('results/' + next + '.json', JSON.stringify({ ...report, project: '.' }, null, 2) + '\n');
}
const summary = JSON.stringify(results, null, 2) + '\n';
writeFileSync('results/summary.json', summary);
console.log(summary);
