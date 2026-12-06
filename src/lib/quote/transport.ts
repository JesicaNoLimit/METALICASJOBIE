import type { QuoteRequest, QuoteResult } from './schema';

/** Transporte sin dependencia de red; un proveedor futuro requiere aprobación aparte. */
export interface QuoteTransport {
  submit(request: QuoteRequest, idempotencyKey: string): Promise<QuoteResult>;
}
