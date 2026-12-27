import { describe, expect, it } from 'vitest';
import { createInitialWizardState, quoteWizardReducer } from './state';
import { createInitialDraft } from './schema';

describe('quote wizard state machine', () => {
  it('starts in step one without storing request values elsewhere', () => {
    expect(createInitialWizardState()).toMatchObject({
      step: 1,
      status: 'initial',
      draft: createInitialDraft(),
    });
  });

  it('blocks invalid advancement and preserves values while moving back and forward', () => {
    const state = createInitialWizardState();
    const blocked = quoteWizardReducer(state, {
      type: 'next',
      errors: { serviceId: 'required' },
    });
    expect(blocked.step).toBe(1);
    expect(blocked.errors.serviceId).toBe('required');
    const selected = quoteWizardReducer(blocked, {
      type: 'update',
      values: { serviceId: 'doors-windows' },
    });
    const next = quoteWizardReducer(selected, { type: 'next', errors: {} });
    expect(next.step).toBe(2);
    expect(quoteWizardReducer(next, { type: 'back' })).toMatchObject({
      step: 1,
      draft: { serviceId: 'doors-windows' },
    });
  });

  it('clears incompatible fields and the project reference when service changes', () => {
    const state = {
      ...createInitialWizardState({
        serviceId: 'doors-windows',
        projectId: 'loft',
      }),
      draft: {
        ...createInitialDraft({
          serviceId: 'doors-windows',
          projectId: 'loft',
        }),
        materialId: 'aluminium',
        finishId: 'matte',
        elementType: 'window',
        quantity: '3',
        width: '120',
        description: 'Keep this general description.',
        name: 'Fictional person',
      },
    };
    const changed = quoteWizardReducer(state, {
      type: 'service-change',
      serviceId: 'railings-stairs',
    });
    expect(changed.draft).toMatchObject({
      serviceId: 'railings-stairs',
      projectId: '',
      materialId: '',
      finishId: '',
      elementType: '',
      quantity: '',
      width: '',
      description: 'Keep this general description.',
      name: 'Fictional person',
      dimensionsUndecided: true,
    });
  });

  it('prevents duplicate submissions and clears the full draft after simulated success', () => {
    const review = {
      ...createInitialWizardState(),
      step: 5 as const,
      draft: {
        ...createInitialDraft(),
        name: 'Fictional',
        email: 'x@example.invalid',
      },
    };
    const sending = quoteWizardReducer(review, { type: 'submit-start' });
    expect(quoteWizardReducer(sending, { type: 'submit-start' })).toBe(sending);
    const success = quoteWizardReducer(sending, {
      type: 'submit-success',
      result: { status: 'simulated-success', reference: 'DEMO' },
    });
    expect(success).toMatchObject({
      status: 'success',
      draft: createInitialDraft(),
    });
    expect(success.draft.name).toBe('');
    expect(quoteWizardReducer(success, { type: 'back' })).toBe(success);
  });

  it('keeps entered values after recoverable simulated failure and clears them on reset', () => {
    const review = {
      ...createInitialWizardState(),
      step: 5 as const,
      draft: { ...createInitialDraft(), email: 'fake@example.invalid' },
    };
    const sending = quoteWizardReducer(review, { type: 'submit-start' });
    const failed = quoteWizardReducer(sending, { type: 'submit-error' });
    expect(failed).toMatchObject({
      status: 'error',
      draft: { email: 'fake@example.invalid' },
    });
    expect(quoteWizardReducer(failed, { type: 'reset' })).toMatchObject({
      step: 1,
      status: 'initial',
      draft: createInitialDraft(),
    });
  });
});
