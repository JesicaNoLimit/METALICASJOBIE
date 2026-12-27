import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const originalDirectory = resolve(root, 'image-sources', 'originals');
const optimizedDirectory = resolve(root, 'public', 'images', 'optimized');
const originals = (await readdir(originalDirectory))
  .filter((name) => name.toLowerCase().endsWith('.png'))
  .sort();
const optimizerSources = new Set([
  '01.png',
  '02.png',
  '03.png',
  '05.png',
  '06.png',
  '07.png',
  '08.png',
  '09.png',
  '10.png',
  '12.png',
  '13.png',
  '14.png',
  '16.png',
  '17.png',
  '18.png',
  '21.png',
]);
let originalBytes = 0;
let usedMasterBytes = 0;

process.stdout.write('ORIGINALS\n');
for (const name of originals) {
  const path = resolve(originalDirectory, name);
  const [metadata, file, contents] = await Promise.all([
    sharp(path).metadata(),
    stat(path),
    readFile(path),
  ]);
  originalBytes += file.size;
  if (optimizerSources.has(name)) usedMasterBytes += file.size;
  const checksum = createHash('sha256').update(contents).digest('hex');
  process.stdout.write(
    `${name}\t${metadata.format}\t${metadata.width}x${metadata.height}\t${file.size}\t${checksum}\n`,
  );
}
process.stdout.write(`ORIGINAL_TOTAL\t${originals.length}\t${originalBytes}\n`);
process.stdout.write(
  `USED_MASTERS\t${optimizerSources.size}\t${usedMasterBytes}\n`,
);

let optimizedBytes = 0;
let optimizedCount = 0;
for (const entry of await readdir(optimizedDirectory, {
  withFileTypes: true,
})) {
  if (!entry.isDirectory()) continue;
  for (const name of await readdir(resolve(optimizedDirectory, entry.name))) {
    const file = await stat(resolve(optimizedDirectory, entry.name, name));
    optimizedBytes += file.size;
    optimizedCount += 1;
  }
}
process.stdout.write(`OPTIMIZED_TOTAL\t${optimizedCount}\t${optimizedBytes}\n`);
process.stdout.write(
  `VARIANT_STORE_REDUCTION_PERCENT\t${(((usedMasterBytes - optimizedBytes) / usedMasterBytes) * 100).toFixed(2)}\n`,
);
