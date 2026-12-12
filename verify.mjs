import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { basename } from 'node:path';

async function verify(file) {
  if (!file || process.argv.length !== 3) throw Error('Usage: node verify.mjs guardefi-cli-VERSION.tgz');
  const checksums = await readFile(new URL('./releases/SHA256SUMS', import.meta.url), 'utf8');
  const entries = checksums.trim().split(/\r?\n/).map(line => line.split('  '));
  const matches = entries.filter(([, name]) => name === basename(file));
  if (matches.length !== 1 || !/^[a-f0-9]{64}$/.test(matches[0][0])) {
    throw Error('Expected one published checksum for this filename.');
  }
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(file)) hash.update(chunk);
  const digest = hash.digest('hex');
  if (digest !== matches[0][0]) throw Error('SHA-256 mismatch. Do not install this archive.');
  console.log('SHA-256 matches:', digest);
}

verify(process.argv[2]).catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
