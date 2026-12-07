import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const originals = resolve(root, 'image-sources', 'originals');
const publicImages = resolve(root, 'public', 'images', 'optimized');

// Every output is derived from an unchanged PNG original. 4:3 crops trim only
// the outer 5.6% of the 3:2 masters; the homepage hero retains its native ratio.
const assets = [
  {
    id: 'home-hero',
    source: '01.png',
    ratio: '3:2',
    widths: [480, 768, 1200, 1536],
  },
  {
    id: 'about-material-study',
    source: '02.png',
    ratio: '4:3',
    widths: [400, 640, 960, 1200],
  },
  {
    id: 'project-suspended-staircase',
    source: '03.png',
    ratio: '4:3',
    widths: [400, 640, 960, 1200],
  },
  {
    id: 'project-modular-pergola',
    source: '05.png',
    ratio: '4:3',
    widths: [400, 640, 960, 1200],
  },
  {
    id: 'project-modular-structure',
    source: '06.png',
    ratio: '4:3',
    widths: [400, 640, 960, 1200],
  },
  {
    id: 'service-railings-stairs',
    source: '07.png',
    ratio: '4:3',
    widths: [400, 640, 960, 1200],
  },
  {
    id: 'project-horizon-detail',
    source: '08.png',
    ratio: '4:3',
    widths: [400, 640, 960, 1200],
  },
  {
    id: 'service-repair-fabrication',
    source: '09.png',
    ratio: '4:3',
    widths: [400, 640, 960, 1200],
  },
  {
    id: 'project-staircase-detail',
    source: '10.png',
    ratio: '4:3',
    widths: [400, 640, 960, 1200],
  },
  {
    id: 'project-loft-detail',
    source: '12.png',
    ratio: '4:3',
    widths: [400, 640, 960, 1200],
  },
  {
    id: 'project-industrial-loft',
    source: '13.png',
    ratio: '4:3',
    widths: [400, 640, 960, 1200],
  },
  {
    id: 'project-pergola-detail',
    source: '14.png',
    ratio: '4:3',
    widths: [400, 640, 960, 1200],
  },
  {
    id: 'project-loft-secondary',
    source: '16.png',
    ratio: '4:3',
    widths: [400, 640, 960, 1200],
  },
  {
    id: 'project-horizon-railing',
    source: '17.png',
    ratio: '4:3',
    widths: [400, 640, 960, 1200],
  },
  {
    id: 'service-doors-windows',
    source: '18.png',
    ratio: '4:3',
    widths: [400, 640, 960, 1200],
  },
  {
    id: 'project-precision-part',
    source: '21.png',
    ratio: '4:3',
    widths: [400, 640, 960, 1200],
  },
  {
    id: 'project-structure-detail',
    source: '01.png',
    ratio: '4:3',
    widths: [400, 640, 960, 1200],
  },
];

for (const asset of assets) {
  const input = resolve(originals, asset.source);
  const outputDirectory = resolve(publicImages, asset.id);
  await mkdir(outputDirectory, { recursive: true });
  const [aspectWidth, aspectHeight] = asset.ratio.split(':').map(Number);
  const metadata = await sharp(input).metadata();
  const sourceMaxWidth = Math.floor(
    (metadata.height * aspectWidth) / aspectHeight,
  );

  for (const width of asset.widths.filter(
    (candidate) => candidate <= sourceMaxWidth,
  )) {
    const height = Math.round((width * aspectHeight) / aspectWidth);
    const base = sharp(input)
      .rotate()
      .resize(width, height, {
        fit: 'cover',
        position: 'centre',
        withoutEnlargement: true,
      })
      .toColourspace('srgb');
    const stem = `${asset.id}-${width}`;
    await Promise.all([
      base
        .clone()
        .avif({ quality: 64, effort: 6, chromaSubsampling: '4:2:0' })
        .toFile(resolve(outputDirectory, `${stem}.avif`)),
      base
        .clone()
        .webp({ quality: 83, effort: 5 })
        .toFile(resolve(outputDirectory, `${stem}.webp`)),
    ]);
  }
  process.stdout.write(
    `${asset.id}\t${asset.source}\t${asset.ratio}\t${asset.widths.join(',')}\n`,
  );
}
