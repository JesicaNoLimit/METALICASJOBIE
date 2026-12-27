import {
  quoteRequestSchema,
  type QuoteRequest,
  type QuoteResult,
} from './schema';
import type { QuoteTransport } from './transport';

/** Adaptador local simulado. No transmite, registra ni persiste los datos recibidos. */
export class DemoQuoteTransport implements QuoteTransport {
  constructor(private readonly outcome: 'success' | 'error' = 'success') {}

  async submit(
    input: QuoteRequest,
    idempotencyKey: string,
  ): Promise<QuoteResult> {
    quoteRequestSchema.parse(input);
    if (!idempotencyKey.trim()) {
      return { status: 'simulated-error', message: 'invalid-idempotency-key' };
    }
    if (this.outcome === 'error') {
      return { status: 'simulated-error', message: 'simulated-unavailable' };
    }
    return { status: 'simulated-success', reference: 'DEMO-REQUEST' };
  }
}
