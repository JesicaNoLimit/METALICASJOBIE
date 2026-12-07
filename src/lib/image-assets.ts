export interface ResponsiveImageData {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const heroWidths = [480, 768, 1200, 1536];
const contentWidths = [400, 640, 960, 1200];

export function getResponsiveSources(src: string, width: number) {
  const match = /^(.*)-(\d+)\.webp$/.exec(src);
  if (!match) throw new Error(`Unsupported responsive image path: ${src}`);

  const [, prefix, encodedWidth] = match;
  const maxWidth = Number(encodedWidth);
  if (maxWidth !== width) {
    throw new Error(`Image width ${width} does not match ${src}`);
  }

  const widths = (width > 1200 ? heroWidths : contentWidths).filter(
    (candidate) => candidate <= maxWidth,
  );
  const makeSet = (extension: 'avif' | 'webp') =>
    widths
      .map((candidate) => `${prefix}-${candidate}.${extension} ${candidate}w`)
      .join(', ');

  return {
    avifSrcSet: makeSet('avif'),
    webpSrcSet: makeSet('webp'),
    fallbackSrc: `${prefix}-${maxWidth}.webp`,
  };
}

export const editorialImages = {
  homeHero: {
    src: '/images/optimized/home-hero/home-hero-1536.webp',
    width: 1536,
    height: 1024,
  },
  aboutMaterials: {
    src: '/images/optimized/about-material-study/about-material-study-1200.webp',
    width: 1200,
    height: 900,
  },
  servicesHero: {
    src: '/images/optimized/service-repair-fabrication/service-repair-fabrication-1200.webp',
    width: 1200,
    height: 900,
  },
} as const;
