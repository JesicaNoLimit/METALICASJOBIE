import { useEffect, useMemo, useReducer, useRef } from 'react';
import type { Locale } from '../../i18n/dictionaries';
import {
  getQuoteMessages,
  type QuoteMessages,
} from '../../i18n/quote-dictionaries';
import { DemoQuoteTransport } from '../../lib/quote/demo-transport';
import type { QuoteTransport } from '../../lib/quote/transport';
import { resolveQuoteContext } from '../../lib/quote/context';
import {
  buildQuoteRequest,
  compatibleMaterialIds,
  quoteRequestSchema,
  validateQuoteStep,
  type QuoteDraft,
  type QuoteRequest,
  type QuoteStep,
} from '../../lib/quote/schema';
import {
  createInitialWizardState,
  quoteWizardReducer,
} from '../../lib/quote/state';

export type QuoteServiceOption = {
  id: string;
  title: string;
  summary: string;
};
export type QuoteProjectOption = {
  id: string;
  title: string;
  serviceId: string;
};
type Props = {
  locale: Locale;
  services: QuoteServiceOption[];
  projects: QuoteProjectOption[];
  context?: { serviceId?: string; projectId?: string };
  transport?: QuoteTransport;
};

function errorText(messages: QuoteMessages, key?: string): string | undefined {
  if (!key) return undefined;
  const mapping: Record<string, keyof QuoteMessages> = {
    required: 'required',
    invalid: 'invalid',
    'positive-integer': 'positiveInteger',
    'positive-number': 'positiveNumber',
    'material-incompatible': 'incompatible',
    'width-height-required': 'widthHeight',
    'length-required': 'lengthRequired',
    'one-dimension-required': 'dimensionRequired',
    'acknowledgement-required': 'acknowledgementRequired',
  };
  return messages[mapping[key] ?? 'invalid'] as string;
}

