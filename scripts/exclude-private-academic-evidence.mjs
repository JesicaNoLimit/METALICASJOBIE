import { access, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const outputDirectory = path.resolve(projectRoot, 'dist');
const evidenceOutput = path.resolve(outputDirectory, 'images', 'image.png');
const relativeOutput = path.relative(outputDirectory, evidenceOutput);

if (
  relativeOutput.startsWith(`..${path.sep}`) ||
  path.isAbsolute(relativeOutput)
) {
  throw new Error('Private evidence path resolved outside the build output.');
}

try {
  await access(evidenceOutput);
  await rm(evidenceOutput);
} catch (error) {
  if (error?.code !== 'ENOENT') throw error;
}
