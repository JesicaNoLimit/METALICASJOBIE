import { describe, expect, it } from 'vitest';
import {
  buildQuoteRequest,
  createInitialDraft,
  quoteRequestSchema,
  validateQuoteStep,
  type QuoteDraft,
} from './schema';

const completeDraft: QuoteDraft = {
  ...createInitialDraft({ serviceId: 'doors-windows' }),
  materialId: 'steel',
  finishId: 'matte',
  elementType: 'door',
  quantity: '2',
  width: '120',
  height: '210',
  dimensionsUndecided: false,
  environment: 'interior',
  description: 'Solicitud demostrativa de diez caracteres.',
  name: 'Persona ficticia',
  email: 'test@example.invalid',
  demoAcknowledged: true,
};

describe('quote request validation and normalization', () => {
  it('accepts a complete request and normalizes decimal commas without converting blanks to zero', () => {
    const draft = { ...completeDraft, width: '120,5', length: '' };
    const request = buildQuoteRequest(draft, 'es', []);
    expect(request.dimensions).toEqual({
      width: 120.5,
      height: 210,
      length: undefined,
      unit: 'cm',
    });
    expect(request.serviceId).toBe('doors-windows');
    expect(quoteRequestSchema.parse(request)).toEqual(request);
  });

  it('rejects invalid email, missing description, impossible dimensions, and incompatible materials', () => {
    const valid = buildQuoteRequest(completeDraft, 'es', []);
    expect(
      quoteRequestSchema.safeParse({
        ...valid,
        contact: { ...valid.contact, email: 'invalid' },
      }).success,
    ).toBe(false);
    expect(
      quoteRequestSchema.safeParse({ ...valid, description: '' }).success,
    ).toBe(false);
    expect(
      quoteRequestSchema.safeParse({
        ...valid,
        dimensions: { width: -2, height: Infinity, unit: 'cm' },
      }).success,
    ).toBe(false);
    expect(
      quoteRequestSchema.safeParse({ ...valid, materialId: 'stainless-steel' })
        .success,
    ).toBe(false);
  });

  it('requires the service-specific conditional fields', () => {
    expect(
      quoteRequestSchema.safeParse({
        ...buildQuoteRequest(completeDraft, 'es', []),
        height: undefined,
      }).success,
    ).toBe(true);
    const missingQuantity = {
      ...buildQuoteRequest(completeDraft, 'es', []),
      quantity: undefined,
    };
    expect(quoteRequestSchema.safeParse(missingQuantity).success).toBe(false);
    expect(
      quoteRequestSchema.safeParse({
        ...buildQuoteRequest(completeDraft, 'en', []),
        serviceId: 'railings-stairs',
        elementType: 'staircase',
        quantity: undefined,
        flights: undefined,
        dimensions: undefined,
        dimensionsUndecided: false,
      }).success,
    ).toBe(false);
  });

  it('validates each step and flags dependent fields without mutating values', () => {
    const draft = {
      ...completeDraft,
      quantity: '',
      width: '',
      height: '',
      dimensionsUndecided: false,
    };
    expect(validateQuoteStep(1, draft, ['steel'])).toEqual({});
    expect(validateQuoteStep(2, draft, ['steel']).materialId).toBeUndefined();
    const errors = validateQuoteStep(3, draft, ['steel']);
    expect(errors).toMatchObject({
      quantity: 'positive-integer',
      width: 'positive-number',
      height: 'positive-number',
    });
    expect(draft.quantity).toBe('');
  });

  it('does not silently accept an unacknowledged simulation or an empty request', () => {
    expect(
      validateQuoteStep(4, { ...completeDraft, demoAcknowledged: false }, [
        'steel',
      ]).demoAcknowledged,
    ).toBe('acknowledgement-required');
    expect(() =>
      buildQuoteRequest({ ...completeDraft, description: '' }, 'es', []),
    ).toThrow();
  });
});
