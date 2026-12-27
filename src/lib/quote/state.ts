import {
  createInitialDraft,
  type QuoteDraft,
  type QuoteFieldErrors,
  type QuoteResult,
  type QuoteStep,
} from './schema';

export type QuoteStatus = 'initial' | 'preparing' | 'success' | 'error';

export type QuoteWizardState = {
  step: QuoteStep;
  draft: QuoteDraft;
  status: QuoteStatus;
  errors: QuoteFieldErrors;
  reference?: string;
};

export type QuoteWizardAction =
  | { type: 'update'; values: Partial<QuoteDraft> }
  | { type: 'initialize-context'; serviceId?: string; projectId?: string }
  | { type: 'service-change'; serviceId: string }
  | { type: 'next'; errors: QuoteFieldErrors }
  | { type: 'back' }
  | { type: 'edit'; step: QuoteStep }
  | { type: 'submit-start' }
  | {
      type: 'submit-success';
      result: Extract<QuoteResult, { status: 'simulated-success' }>;
    }
  | { type: 'submit-error' }
  | { type: 'reset' };

export function createInitialWizardState(context?: {
  serviceId?: string;
  projectId?: string;
}): QuoteWizardState {
  return {
    step: 1,
    draft: createInitialDraft(context),
    status: 'initial',
    errors: {},
  };
}

export function quoteWizardReducer(
  state: QuoteWizardState,
  action: QuoteWizardAction,
): QuoteWizardState {
  if (
    state.status === 'preparing' &&
    action.type !== 'submit-success' &&
    action.type !== 'submit-error'
  ) {
    return state;
  }
  switch (action.type) {
    case 'update':
      return {
        ...state,
        draft: { ...state.draft, ...action.values },
        status: state.status === 'error' ? 'initial' : state.status,
        errors: {},
      };
    case 'initialize-context':
      if (state.step !== 1 || state.draft.serviceId || state.draft.projectId)
        return state;
      return {
        ...state,
        draft: {
          ...state.draft,
          serviceId: action.serviceId ?? '',
          projectId: action.projectId ?? '',
        },
      };
    case 'service-change':
      if (state.draft.serviceId === action.serviceId) return state;
      return {
        ...state,
        draft: {
          ...state.draft,
          serviceId: action.serviceId,
          projectId: '',
          materialId: '',
          finishId: '',
          elementType: '',
          interventionType: '',
          quantity: '',
          flights: '',
          width: '',
          height: '',
          length: '',
          dimensionsUndecided: true,
          intendedUse: '',
          elementDescription: '',
        },
        status: state.status === 'error' ? 'initial' : state.status,
        errors: {},
      };
    case 'next':
      if (Object.keys(action.errors).length)
        return { ...state, errors: action.errors };
      if (state.step >= 5) return state;
      return { ...state, step: (state.step + 1) as QuoteStep, errors: {} };
    case 'back':
      if (state.step <= 1 || state.status === 'success') return state;
      return {
        ...state,
        step: (state.step - 1) as QuoteStep,
        status: state.status === 'error' ? 'initial' : state.status,
        errors: {},
      };
    case 'edit':
      if (action.step >= state.step || state.status === 'success') return state;
      return { ...state, step: action.step, status: 'initial', errors: {} };
    case 'submit-start':
      if (
        state.step !== 5 ||
        state.status === 'preparing' ||
        state.status === 'success'
      )
        return state;
      return { ...state, status: 'preparing', errors: {} };
    case 'submit-success':
      if (state.status !== 'preparing') return state;
      return {
        ...state,
        status: 'success',
        reference: action.result.reference,
        draft: createInitialDraft(),
        errors: {},
      };
    case 'submit-error':
      if (state.status !== 'preparing') return state;
      return { ...state, status: 'error' };
    case 'reset':
      return createInitialWizardState();
  }
}
