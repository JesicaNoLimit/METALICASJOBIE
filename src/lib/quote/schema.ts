import { z } from 'zod';

export const quoteServiceIds = [
  'doors-windows',
  'railings-stairs',
  'metal-structures',
  'repair-fabrication',
] as const;

export const materialIds = [
  'steel',
  'stainless-steel',
  'iron',
  'aluminium',
  'undecided',
  'advice',
] as const;

export const finishIds = [
  'matte',
  'satin',
  'polished',
  'painted',
  'undecided',
] as const;

export const compatibleMaterialIds: Record<
  (typeof quoteServiceIds)[number],
  readonly (typeof materialIds)[number][]
> = {
  'doors-windows': ['steel', 'iron', 'aluminium', 'undecided', 'advice'],
  'railings-stairs': [
    'steel',
    'stainless-steel',
    'iron',
    'undecided',
    'advice',
  ],
  'metal-structures': ['steel', 'aluminium', 'undecided', 'advice'],
  'repair-fabrication': [...materialIds],
};

const dimensionsSchema = z.object({
  width: z.number().positive().max(100_000).optional(),
  height: z.number().positive().max(100_000).optional(),
  length: z.number().positive().max(100_000).optional(),
  unit: z.enum(['mm', 'cm', 'm']),
});

export const quoteRequestSchema = z
  .object({
    schemaVersion: z.literal(1),
    serviceId: z.enum(quoteServiceIds),
    projectId: z.string().min(1).max(80).optional(),
    materialId: z.enum(materialIds),
    finishId: z.enum(finishIds),
    elementType: z.string().trim().min(1).max(100).optional(),
    interventionType: z.string().trim().min(1).max(100).optional(),
    quantity: z.number().int().positive().max(999).optional(),
    flights: z.number().int().positive().max(99).optional(),
    dimensions: dimensionsSchema.optional(),
    dimensionsUndecided: z.boolean(),
    environment: z.enum(['interior', 'exterior', 'undecided']),
    intendedUse: z.string().trim().max(180).optional(),
    elementDescription: z.string().trim().max(500).optional(),
    description: z.string().trim().min(10).max(2_000),
    preferences: z.string().trim().max(800),
    contact: z
      .object({
        name: z.string().trim().min(2).max(120),
        email: z.email().max(254),
        phone: z.string().trim().max(32).optional(),
        preference: z.enum(['email', 'phone', 'no-preference']).optional(),
      })
      .superRefine((contact, context) => {
        if (contact.preference === 'phone' && !contact.phone) {
          context.addIssue({
            code: 'custom',
            path: ['phone'],
            message: 'required',
          });
        }
      }),
    demoAcknowledged: z.literal(true),
    locale: z.enum(['es', 'gl', 'en']),
  })
  .superRefine((request, context) => {
    const addIssue = (path: (string | number)[], message: string) =>
      context.addIssue({ code: 'custom', path, message });
    if (
      !compatibleMaterialIds[request.serviceId].includes(request.materialId)
    ) {
      addIssue(['materialId'], 'material-incompatible');
    }
    if (request.serviceId === 'doors-windows') {
      if (!request.elementType) addIssue(['elementType'], 'required');
      if (!request.quantity) addIssue(['quantity'], 'required');
      if (
        !request.dimensionsUndecided &&
        (!request.dimensions?.width || !request.dimensions.height)
      ) {
        addIssue(['dimensions'], 'width-height-required');
      }
    }
    if (request.serviceId === 'railings-stairs') {
      if (!request.elementType) addIssue(['elementType'], 'required');
      if (!request.dimensionsUndecided && !request.dimensions?.length) {
        addIssue(['dimensions', 'length'], 'length-required');
      }
      if (request.elementType === 'staircase' && !request.flights) {
        addIssue(['flights'], 'required');
      }
    }
    if (request.serviceId === 'metal-structures') {
      if (!request.elementType) addIssue(['elementType'], 'required');
      if (!request.intendedUse) addIssue(['intendedUse'], 'required');
      if (
        !request.dimensionsUndecided &&
        !request.dimensions?.width &&
        !request.dimensions?.height &&
        !request.dimensions?.length
      ) {
        addIssue(['dimensions'], 'one-dimension-required');
      }
    }
    if (request.serviceId === 'repair-fabrication') {
      if (!request.interventionType) addIssue(['interventionType'], 'required');
      if (!request.elementDescription)
        addIssue(['elementDescription'], 'required');
    }
  });

export type QuoteRequest = z.infer<typeof quoteRequestSchema>;
export type QuoteResult =
  | { status: 'simulated-success'; reference: string }
  | { status: 'simulated-error'; message: string };

export type QuoteDraft = {
  serviceId: string;
  projectId: string;
  materialId: string;
  finishId: string;
  elementType: string;
  interventionType: string;
  quantity: string;
  flights: string;
  width: string;
  height: string;
  length: string;
  unit: 'mm' | 'cm' | 'm';
  dimensionsUndecided: boolean;
  environment: 'interior' | 'exterior' | 'undecided';
  intendedUse: string;
  elementDescription: string;
  description: string;
  preferences: string;
  name: string;
  email: string;
  phone: string;
  contactPreference: 'email' | 'phone' | 'no-preference' | '';
  demoAcknowledged: boolean;
};

