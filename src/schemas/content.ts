import { z } from 'zod';

export const localeSchema = z.enum(['es', 'gl', 'en']);

export const seoMetadataSchema = z.object({
  title: z.string().trim().min(1).max(70),
  description: z.string().trim().min(1).max(180),
  canonicalPath: z.string().startsWith('/').optional(),
  ogImage: z.string().startsWith('/').optional(),
  robots: z.enum(['index', 'noindex']).default('index'),
});

export const galleryImageSchema = z
  .object({
    src: z.string().min(1),
    alt: z.string().trim().min(1),
    role: z.enum(['hero', 'gallery', 'detail']),
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    rightsStatus: z.enum(['pending', 'approved']),
    demonstration: z.boolean(),
    caption: z.string().optional(),
    credit: z.string().optional(),
    licenseEvidenceRef: z.string().optional(),
  })
  .superRefine((image, context) => {
    if (image.rightsStatus === 'approved' && !image.licenseEvidenceRef) {
      context.addIssue({
        code: 'custom',
        message: 'Approved image rights require an evidence reference.',
        path: ['licenseEvidenceRef'],
      });
    }
  });

const localizedEntrySchema = z.object({
  locale: localeSchema,
  slug: z.string().trim().min(1),
  title: z.string().trim().min(1),
  summary: z.string().trim().min(1),
  description: z.string().trim().min(1),
  published: z.boolean().default(false),
});

export const serviceSchema = localizedEntrySchema
  .extend({
    serviceId: z.string().min(1),
    categoryId: z.string().min(1).optional(),
    categoryIds: z.array(z.string()).default([]),
    applications: z.array(z.string().trim().min(1)).default([]),
    possibleMaterials: z.array(z.string().trim().min(1)).default([]),
    customizations: z.array(z.string().trim().min(1)).default([]),
    demonstration: z.literal(true).default(true),
    image: galleryImageSchema.optional(),
    seo: seoMetadataSchema.optional(),
  })
  .superRefine((service, context) => {
    if (service.published && !service.categoryId) {
      context.addIssue({
        code: 'custom',
        message: 'Published services require a stable categoryId.',
        path: ['categoryId'],
      });
    }
    if (service.published && !service.seo) {
      context.addIssue({
        code: 'custom',
        message: 'Published services require localized SEO metadata.',
        path: ['seo'],
      });
    }
    if (service.published && service.seo?.robots !== 'noindex') {
      context.addIssue({
        code: 'custom',
        message: 'Demonstration service pages must remain noindex.',
        path: ['seo', 'robots'],
      });
    }
    if (service.published) {
      for (const field of [
        'applications',
        'possibleMaterials',
        'customizations',
      ] as const) {
        if (service[field].length === 0) {
          context.addIssue({
            code: 'custom',
            message: `Published services require ${field}.`,
            path: [field],
          });
        }
      }
    }
    if (
      service.published &&
      service.image &&
      service.image.rightsStatus !== 'approved'
    ) {
      context.addIssue({
        code: 'custom',
        message: 'Published service images require approved usage rights.',
        path: ['image', 'rightsStatus'],
      });
    }
  });

export const categorySchema = z.object({
  categoryId: z.string().min(1),
  locale: localeSchema,
  slug: z.string().trim().min(1),
  label: z.string().trim().min(1),
  description: z.string().optional(),
});

export const projectSchema = localizedEntrySchema
  .extend({
    projectId: z.string().min(1),
    translationGroupId: z.string().min(1),
    status: z.enum(['demo', 'verified']),
    classification: z.enum(['conceptual', 'verified']).optional(),
    serviceId: z.string().min(1).optional(),
    categoryIds: z.array(z.string()).min(1),
    images: z.array(galleryImageSchema).default([]),
    materials: z.array(z.string()).default([]),
    applications: z.array(z.string().trim().min(1)).default([]),
    designGoals: z.array(z.string().trim().min(1)).default([]),
    featured: z.boolean().default(false),
    locationLabel: z.string().optional(),
    evidenceRef: z.string().optional(),
    seo: seoMetadataSchema,
  })
  .superRefine((project, context) => {
    if (project.published && !project.classification) {
      context.addIssue({
        code: 'custom',
        message: 'Published projects require an explicit classification.',
        path: ['classification'],
      });
    }
    if (project.published && !project.serviceId) {
      context.addIssue({
        code: 'custom',
        message: 'Published projects require a stable related serviceId.',
        path: ['serviceId'],
      });
    }
    if (project.published && project.seo.robots !== 'noindex') {
      context.addIssue({
        code: 'custom',
        message: 'Published project pages must remain noindex.',
        path: ['seo', 'robots'],
      });
    }
    if (project.featured && !project.published) {
      context.addIssue({
        code: 'custom',
        message: 'Unpublished projects cannot be featured.',
        path: ['featured'],
      });
    }
    if (project.published && project.translationGroupId !== project.projectId) {
      context.addIssue({
        code: 'custom',
        message: 'A project translation group must match its stable projectId.',
        path: ['translationGroupId'],
      });
    }
    if (project.published && project.classification === 'conceptual') {
      if (project.status !== 'demo') {
        context.addIssue({
          code: 'custom',
          message: 'Conceptual projects must retain demo status.',
          path: ['status'],
        });
      }
      if (project.images.some((image) => !image.demonstration)) {
        context.addIssue({
          code: 'custom',
          message:
            'Conceptual project images must be marked as demonstrations.',
          path: ['images'],
        });
      }
    }
    if (project.published && project.classification === 'verified') {
      if (project.status !== 'verified' || !project.evidenceRef) {
        context.addIssue({
          code: 'custom',
          message:
            'Verified projects require verified status and an evidence reference.',
          path: ['evidenceRef'],
        });
      }
      if (project.images.some((image) => image.rightsStatus !== 'approved')) {
        context.addIssue({
          code: 'custom',
          message: 'Verified project images require approved usage rights.',
          path: ['images'],
        });
      }
    }
    if (project.published && project.images.length === 0) {
      context.addIssue({
        code: 'custom',
        message: 'Published projects require at least one visual resource.',
        path: ['images'],
      });
    }
    if (project.published && project.designGoals.length === 0) {
      context.addIssue({
        code: 'custom',
        message: 'Published projects require design goals.',
        path: ['designGoals'],
      });
    }
    if (project.published && project.applications.length === 0) {
      context.addIssue({
        code: 'custom',
        message: 'Published projects require conceptual applications.',
        path: ['applications'],
      });
    }
    if (project.published && project.materials.length === 0) {
      context.addIssue({
        code: 'custom',
        message: 'Published projects require conceptual materials.',
        path: ['materials'],
      });
    }
    if (
      project.published &&
      project.images.some((image) => image.rightsStatus !== 'approved')
    ) {
      context.addIssue({
        code: 'custom',
        message: 'Published project images require approved usage rights.',
        path: ['images'],
      });
    }
    if (
      project.published &&
      project.status === 'verified' &&
      !project.evidenceRef
    ) {
      context.addIssue({
        code: 'custom',
        message: 'Verified published projects require an evidence reference.',
        path: ['evidenceRef'],
      });
    }
  });

export type GalleryImage = z.infer<typeof galleryImageSchema>;
export type SeoMetadata = z.infer<typeof seoMetadataSchema>;
export type ServiceEntry = z.infer<typeof serviceSchema>;
export type ProjectEntry = z.infer<typeof projectSchema>;
