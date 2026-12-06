import { describe, expect, it } from 'vitest';
import { resolveQuoteContext } from './context';

const services = [
  { serviceId: 'doors-windows', published: true },
  { serviceId: 'railings-stairs', published: true },
];
const projects = [
  { projectId: 'loft', published: true, serviceId: 'doors-windows' },
];

describe('quote URL context', () => {
  it('accepts known service and a matching project relationship', () => {
    expect(
      resolveQuoteContext(
        new URLSearchParams('serviceId=railings-stairs'),
        services,
        projects,
      ),
    ).toEqual({ serviceId: 'railings-stairs' });
    expect(
      resolveQuoteContext(
        new URLSearchParams('serviceId=doors-windows&projectId=loft'),
        services,
        projects,
      ),
    ).toEqual({ serviceId: 'doors-windows', projectId: 'loft' });
  });

  it('rejects invalid IDs, inconsistent project pairs, and conflicting aliases safely', () => {
    expect(
      resolveQuoteContext(
        new URLSearchParams('serviceId=unknown'),
        services,
        projects,
      ),
    ).toEqual({});
    expect(
      resolveQuoteContext(
        new URLSearchParams('serviceId=railings-stairs&projectId=loft'),
        services,
        projects,
      ),
    ).toEqual({});
    expect(
      resolveQuoteContext(
        new URLSearchParams('serviceId=doors-windows&service=railings-stairs'),
        services,
        projects,
      ),
    ).toEqual({});
    expect(
      resolveQuoteContext(
        new URLSearchParams('service=doors-windows&project=loft'),
        services,
        projects,
      ),
    ).toEqual({ serviceId: 'doors-windows', projectId: 'loft' });
  });
});