export function createInitialDraft(context?: {
  serviceId?: string;
  projectId?: string;
}): QuoteDraft {
  return {
    serviceId: context?.serviceId ?? '',
    projectId: context?.projectId ?? '',
    materialId: '',
    finishId: '',
    elementType: '',
    interventionType: '',
    quantity: '',
    flights: '',
    width: '',
    height: '',
    length: '',
    unit: 'cm',
    dimensionsUndecided: true,
    environment: 'undecided',
    intendedUse: '',
    elementDescription: '',
    description: '',
    preferences: '',
    name: '',
    email: '',
    phone: '',
    contactPreference: '',
    demoAcknowledged: false,
  };
}

export type QuoteStep = 1 | 2 | 3 | 4 | 5;
export type QuoteFieldErrors = Record<string, string>;

const nonEmpty = z.string().trim().min(1, 'required');
const quantitySchema = z.string().regex(/^[1-9]\d{0,2}$/, 'positive-integer');
const dimensionSchema = z
  .string()
  .regex(/^\d+(?:[.,]\d{1,2})?$/, 'positive-number')
  .refine((value) => {
    const number = Number(value.replace(',', '.'));
    return Number.isFinite(number) && number > 0 && number <= 100_000;
  }, 'positive-number');

export function validateQuoteStep(
  step: QuoteStep,
  draft: QuoteDraft,
  compatibleMaterials: readonly string[],
): QuoteFieldErrors {
  const errors: QuoteFieldErrors = {};
  const check = (key: string, schema: z.ZodType, value: unknown) => {
    const result = schema.safeParse(value);
    if (!result.success)
      errors[key] = result.error.issues[0]?.message ?? 'invalid';
  };
  if (step === 1) check('serviceId', z.enum(quoteServiceIds), draft.serviceId);
  if (step === 2) {
    check('materialId', z.enum(materialIds), draft.materialId);
    if (draft.materialId && !compatibleMaterials.includes(draft.materialId)) {
      errors.materialId = 'material-incompatible';
    }
    check('finishId', z.enum(finishIds), draft.finishId);
  }
  if (step === 3) {
    if (draft.serviceId === 'doors-windows') {
      check('elementType', nonEmpty, draft.elementType);
      check('quantity', quantitySchema, draft.quantity);
      if (!draft.dimensionsUndecided) {
        check('width', dimensionSchema, draft.width);
        check('height', dimensionSchema, draft.height);
      }
    } else if (draft.serviceId === 'railings-stairs') {
      check('elementType', nonEmpty, draft.elementType);
      if (draft.elementType === 'staircase')
        check('flights', quantitySchema, draft.flights);
      if (!draft.dimensionsUndecided)
        check('length', dimensionSchema, draft.length);
    } else if (draft.serviceId === 'metal-structures') {
      check('elementType', nonEmpty, draft.elementType);
      check('intendedUse', nonEmpty, draft.intendedUse);
      if (
        !draft.dimensionsUndecided &&
        !draft.width &&
        !draft.height &&
        !draft.length
      ) {
        errors.width = 'one-dimension-required';
      }
      for (const key of ['width', 'height', 'length'] as const) {
        if (draft[key]) check(key, dimensionSchema, draft[key]);
      }
    } else if (draft.serviceId === 'repair-fabrication') {
      check('interventionType', nonEmpty, draft.interventionType);
      check('elementDescription', nonEmpty, draft.elementDescription);
    }
    check(
      'description',
      z.string().trim().min(10).max(2_000),
      draft.description,
    );
    check('preferences', z.string().max(800), draft.preferences);
  }
  if (step === 4) {
    check('name', z.string().trim().min(2).max(120), draft.name);
    check('email', z.email().max(254), draft.email);
    if (draft.phone)
      check('phone', z.string().trim().min(5).max(32), draft.phone);
    if (draft.contactPreference === 'phone' && !draft.phone.trim()) {
      errors.phone = 'required';
    }
    if (!draft.demoAcknowledged)
      errors.demoAcknowledged = 'acknowledgement-required';
  }
  return errors;
}

function parseOptionalNumber(value: string): number | undefined {
  if (!value.trim()) return undefined;
  return Number(value.replace(',', '.'));
}

export function buildQuoteRequest(
  draft: QuoteDraft,
  locale: QuoteRequest['locale'],
  validProjectIds: readonly string[],
): QuoteRequest {
  const dimensions = draft.dimensionsUndecided
    ? undefined
    : {
        width: parseOptionalNumber(draft.width),
        height: parseOptionalNumber(draft.height),
        length: parseOptionalNumber(draft.length),
        unit: draft.unit,
      };
  const request = {
    schemaVersion: 1 as const,
    serviceId: draft.serviceId,
    ...(draft.projectId && validProjectIds.includes(draft.projectId)
      ? { projectId: draft.projectId }
      : {}),
    materialId: draft.materialId,
    finishId: draft.finishId,
    elementType: draft.elementType || undefined,
    interventionType: draft.interventionType || undefined,
    quantity: parseOptionalNumber(draft.quantity),
    flights: parseOptionalNumber(draft.flights),
    dimensions,
    dimensionsUndecided: draft.dimensionsUndecided,
    environment: draft.environment,
    intendedUse: draft.intendedUse || undefined,
    elementDescription: draft.elementDescription || undefined,
    description: draft.description,
    preferences: draft.preferences,
    contact: {
      name: draft.name,
      email: draft.email,
      ...(draft.phone ? { phone: draft.phone } : {}),
      ...(draft.contactPreference
        ? { preference: draft.contactPreference }
        : {}),
    },
    demoAcknowledged: draft.demoAcknowledged,
    locale,
  };
  return quoteRequestSchema.parse(request);
}
