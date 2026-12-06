import { describe, expect, it, vi } from 'vitest';
import { DemoQuoteTransport } from './demo-transport';
import { quoteRequestSchema } from './schema';

const request = quoteRequestSchema.parse({
  schemaVersion: 1,
  serviceId: 'doors-windows',
  materialId: 'steel',
  finishId: 'matte',
  elementType: 'door',
  quantity: 1,
  dimensionsUndecided: true,
  environment: 'undecided',
  description: 'Demostration-only request payload.',
  contact: { name: 'Test User', email: 'test@example.invalid' },
  preferences: '',
  demoAcknowledged: true,
  locale: 'en',
});

describe('DemoQuoteTransport', () => {
  it('returns a clearly simulated result without making network calls', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const result = await new DemoQuoteTransport().submit(
      request,
      'test-attempt-1',
    );
    expect(result).toEqual({
      status: 'simulated-success',
      reference: 'DEMO-REQUEST',
    });
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });

  it('can return a deterministic simulated error for UI tests', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const result = await new DemoQuoteTransport('error').submit(
      request,
      'test-attempt-2',
    );
    expect(result).toEqual({
      status: 'simulated-error',
      message: 'simulated-unavailable',
    });
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });
});
