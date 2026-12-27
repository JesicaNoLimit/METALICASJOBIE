import { createHash } from 'node:crypto';
import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

const roots = [
  'docs/professional-v2/reports/performance',
  'docs/professional-v2/reports/accessibility',
];
const manifestPath = 'docs/professional-v2/reports/EVIDENCE_MANIFEST.sha256';
const sensitivePatterns = [
  ['absolute Windows profile path', /[A-Z]:\\Users\\[^\\\s"']+/i],
  ['email address', /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i],
  ['GitHub token', /gh[pousr]_[A-Za-z0-9]{30,}/],
  ['AWS access key', /AKIA[0-9A-Z]{16}/],
  ['bearer token', /Bearer\s+[A-Za-z0-9._~+\/-]{24,}/i],
];

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(file)));
    else files.push(file);
  }
  return files;
}

const files = [];
for (const root of roots) {
  try {
    files.push(...(await walk(root)));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

const records = [];
const findings = [];
for (const file of files.sort()) {
  const content = await readFile(file);
  const text = content.toString('utf8');
  records.push({
    file: file.split(path.sep).join('/'),
    bytes: content.length,
    sha256: createHash('sha256').update(content).digest('hex'),
  });
  for (const [kind, pattern] of sensitivePatterns) {
    if (pattern.test(text)) findings.push({ file, kind });
  }
}

const manifest = [
  '# SHA-256  bytes  relative path',
  ...records.map(({ sha256, bytes, file }) => `${sha256}  ${bytes}  ${file}`),
  '',
].join('\n');
await writeFile(manifestPath, manifest, 'utf8');

const byteCount = await Promise.all(
  records.map(async ({ file }) => (await stat(file)).size),
);
process.stdout.write(
  `${JSON.stringify(
    {
      manifest: manifestPath,
      fileCount: records.length,
      totalBytes: byteCount.reduce((total, size) => total + size, 0),
      sensitiveMatches: findings,
    },
    null,
    2,
  )}\n`,
);