function labelsFor(
  key: string,
  messages: QuoteMessages,
): Record<string, string> {
  const options =
    messages[
      key as
        | 'elementOptions'
        | 'interventionOptions'
        | 'environmentOptions'
        | 'units'
    ];
  return options as unknown as Record<string, string>;
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  autoComplete,
  hint,
  maxLength,
  required = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string | undefined;
  type?: string;
  autoComplete?: 'name' | 'email' | 'tel';
  hint?: string;
  maxLength?: number;
  required?: boolean;
}) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className="quote-field">
      <label htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {hint && (
        <p id={hintId} className="quote-field__hint">
          {hint}
        </p>
      )}
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        value={value}
        maxLength={maxLength}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={
          [hint && hintId, error && errorId].filter(Boolean).join(' ') ||
          undefined
        }
        onChange={(event) => onChange(event.currentTarget.value)}
      />
      {error && (
        <p className="quote-error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({
  id,
  label,
  value,
  options,
  onChange,
  error,
  emptyLabel,
}: {
  id: string;
  label: string;
  value: string;
  options: Record<string, string>;
  onChange: (value: string) => void;
  error?: string | undefined;
  emptyLabel: string;
}) {
  const errorId = `${id}-error`;
  return (
    <div className="quote-field">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.currentTarget.value)}
      >
        <option value="">{emptyLabel}</option>
        {Object.entries(options).map(([key, title]) => (
          <option key={key} value={key}>
            {title}
          </option>
        ))}
      </select>
      {error && (
        <p className="quote-error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}

function QuoteChoices({
  legend,
  name,
  options,
  value,
  onChange,
  description,
  error,
}: {
  legend: string;
  name: string;
  options: { id: string; title: string; description?: string }[];
  value: string;
  onChange: (value: string) => void;
  description?: string;
  error?: string | undefined;
}) {
  return (
    <fieldset
      className="quote-choice-group"
      aria-describedby={error ? `${name}-error` : undefined}
    >
      <legend>{legend}</legend>
      {description && <p className="quote-field__hint">{description}</p>}
      <div className="quote-choice-grid">
        {options.map((option) => (
          <label
            className={`quote-choice${value === option.id ? ' is-selected' : ''}`}
            key={option.id}
          >
            <input
              type="radio"
              name={name}
              value={option.id}
              checked={value === option.id}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${name}-error` : undefined}
              onChange={() => onChange(option.id)}
            />
            <span className="quote-choice__mark" aria-hidden="true" />
            <span className="quote-choice__copy">
              <strong>{option.title}</strong>
              {option.description && <small>{option.description}</small>}
            </span>
            {value === option.id && (
              <span className="quote-choice__selected">✓</span>
            )}
          </label>
        ))}
      </div>
      {error && (
        <p className="quote-error" id={`${name}-error`} role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}

export default function QuoteWizard({
  locale,
  services,
  projects,
  context,
  transport,
}: Props) {
  const messages = getQuoteMessages(locale);
  const serviceIds = services.map((service) => service.id);
  const safeContext =
    context &&
    serviceIds.includes(context.serviceId ?? '') &&
    (!context.projectId ||
      projects.some(
        (entry) =>
          entry.id === context.projectId &&
          entry.serviceId === context.serviceId,
      ))
      ? context
      : undefined;
  const [state, dispatch] = useReducer(
    quoteWizardReducer,
    safeContext,
    createInitialWizardState,
  );
  const headingRef = useRef<HTMLHeadingElement>(null);
  const inFlight = useRef(false);
  const contextInitialized = useRef(false);
  const requestTransport = useMemo(() => {
    const outcome =
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('demoOutcome') === 'error'
        ? 'error'
        : 'success';
    return transport ?? new DemoQuoteTransport(outcome);
  }, [transport]);
  const selectedService = services.find(
    (service) => service.id === state.draft.serviceId,
  );
  const compatibleMaterials = selectedService
    ? compatibleMaterialIds[
        selectedService.id as keyof typeof compatibleMaterialIds
      ]
    : [];
  const currentProject = projects.find(
    (project) =>
      project.id === state.draft.projectId &&
      project.serviceId === state.draft.serviceId,
  );
  const dirty = Boolean(
    state.draft.serviceId ||
    state.draft.materialId ||
    state.draft.name ||
    state.draft.email ||
    state.draft.description ||
    state.step > 1,
  );

  useEffect(() => {
    headingRef.current?.focus();
  }, [state.step, state.status]);

  useEffect(() => {
    if (contextInitialized.current) return;
    contextInitialized.current = true;
    const params = new URLSearchParams(window.location.search);
    const resolved = resolveQuoteContext(
      params,
      services.map((service) => ({ serviceId: service.id, published: true })),
      projects.map((project) => ({
        projectId: project.id,
        serviceId: project.serviceId,
        published: true,
      })),
    );
    if (resolved.serviceId) {
      dispatch({
        type: 'initialize-context',
        serviceId: resolved.serviceId,
        ...(resolved.projectId ? { projectId: resolved.projectId } : {}),
      });
    }
  }, [projects, serviceIds, services]);

  const update = (values: Partial<QuoteDraft>) =>
    dispatch({ type: 'update', values });
  const errorFor = (key: string) => errorText(messages, state.errors[key]);
  const options = (
    key:
      | 'materialOptions'
      | 'finishOptions'
      | 'elementOptions'
      | 'interventionOptions'
      | 'environmentOptions'
      | 'preferenceOptions'
      | 'units',
  ) => labelsFor(key, messages);

  const advance = () => {
    const errors = validateQuoteStep(
      state.step,
      state.draft,
      compatibleMaterials,
    );
    dispatch({ type: 'next', errors });
    if (Object.keys(errors).length) {
      requestAnimationFrame(() => {
        const invalid = document.querySelector<HTMLElement>(
          '[aria-invalid="true"]',
        );
        invalid?.focus();
      });
    }
  };

  const submit = async () => {
    if (inFlight.current) return;
    const orderedSteps: QuoteStep[] = [1, 2, 3, 4];
    for (const step of orderedSteps) {
      const stepErrors = validateQuoteStep(
        step,
        state.draft,
        compatibleMaterials,
      );
      if (Object.keys(stepErrors).length) {
        dispatch({ type: 'edit', step });
        dispatch({ type: 'next', errors: stepErrors });
        requestAnimationFrame(() =>
          document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
        );
        return;
      }
    }
    let request: QuoteRequest;
    try {
      request = buildQuoteRequest(
        draftToNormalized(state.draft),
        locale,
        projects.map((project) => project.id),
      );
      if (!serviceIds.includes(request.serviceId))
        throw new Error('invalid service');
      if (
        request.projectId &&
        !projects.some(
          (project) =>
            project.id === request.projectId &&
            project.serviceId === request.serviceId,
        )
      )
        throw new Error('invalid project relation');
      quoteRequestSchema.parse(request);
    } catch {
      dispatch({ type: 'next', errors: { _form: 'invalid' } });
      return;
    }
    inFlight.current = true;
    dispatch({ type: 'submit-start' });
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 280));
      const result = await requestTransport.submit(
        request,
        makeIdempotencyKey(),
      );
      if (result.status === 'simulated-success')
        dispatch({ type: 'submit-success', result });
      else dispatch({ type: 'submit-error' });
    } catch {
      dispatch({ type: 'submit-error' });
    } finally {
      inFlight.current = false;
    }
  };

  if (state.status === 'success') {
    return (
      <section
        className="quote-wizard quote-wizard--result"
        aria-labelledby="quote-result-title"
        data-quote-wizard
        data-dirty="false"
      >
        <p className="eyebrow">{messages.status}</p>
        <span className="quote-result-mark" aria-hidden="true">
          ✓
        </span>
        <h2 id="quote-result-title" tabIndex={-1} ref={headingRef}>
          {messages.success}
        </h2>
        <p>{messages.privacyNote}</p>
        <button
          className="button"
          type="button"
          onClick={() => dispatch({ type: 'reset' })}
        >
          {messages.reset}
        </button>
      </section>
    );
  }

  const step = state.step;
  const stepName = messages.stepNames[step - 1];
  return (
    <section
      className="quote-wizard"
      data-quote-wizard
      data-dirty={dirty}
      data-unsaved-warning={messages.languageWarning}
    >
      <div
        className="quote-progress"
        aria-label={messages.stepLabel
          .replace('{current}', String(step))
          .replace('{total}', '5')}
      >
        <div className="quote-progress__top">
          <span className="eyebrow">
            {messages.stepLabel
              .replace('{current}', String(step))
              .replace('{total}', '5')}
          </span>
          <span>{stepName}</span>
        </div>
        <ol>
          {messages.stepNames.map((name, index) => (
            <li
              key={name}
              className={
                index + 1 === step
                  ? 'is-current'
                  : index + 1 < step
                    ? 'is-complete'
                    : ''
              }
              aria-current={index + 1 === step ? 'step' : undefined}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <span>{name}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="quote-wizard__content">
        <div className="quote-wizard__heading">
          <p className="eyebrow">{messages.demo}</p>
          <h2 tabIndex={-1} ref={headingRef}>
            {step === 5 ? messages.reviewTitle : stepName}
          </h2>
          <p>
            {step === 1
              ? messages.chooseService
              : step === 2
                ? messages.chooseMaterial
                : step === 4
                  ? messages.contactHelp
                  : step === 5
                    ? messages.intro
                    : messages.intro}
          </p>
        </div>

        {state.status === 'error' && (
          <div className="quote-alert quote-alert--error" role="alert">
            <p>{messages.error}</p>
            <button
              className="button button--text"
              type="button"
              onClick={submit}
            >
              {messages.retry}
            </button>
          </div>
        )}
        {Object.keys(state.errors).length > 0 && (
          <p className="quote-error-summary" role="alert">
            {messages.fieldError} {messages.invalidRequest}
          </p>
        )}
        {state.draft.projectId && currentProject && step === 1 && (
          <div className="quote-reference">
            <span>
              {messages.serviceReference}:{' '}
              <strong>{currentProject.title}</strong>
            </span>
            <button
              type="button"
              className="button button--text"
              onClick={() => update({ projectId: '' })}
            >
              {messages.removeReference}
            </button>
            <p>{messages.contextual}</p>
          </div>
        )}

        {step === 1 && (
          <QuoteChoices
            legend={messages.serviceOptions}
            name="serviceId"
            value={state.draft.serviceId}
            onChange={(serviceId) =>
              dispatch({ type: 'service-change', serviceId })
            }
            error={errorFor('serviceId')}
            options={services.map((service) => ({
              id: service.id,
              title: service.title,
              description: service.summary,
            }))}
          />
        )}

        {step === 2 && (
          <div className="quote-step-fields">
            <p className="quote-context-line">{selectedService?.title}</p>
            <QuoteChoices
              legend={messages.material}
              name="materialId"
              value={state.draft.materialId}
              onChange={(materialId) => update({ materialId })}
              error={errorFor('materialId')}
              description={messages.chooseMaterialHelp}
              options={compatibleMaterials.map((id) => ({
                id,
                title: options('materialOptions')[id] ?? id,
              }))}
            />
            <QuoteChoices
              legend={messages.finish}
              name="finishId"
              value={state.draft.finishId}
              onChange={(finishId) => update({ finishId })}
              error={errorFor('finishId')}
              options={Object.entries(options('finishOptions')).map(
                ([id, title]) => ({ id, title }),
              )}
            />
          </div>
        )}

        {step === 3 && (
          <div className="quote-step-fields">
            <p className="quote-context-line">{selectedService?.title}</p>
            {(state.draft.serviceId === 'doors-windows' ||
              state.draft.serviceId === 'railings-stairs' ||
              state.draft.serviceId === 'metal-structures') && (
              <SelectField
                id="elementType"
                label={
                  state.draft.serviceId === 'metal-structures'
                    ? messages.itemType
                    : messages.itemType
                }
                value={state.draft.elementType}
                options={pickOptions(
                  options('elementOptions'),
                  serviceElementIds(state.draft.serviceId),
                )}
                emptyLabel={messages.chooseService}
                onChange={(elementType) => update({ elementType })}
                error={errorFor('elementType')}
              />
            )}
            {state.draft.serviceId === 'repair-fabrication' && (
              <>
                <SelectField
                  id="interventionType"
                  label={messages.intervention}
                  value={state.draft.interventionType}
                  options={options('interventionOptions')}
                  emptyLabel={messages.intervention}
                  onChange={(interventionType) => update({ interventionType })}
                  error={errorFor('interventionType')}
                />
                <Field
                  id="elementDescription"
                  label={messages.elementDescription}
                  value={state.draft.elementDescription}
                  onChange={(elementDescription) =>
                    update({ elementDescription })
                  }
                  error={errorFor('elementDescription')}
                  maxLength={500}
                  required
                />
              </>
            )}
            {state.draft.serviceId === 'doors-windows' && (
              <Field
                id="quantity"
                label={messages.quantity}
                type="text"
                value={state.draft.quantity}
                onChange={(quantity) => update({ quantity })}
                error={errorFor('quantity')}
                required
              />
            )}
            {state.draft.serviceId === 'railings-stairs' &&
              state.draft.elementType === 'staircase' && (
                <Field
                  id="flights"
                  label={messages.flights}
                  value={state.draft.flights}
                  onChange={(flights) => update({ flights })}
                  error={errorFor('flights')}
                  required
                />
              )}
            {state.draft.serviceId === 'metal-structures' && (
              <Field
                id="intendedUse"
                label={messages.intendedUse}
                hint={messages.useHint}
                value={state.draft.intendedUse}
                onChange={(intendedUse) => update({ intendedUse })}
                error={errorFor('intendedUse')}
                maxLength={180}
                required
              />
            )}
            <fieldset className="quote-dimensions">
              <legend>{messages.dimensions}</legend>
              <label className="quote-check">
                <input
                  id="dimensionsUndecided"
                  type="checkbox"
                  checked={state.draft.dimensionsUndecided}
                  onChange={(event) =>
                    update({ dimensionsUndecided: event.currentTarget.checked })
                  }
                />{' '}
                {messages.dimensionsUndecided}
              </label>
              {!state.draft.dimensionsUndecided && (
                <div className="quote-dimension-grid">
                  {(state.draft.serviceId === 'doors-windows'
                    ? ['width', 'height']
                    : state.draft.serviceId === 'railings-stairs'
                      ? ['length']
                      : ['width', 'height', 'length']
                  ).map((key) => (
                    <Field
                      key={key}
                      id={key}
                      label={messages[key as 'width' | 'height' | 'length']}
                      type="text"
                      value={state.draft[key as 'width' | 'height' | 'length']}
                      onChange={(value) => update({ [key]: value })}
                      error={errorFor(key)}
                    />
                  ))}
                  <SelectField
                    id="unit"
                    label={messages.unit}
                    value={state.draft.unit}
                    options={options('units')}
                    onChange={(value) =>
                      update({ unit: value as QuoteDraft['unit'] })
                    }
                    emptyLabel={messages.unit}
                  />
                </div>
              )}
            </fieldset>
            {state.draft.serviceId !== 'repair-fabrication' && (
              <SelectField
                id="environment"
                label={messages.environment}
                value={state.draft.environment}
                options={options('environmentOptions')}
                onChange={(environment) =>
                  update({
                    environment: environment as QuoteDraft['environment'],
                  })
                }
                emptyLabel={messages.environment}
              />
            )}
            <Field
              id="description"
              label={messages.description}
              value={state.draft.description}
              onChange={(description) => update({ description })}
              error={errorFor('description')}
              maxLength={2_000}
              hint={messages.descriptionHelp}
              required
            />
            <div className="quote-field">
              <label htmlFor="preferences">{messages.preferences}</label>
              <textarea
                id="preferences"
                value={state.draft.preferences}
                maxLength={800}
                onChange={(event) =>
                  update({ preferences: event.currentTarget.value })
                }
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="quote-step-fields">
            <p className="quote-context-line">{messages.contactTitle}</p>
            <Field
              id="name"
              label={messages.name}
              autoComplete="name"
              value={state.draft.name}
              onChange={(name) => update({ name })}
              error={errorFor('name')}
              maxLength={120}
              required
            />
            <Field
              id="email"
              label={messages.email}
              type="email"
              autoComplete="email"
              value={state.draft.email}
              onChange={(email) => update({ email })}
              error={errorFor('email')}
              maxLength={254}
              required
            />
            <Field
              id="phone"
              label={messages.phone}
              type="tel"
              autoComplete="tel"
              value={state.draft.phone}
              onChange={(phone) => update({ phone })}
              error={errorFor('phone')}
              maxLength={32}
            />
            <SelectField
              id="contactPreference"
              label={messages.contactPreference}
              value={state.draft.contactPreference}
              options={options('preferenceOptions')}
              onChange={(contactPreference) =>
                update({
                  contactPreference:
                    contactPreference as QuoteDraft['contactPreference'],
                })
              }
              emptyLabel={messages.contactPreference}
            />
            <label
              className={`quote-check quote-check--ack${errorFor('demoAcknowledged') ? ' has-error' : ''}`}
            >
              <input
                id="demoAcknowledged"
                type="checkbox"
                checked={state.draft.demoAcknowledged}
                aria-invalid={Boolean(errorFor('demoAcknowledged'))}
                aria-describedby={
                  errorFor('demoAcknowledged')
                    ? 'demoAcknowledged-error'
                    : undefined
                }
                onChange={(event) =>
                  update({ demoAcknowledged: event.currentTarget.checked })
                }
              />{' '}
              <span>
                {messages.acknowledgement}
                {errorFor('demoAcknowledged') && (
                  <small
                    className="quote-error"
                    id="demoAcknowledged-error"
                    role="alert"
                  >
                    {errorFor('demoAcknowledged')}
                  </small>
                )}
              </span>
            </label>
            <p className="quote-privacy">{messages.privacyNote}</p>
          </div>
        )}

        {step === 5 && (
          <div className="quote-review">
            <ReviewBlock
              title={messages.serviceSummary}
              step={1}
              onEdit={(target) => dispatch({ type: 'edit', step: target })}
              editLabel={messages.edit}
            >
              <p>{selectedService?.title}</p>
              <p>
                {messages.projectSummary}:{' '}
                {currentProject?.title ?? messages.noProject}
              </p>
            </ReviewBlock>
            <ReviewBlock
              title={`${messages.material} / ${messages.finish}`}
              step={2}
              onEdit={(target) => dispatch({ type: 'edit', step: target })}
              editLabel={messages.edit}
            >
              <p>
                {options('materialOptions')[state.draft.materialId]} ·{' '}
                {options('finishOptions')[state.draft.finishId]}
              </p>
            </ReviewBlock>
            <ReviewBlock
              title={messages.characteristics}
              step={3}
              onEdit={(target) => dispatch({ type: 'edit', step: target })}
              editLabel={messages.edit}
            >
              <p>{serviceCharacteristicSummary(state.draft, messages)}</p>
              <p>{state.draft.description}</p>
              {state.draft.preferences && <p>{state.draft.preferences}</p>}
            </ReviewBlock>
            <ReviewBlock
              title={messages.contactSummary}
              step={4}
              onEdit={(target) => dispatch({ type: 'edit', step: target })}
              editLabel={messages.edit}
            >
              <p>
                {state.draft.name} · {state.draft.email}
              </p>
              {state.draft.phone && <p>{state.draft.phone}</p>}
            </ReviewBlock>
            <p className="quote-privacy">{messages.privacyNote}</p>
          </div>
        )}

        <div className="quote-wizard__actions">
          {step > 1 && (
            <button
              type="button"
              className="button button--secondary"
              onClick={() => dispatch({ type: 'back' })}
            >
              {messages.previous}
            </button>
          )}
          {step < 5 ? (
            <button type="button" className="button" onClick={advance}>
              {messages.continue}
              <span aria-hidden="true"> →</span>
            </button>
          ) : (
            <button
              type="button"
              className="button"
              disabled={state.status === 'preparing'}
              onClick={submit}
            >
              {state.status === 'preparing'
                ? messages.submitting
                : messages.submit}
            </button>
          )}
          {dirty && (
            <button
              type="button"
              className="button button--text"
              onClick={() => dispatch({ type: 'reset' })}
            >
              {messages.reset}
            </button>
          )}
        </div>
        <p className="quote-status" aria-live="polite" role="status">
          {state.status === 'preparing' ? messages.submitting : ''}
        </p>
      </div>
    </section>
  );
}

function pickOptions(
  options: Record<string, string>,
  allowed: readonly string[],
) {
  return Object.fromEntries(
    Object.entries(options).filter(([id]) => allowed.includes(id)),
  );
}

function serviceElementIds(serviceId: string): string[] {
  if (serviceId === 'doors-windows')
    return ['door', 'window', 'partition', 'other'];
  if (serviceId === 'railings-stairs') return ['railing', 'staircase', 'other'];
  return ['pergola', 'frame', 'other'];
}

function serviceCharacteristicSummary(
  draft: QuoteDraft,
  messages: QuoteMessages,
): string {
  const labels = labelsFor('elementOptions', messages);
  const parts = [
    labels[draft.elementType],
    messages.interventionOptions[
      draft.interventionType as keyof typeof messages.interventionOptions
    ],
  ];
  if (draft.quantity) parts.push(`${messages.quantity}: ${draft.quantity}`);
  if (draft.flights) parts.push(`${messages.flights}: ${draft.flights}`);
  if (!draft.dimensionsUndecided) {
    const dimensions = [
      draft.width && `${messages.width} ${draft.width}`,
      draft.height && `${messages.height} ${draft.height}`,
      draft.length && `${messages.length} ${draft.length}`,
    ].filter(Boolean);
    if (dimensions.length)
      parts.push(`${dimensions.join(' × ')} ${draft.unit}`);
  } else parts.push(messages.dimensionsUndecided);
  if (draft.environment !== 'undecided')
    parts.push(messages.environmentOptions[draft.environment]);
  if (draft.intendedUse) parts.push(draft.intendedUse);
  if (draft.elementDescription) parts.push(draft.elementDescription);
  return parts.filter(Boolean).join(' · ');
}

function ReviewBlock({
  title,
  step,
  onEdit,
  editLabel,
  children,
}: {
  title: string;
  step: QuoteStep;
  onEdit: (step: QuoteStep) => void;
  editLabel: string;
  children: React.ReactNode;
}) {
  return (
    <section className="quote-review__block">
      <div>
        <h3>{title}</h3>
        <button
          type="button"
          className="button button--text"
          onClick={() => onEdit(step)}
        >
          {editLabel}
        </button>
      </div>
      {children}
    </section>
  );
}

function draftToNormalized(draft: QuoteDraft): QuoteDraft {
  const normalize = (value: string) => value.trim();
  return {
    ...draft,
    name: normalize(draft.name),
    email: normalize(draft.email),
    phone: normalize(draft.phone),
    description: normalize(draft.description),
    preferences: normalize(draft.preferences),
    elementDescription: normalize(draft.elementDescription),
    intendedUse: normalize(draft.intendedUse),
  };
}

function makeIdempotencyKey(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `demo-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
