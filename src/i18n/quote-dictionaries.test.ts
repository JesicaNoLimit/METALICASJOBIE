import { describe, expect, it } from 'vitest';
import {
  getQuoteMessages,
  quoteMessageDifferences,
} from './quote-dictionaries';

describe('quote flow translations', () => {
  it('has matching field and option keys in all locales', () => {
    expect(quoteMessageDifferences()).toEqual([]);
    expect(getQuoteMessages('gl').stepNames).toHaveLength(5);
    expect(getQuoteMessages('en').success).toContain('No request');
  });
});
