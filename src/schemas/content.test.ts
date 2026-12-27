import { describe, expect, it } from 'vitest';
import {
  categorySchema,
  galleryImageSchema,
  projectSchema,
  seoMetadataSchema,
  serviceSchema,
} from './content';

const image = {
  src: '/assets/demo.svg',
  alt: 'Ilustración conceptual de una estructura metálica',
  role: 'hero' as const,
  width: 1200,
  height: 800,
  rightsStatus: 'approved' as const,
  demonstration: true,
  licenseEvidenceRef: 'asset-created-in-repository',
};

const project = {
  locale: 'es' as const,
  slug: 'estructura-conceptual',
  title: 'Estructura conceptual',
  summary: 'Ficha demostrativa de arquitectura de contenido.',
  description: 'Descripción conceptual sin afirmar una obra real.',
  published: false,
  projectId: 'demo-structure',
  translationGroupId: 'demo-structure',
  status: 'demo' as const,
  categoryIds: ['conceptual'],
  images: [image],
  seo: {
    title: 'Estructura conceptual',
    description: 'Contenido demostrativo.',
  },
};

describe('content models', () => {
  it('validates categories and metadata without requiring an invented domain', () => {
    expect(
      categorySchema.safeParse({
        categoryId: 'conceptual',
        locale: 'es',
        slug: 'conceptual',
        label: 'Conceptual',
      }).success,
    ).toBe(true);
    expect(
      seoMetadataSchema.parse({
        title: 'Demo',
        description: 'Página de demostración.',
      }).robots,
    ).toBe('index');
    expect(
      seoMetadataSchema.safeParse({ title: '', description: '' }).success,
    ).toBe(false);
  });

  it('requires descriptive image data and evidence for approved rights', () => {
    expect(galleryImageSchema.safeParse(image).success).toBe(true);
    expect(
      galleryImageSchema.safeParse({
        ...image,
        alt: '',
        licenseEvidenceRef: undefined,
      }).success,
    ).toBe(false);
  });

  it('requires provenance for generated images whose usage terms remain pending', () => {
    expect(
      galleryImageSchema.safeParse({
        ...image,
        rightsStatus: 'pending',
        licenseEvidenceRef: undefined,
        provenanceRef: 'chatgpt-image-generation-2026-12-06-image-03',
      }).success,
    ).toBe(true);
    expect(
      galleryImageSchema.safeParse({
        ...image,
        rightsStatus: 'pending',
        licenseEvidenceRef: undefined,
        provenanceRef: undefined,
      }).success,
    ).toBe(false);
  });

  it('distinguishes unpublished drafts from published conceptual projects', () => {
    expect(projectSchema.safeParse(project).success).toBe(true);
    const conceptual = {
      ...project,
      published: true,
      classification: 'conceptual' as const,
      serviceId: 'doors-windows',
      designGoals: ['Proporción'],
      applications: ['División interior conceptual'],
      materials: ['Acero'],
      images: [image],
      seo: { ...project.seo, robots: 'noindex' as const },
    };
    expect(projectSchema.safeParse(conceptual).success).toBe(true);
    expect(
      projectSchema.safeParse({
        ...conceptual,
        images: [
          {
            ...image,
            rightsStatus: 'pending',
            licenseEvidenceRef: undefined,
            provenanceRef: 'chatgpt-image-generation-2026-12-06-image-03',
          },
        ],
      }).success,
    ).toBe(true);
  });

  it('requires evidence before publishing a verified project', () => {
    const verified = {
      ...project,
      published: true,
      status: 'verified' as const,
      classification: 'verified' as const,
      serviceId: 'doors-windows',
      designGoals: ['Proporción'],
      applications: ['División conceptual'],
      materials: ['Acero'],
      images: [image],
      seo: { ...project.seo, robots: 'noindex' as const },
      evidenceRef: undefined,
    };
    expect(projectSchema.safeParse(verified).success).toBe(false);
    expect(
      projectSchema.safeParse({
        ...verified,
        evidenceRef: 'evidence/approved-record',
      }).success,
    ).toBe(true);
  });

  it('allows a labelled conceptual service image with pending terms only when provenance is recorded', () => {
    const service = {
      locale: 'es' as const,
      slug: 'carpinteria-metalica',
      title: 'Carpintería metálica',
      summary: 'Contenido conceptual.',
      description: 'Servicio en modo demostrativo.',
      published: true,
      serviceId: 'metalwork',
      categoryId: 'metalwork',
      applications: ['Aplicación conceptual'],
      possibleMaterials: ['Acero'],
      customizations: ['Acabado'],
      seo: {
        title: 'Metalwork',
        description: 'Conceptual service.',
        robots: 'noindex' as const,
      },
      image: {
        ...image,
        rightsStatus: 'pending' as const,
        licenseEvidenceRef: undefined,
        provenanceRef: 'chatgpt-image-generation-2026-12-06-image-03',
      },
    };
    expect(serviceSchema.safeParse(service).success).toBe(true);
    expect(
      serviceSchema.safeParse({
        ...service,
        image: { ...service.image, provenanceRef: undefined },
      }).success,
    ).toBe(false);
  });
});
